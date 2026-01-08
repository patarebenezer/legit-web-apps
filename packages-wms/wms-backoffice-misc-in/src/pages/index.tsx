/* React Imports */
import React, { useContext, useCallback, useMemo, useState, useEffect } from 'react'

/* MUI Imports */
import { Breadcrumbs, Button, Card, CardHeader, IconButton, Stack, Tooltip, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { IListMiscIn } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/misc-in' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Misc Issue</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Misc In
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const selectedSite = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Queries */
  const dataTable = useGetListTable({
    site: selectedSite,
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Functions */
  const onClickMiscInDetail = useCallback(
    (row: IListMiscIn) => router.push(`/wms/misc-in/detail/${row.miscInId}`),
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
            title='Misc In'
            {...(ability?.can('MANAGE', router.pathname)
              ? {
                  action: (
                    <Button
                      color='primary'
                      onClick={() => {
                        router.push('/wms/misc-in/add')
                      }}
                      variant='contained'
                    >
                      Add New
                    </Button>
                  )
                }
              : {})}
          />
          <MaterialReactTable
            columns={columns(onClickMiscInDetail, pagination.pageIndex, pagination.pageSize)}
            data={data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            enableSorting={false}
            enableColumnActions={false}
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
            onPaginationChange={setPagination}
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
            getRowId={row => row.miscInId}
          />
        </Card>
      </Stack>
    )
  }, [
    refetch,
    ability,
    data?.data,
    data?.total,
    isError,
    isFetching,
    isLoading,
    onClickMiscInDetail,
    pagination,
    sorting,
    router
  ])

  return RenderMain
}

export default MainPage
