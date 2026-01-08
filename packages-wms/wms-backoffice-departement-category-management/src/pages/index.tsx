/* React Imports */
import React, { useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, Button, Typography, Stack, Breadcrumbs } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import useGetListTable from 'src/hooks/useGetListTable'
import { IListDepartement } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/departement-category-management' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Department Category Management
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()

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

  /* Functions */
  const onClickDepartementAction = useCallback(
    (row: IListDepartement, action: string) => {
      router.push(`/wms/departement-category-management/${action}/${row.id}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Departement Category Management'
            action={
              <Stack direction='row'>
                <Button
                  color='primary'
                  onClick={() => {
                    router.push('/wms/departement-category-management/add')
                  }}
                  variant='contained'
                >
                  Add New
                </Button>
              </Stack>
            }
          />
          <MaterialReactTable
            columns={columns(onClickDepartementAction, pagination.pageIndex, pagination.pageSize)}
            data={data?.data || []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            enableSorting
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
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalData ?? 0}
            state={{
              isLoading: isLoading,
              pagination,
              showAlertBanner: false,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            enableColumnResizing
          />
        </Card>
      </Stack>
    )
  }, [
    onClickDepartementAction,
    pagination,
    data?.data,
    data?.totalData,
    isError,
    isLoading,
    isFetching,
    sorting,
    router
  ])

  return RenderMain
}

export default MainPage
