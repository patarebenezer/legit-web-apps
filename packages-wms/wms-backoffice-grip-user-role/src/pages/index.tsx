/* React Imports */
import React, { useContext, useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import { Breadcrumbs, Button, Card, CardHeader, IconButton, Stack, Tooltip, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import { useGetListTable } from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListUserRole } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/role-grip' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    GRIP User Role
  </Typography>
]

const MainPage: React.FC = () => {
  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)

  /* Queries */
  const dataTable = useGetListTable({
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickUserRoleAction = useCallback(
    (row: IListUserRole, action: string) => {
      router.push(`/wms/role-grip/${action}/${row.id}`)
    },
    [router]
  )

  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Stack spacing={5}>
          <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
            {breadcrumbs}
          </Breadcrumbs>
          <Card>
            <CardHeader
              title='GRIP User Role'
              {...(ability?.can('MANAGE', router.pathname)
                ? {
                    action: (
                      <Button color='primary' onClick={() => router.push('/wms/role-grip/add')} variant='contained'>
                        Add New
                      </Button>
                    )
                  }
                : {})}
            />
            <MaterialReactTable
              columns={columns(
                onClickUserRoleAction,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
              )}
              data={data?.data ?? []} //data is undefined on first render
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              manualSorting
              enableSorting={false}
              enableColumnActions={false}
              enableGlobalFilter={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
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
          </Card>
        </Stack>
      </>
    )
  }, [
    refetch,
    ability,
    onClickUserRoleAction,
    data?.data,
    data?.total,
    isError,
    handleChangePagination,
    isLoading,
    pagination,
    isFetching,
    sorting,
    router
  ])

  return RenderMain
}

export default MainPage
