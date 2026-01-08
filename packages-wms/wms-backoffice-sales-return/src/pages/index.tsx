/* React Imports */
import React, { useCallback, useState, useContext, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Typography,
  Card,
  CardHeader,
  Stack,
  Button,
  Tooltip,
  IconButton,
  CardContent
} from '@mui/material'
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'

/* Custom Imports */
import columns from './column'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { IListSalesOrder, IListSite } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-return' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Sales Order Return
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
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

  /* Funtions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickSalesOrderAction = useCallback(
    (row: IListSalesOrder, action: string) => {
      router.push(`/wms/sales-order-return/${action}/${row.salesOrderOutId}`)
    },
    [router]
  )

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
          title='Sales Order Return'
          action={
            ability?.can('MANAGE', router.pathname) && (
              <Button
                color='primary'
                onClick={() => {
                  router.push('/wms/sales-order-return/add')
                }}
                variant='contained'
              >
                Add New
              </Button>
            )
          }
        />
        <CardContent>
          <MaterialReactTable
            columns={columns(onClickSalesOrderAction, pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enablePinning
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
