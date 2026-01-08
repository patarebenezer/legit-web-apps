/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Card, CardHeader, Stack, Grid, Box, Chip, CardContent } from '@mui/material'
import { NavigateNext, FileUploadOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import columnDetails from 'src/helpers/columnDetails'
import MaterialReactTable from 'material-react-table'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useGetDetail, useGetExportData } from 'src/hooks'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Types Import */
import type { PaginationState, SortingState, ColumnFiltersState } from '@tanstack/react-table'

interface IProps {
  inventoryAdjustmentId: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Link passHref href='/wms/daily-stock-adjustment' color='error'>
    <Typography key='4' sx={{ cursor: 'pointer' }}>
      Daily Stock Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Detail Daily Stock Adjustment
  </Typography>
]

const DetailPage: React.FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  /* Queries */
  const dataTable = useGetDetail({ inventoryAdjustmentId, columnFilters, pagination, sorting })
  const { data, isSuccess, isError, isLoading } = dataTable

  /** Vars */
  const isWarehouseAccount = data?.persona === 'WAREHOUSE'
  const isHasExpiredDate = data?.isHasExpiredDate

  /* Mutations */
  const { mutate: mutationExport, isLoading: loadingExportData } = useGetExportData()

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onHandleBack = () => {
    router.back()
  }

  const handleExportTableList = useCallback(() => {
    const payload = {
      inventoryAdjustmentId: inventoryAdjustmentId
    }
    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `STOCK-ADJUSTMENT_${dayjs().format('YYYY-MM-DD')}.xlsx`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: err =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, inventoryAdjustmentId, mutationExport])

  /* Render Functions */
  const renderStatus = (status: string) => {
    const lowerCase = status.toLocaleLowerCase()
    switch (lowerCase) {
      case 'new':
        return <Chip size='small' label='New' color='info' />
      case 'draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'authorized':
        return <Chip size='small' label='Authorized' color='success' />
      default:
        return <Chip size='small' label={status} color='secondary' />
    }
  }

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={`Daily Stock Adjustment: ${data?.inventoryAdjustmentNumber || '-'} `}
          action={
            <LoadingButton
              loading={loadingExportData}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              onClick={handleExportTableList}
              variant='outlined'
            >
              Export
            </LoadingButton>
          }
        />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Warehouse Name</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{data?.warehouse.masterWarehouseName || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='180px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{isSuccess && renderStatus(data?.status)}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {data?.date ? dayjs(data?.date).format('DD MMM YYYY') : '-'}
              </Box>
            </Grid>

            <Grid item xs={12} md={12}>
              <MaterialReactTable
                columns={columnDetails(pagination.pageIndex, pagination.pageSize)}
                data={data?.data ?? []}
                rowNumberMode='static'
                initialState={{
                  showColumnFilters: true,
                  density: 'compact',
                  columnVisibility: {
                    bucketCode: isWarehouseAccount ?? false,
                    storage: isWarehouseAccount ?? false,
                    expiredDate: isHasExpiredDate ?? false
                  }
                }}
                manualFiltering
                manualPagination
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                manualSorting
                enableStickyHeader
                enableStickyFooter
                muiTableBodyRowProps={() => ({
                  sx: {
                    backgroundColor: '#FFFFFF',
                    cursor: 'pointer'
                  }
                })}
                muiTableHeadRowProps={() => ({
                  sx: {
                    backgroundColor: '#F5F5F7'
                  }
                })}
                muiToolbarAlertBannerProps={
                  isError
                    ? {
                        color: 'error',
                        children: 'Error loading data'
                      }
                    : undefined
                }
                onColumnFiltersChange={property => {
                  setColumnFilters(property)
                  setPagination(prev => ({ ...prev, pageIndex: 0 }))
                }}
                onPaginationChange={handleChangePagination}
                onSortingChange={setSorting}
                positionToolbarAlertBanner='bottom'
                rowCount={data?.total ?? 0}
                state={{
                  pagination,
                  showAlertBanner: isError,
                  showProgressBars: isLoading,
                  sorting,
                  columnVisibility: {
                    bucketCode: isWarehouseAccount ?? false,
                    storage: isWarehouseAccount ?? false,
                    expiredDate: isHasExpiredDate ?? false
                  }
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
            </Grid>
          </Grid>
          <Grid item display='flex' direction='row-reverse' mt={5}>
            <Grid item md={6}>
              <LoadingButton variant='contained' onClick={onHandleBack} color='primary'>
                Back
              </LoadingButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailPage
