/* React Imports */
import React, { FC, useCallback, useMemo, useState, useContext } from 'react'

/* Mui Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'
import { Card, CardHeader, Breadcrumbs, Stack, Typography, CardContent, Tooltip, IconButton } from '@mui/material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useRouter } from 'next/router'
import Link from 'next/link'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import columns from './column'
import { useGetListTable } from '../hooks'
import { IListInHouseTransferPicklist, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/inhouse-transfer-picklist'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    In House Transfer Picklist
  </Typography>
]

const MainPage: FC<{}> = () => {
  /* Hooks */
  const ability = useContext(AbilityContext)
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
    columnFilters,
    pagination,
    sorting,
    sites: selectedSite?.sitesCode
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickInHouseTransferPicklistAction = useCallback(
    (row: IListInHouseTransferPicklist, action: string) => {
      router.push(`/wms/inhouse-transfer-picklist/${action}/${row.transferInhouseRequestId}`)
    },
    [router]
  )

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

  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='In House Transfer Picklist' />
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickInHouseTransferPicklistAction,
                pagination.pageIndex,
                pagination.pageSize,
                ability?.can('MANAGE', router.pathname)
              )}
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
  }, [
    ability,
    data?.data,
    data?.total,
    handleChangePagination,
    isError,
    isFetching,
    isLoading,
    onClickInHouseTransferPicklistAction,
    pagination,
    renderToolbar,
    router.pathname,
    sorting
  ])

  return RenderMain
}

export default MainPage
