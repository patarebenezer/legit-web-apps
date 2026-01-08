/* React Imports */
import React, { useCallback, useMemo, useState, useEffect, useContext } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Card,
  CardHeader,
  Stack,
  Typography,
  Button,
  Tooltip,
  IconButton,
  CardContent
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListGoodReceive, IListSite } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/good-return' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock In</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Goods Receive Return
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const ability = useContext(AbilityContext)
  const canManage = ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])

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

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickGoodReceiveAction = useCallback(
    (row: IListGoodReceive) => {
      router.push(`good-return/edit/${row.goodsReceivePurchaseOrderId}`)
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

  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Goods Receive Return'
            action={
              canManage && (
                <Button
                  color='primary'
                  onClick={() => {
                    router.push('/wms/good-return/add')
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
              columns={columns(onClickGoodReceiveAction, pagination.pageIndex, pagination.pageSize, canManage)}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              enableSorting={false}
              enableColumnActions={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              manualSorting
              enableStickyHeader
              enableStickyFooter
              renderTopToolbarCustomActions={() => (
                <Tooltip arrow title='Refresh Data'>
                  <IconButton onClick={() => refetch()}>
                    <Refresh />
                  </IconButton>
                </Tooltip>
              )}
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
  }, [
    canManage,
    data?.data,
    data?.total,
    handleChangePagination,
    isError,
    isFetching,
    isLoading,
    onClickGoodReceiveAction,
    pagination,
    refetch,
    router,
    sorting
  ])

  return RenderMain
}

export default MainPage
