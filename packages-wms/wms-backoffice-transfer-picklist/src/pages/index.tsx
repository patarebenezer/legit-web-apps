/* React Imports */
import React, { useCallback, useMemo, useState, useContext, useEffect } from 'react'

/* MUI Imports */
import { Card, CardHeader, Breadcrumbs, Stack, Typography, CardContent, IconButton, Tooltip } from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import MaterialReactTable from 'material-react-table'

/* Custom Imports */
import columns from './column'
import { useRouter } from 'next/router'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { IListSite, IListTransferPicklist } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/transfer-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock Out
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Transfer Picklist
  </Typography>
]

const MainPage: React.FC = () => {
  /** Hooks */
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

  const dataTable = useGetListTable({
    sites: selectedSite?.sitesCode,
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickTransferPicklistAction = useCallback(
    (row: IListTransferPicklist, action: string) => {
      router.push(`/wms/transfer-picklist/${action}/${row.transferRequestId}`)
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

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Transfer Picklist' />
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickTransferPicklistAction,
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
    onClickTransferPicklistAction,
    pagination,
    ability,
    router.pathname,
    data?.data,
    data?.total,
    isError,
    handleChangePagination,
    isLoading,
    isFetching,
    sorting,
    refetch
  ])

  return RenderMain
}

export default MainPage
