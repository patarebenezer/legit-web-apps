/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'
import {
  Breadcrumbs,
  Typography,
  Button,
  Card,
  CardHeader,
  Stack,
  CardContent,
  Tooltip,
  IconButton
} from '@mui/material'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Third Party Imports */
import columns from 'src/helpers/column'
import MaterialReactTable from 'material-react-table'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetListTable, useGetCheckHasDraft } from 'src/hooks'

/* Import Types */
import type { IListSite, ITypeListInventoryAdjustment } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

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
  <Typography key='3' fontWeight='600'>
    Daily Stock Adjustment
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Queries */
  const dataTable = useGetListTable({
    sites: selectedSite?.sitesCode,
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const checkHasDraft = useGetCheckHasDraft({ sites: selectedSite?.sitesCode })
  const { data: dataCheckHasDraft } = checkHasDraft

  /* Functions */
  const onClickAction = useCallback(
    (row: ITypeListInventoryAdjustment, action: string) => {
      router.push(`/wms/daily-stock-adjustment/${action}/${row.inventoryAdjustmentId}`)
    },
    [router]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  /* Effects */
  useEffect(() => {
    setPagination({
      pageSize: 10,
      pageIndex: 0
    })
  }, [selectedSite])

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
          title='Daily Stock Adjustment'
          action={
            <Stack>
              <Button
                color='primary'
                variant='contained'
                onClick={() => router.push('/wms/daily-stock-adjustment/add')}
              >
                {dataCheckHasDraft?.inventoryAdjustmentId ? 'Process' : 'Add New'}
              </Button>
            </Stack>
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
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </CardContent>
      </Card>
    </Stack>
  )
}

export default MainPage
