/* React Imports */
import React, { FC, useCallback, useMemo, useState, useContext } from 'react'

/* MUI Imports */
import { Button, Card, CardHeader, Breadcrumbs, Stack, Typography } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useRouter } from 'next/router'
import Link from 'next/link'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import columns from './column'
import { CLoading } from '../components'
import { useGetListTable } from '../hooks'
import { IListPurchaseRequest } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/purchase-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Order Request
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Purchase Request
  </Typography>
]

const MainPage: FC<{}> = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  /* Funtions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const toggleModalEdit = useCallback(
    (data: IListPurchaseRequest) => {
      router.push(`/wms/purchase-request/edit/${data.purchaseRequestId}`)
    },
    [router]
  )

  const toggleModalDetails = useCallback(
    (data: IListPurchaseRequest) => {
      router.push(`/wms/purchase-request/detail/${data.purchaseRequestId}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <CLoading />
        </>
      )
    }

    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Purchase Request'
            action={
              ability?.can('MANAGE', router.pathname) && (
                <Button
                  color='primary'
                  onClick={() => {
                    router.push('/wms/purchase-request/add')
                  }}
                  variant='contained'
                >
                  Add New
                </Button>
              )
            }
          />
          <MaterialReactTable
            columns={columns(
              toggleModalEdit,
              toggleModalDetails,
              pagination.pageIndex,
              pagination.pageSize,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enableSorting={false}
            enableTopToolbar={false}
            enableColumnActions={false}
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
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
            onColumnFiltersChange={setColumnFilters}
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
        </Card>
      </Stack>
    )
  }, [
    isLoading,
    ability,
    router,
    toggleModalEdit,
    toggleModalDetails,
    pagination,
    data?.data,
    data?.total,
    isError,
    handleChangePagination,
    isFetching,
    sorting
  ])

  return RenderMain
}

export default MainPage
