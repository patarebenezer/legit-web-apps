/* React Imports */
import React, { FC, useState, useCallback } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Card, CardHeader, Stack, CardContent, Tooltip, IconButton } from '@mui/material'
import { NavigateNext, FileUploadOutlined, Refresh } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import columns from 'src/helpers/column'
import { useGetListTable, usePostPickIdMainTable, usePostExportVariance } from 'src/hooks'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import dayjs from 'dayjs'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Types Import */
import type { ColumnFiltersState, PaginationState, SortingState, RowSelectionState } from '@tanstack/react-table'
import { ITypeListInventoryAdjustment, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/stock-variance' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Inventory Adjustment
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Stock Variance
  </Typography>
]

const MainPage: FC = () => {
  /* Hooks */
  const router = useRouter()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const dispatch = useAppDispatch()

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting,
    sites: selectedSite?.sitesCode
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /** Mutations */
  const { mutateAsync: mutationPick, isLoading: isLoadingPick } = usePostPickIdMainTable({
    columnFilters,
    sites: selectedSite?.sitesCode
  })
  const { mutateAsync: mutationExport, isLoading: loadingExportData } = usePostExportVariance()

  /* Functions */
  const onClickAction = useCallback(
    (row: ITypeListInventoryAdjustment, action: string) => {
      router.push(`/wms/stock-variance/${action}/${row.inventoryAdjustmentId}`)
    },
    [router]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onHandlePick = useCallback((prop: any) => {
    setRowSelection(prev => {
      return prop(prev)
    })
  }, [])

  const handleExportTableList = useCallback(() => {
    const payload = {
      data: Object.keys(rowSelection)
    }
    mutationExport(payload, {
      onSuccess: data => {
        const fileName = `STOCK-VARIANCE_${dayjs().format('YYYY-MM-DD')}.xls`
        const url = window.URL.createObjectURL(new Blob([data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        link.remove()
      },
      onError: (err: any) =>
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: err.message
          })
        )
    })
  }, [dispatch, mutationExport, rowSelection])

  /** Render Functions */
  const renderToolbar = useCallback(() => {
    return (
      <Stack spacing={2} direction='row'>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
      </Stack>
    )
  }, [refetch])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Stock Variance'
          action={
            <LoadingButton
              loading={loadingExportData}
              color='secondary'
              startIcon={<FileUploadOutlined />}
              onClick={handleExportTableList}
              variant='outlined'
              disabled={Object.keys(rowSelection).length === 0}
            >
              Export
            </LoadingButton>
          }
        />
        <CardContent>
          <MaterialReactTable
            columns={columns(onClickAction, pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enableColumnActions={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            renderTopToolbarCustomActions={renderToolbar}
            getRowId={row => row.inventoryAdjustmentId}
            muiSelectAllCheckboxProps={() => ({
              onChange: e => {
                setRowSelection(prev => {
                  const payload = {
                    select: e.target.checked,
                    data: Object.keys(prev)
                  }
                  const obj: any = {}
                  mutationPick(payload, {
                    onSuccess(data) {
                      data.data.data.forEach((element: any) => {
                        obj[element] = true
                      })
                    }
                  })
                  return obj
                })
              }
            })}
            onRowSelectionChange={onHandlePick}
            enableRowSelection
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
            positionToolbarAlertBanner='none'
            rowCount={data?.total ?? 0}
            state={{
              isLoading: isLoading || loadingExportData || isLoadingPick,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching || loadingExportData || isLoadingPick,
              sorting,
              rowSelection
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </CardContent>
      </Card>
    </Stack>
  )
}

export default MainPage
