/* React Imports */
import React, { useCallback, useState, useContext } from 'react'

/* MUI Imports */
import {
  Button,
  Card,
  CardHeader,
  Breadcrumbs,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  CardContent
} from '@mui/material'
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import { useRouter } from 'next/router'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

/* Custom Imports */
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import columns from './column'
import { useGetListTable } from '../hooks'
import { IListInHouseTransferRequest, IListSite } from '../types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/in-house-transfer-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    In House Transfer Request
  </Typography>
]

const MainComponent = () => {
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

  const onClickTransferRequestAction = useCallback(
    (row: IListInHouseTransferRequest, action: string) => {
      router.push(`/wms/in-house-transfer-request/${action}/${row.transferInhouseRequestId}`)
    },
    [router]
  )

  /* Render Functions */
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
          title='In House Transfer Request'
          action={
            ability?.can('MANAGE', router.pathname) && (
              <Button
                color='primary'
                onClick={() => {
                  router.push(`/wms/in-house-transfer-request/add`)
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
            columns={columns(
              onClickTransferRequestAction,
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
}

export default MainComponent
