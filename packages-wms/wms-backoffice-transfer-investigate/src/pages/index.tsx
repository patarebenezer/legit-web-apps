/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Stack, Card, CardHeader, CardContent, IconButton, Tooltip } from '@mui/material'
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import columns from './column'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { useGetListTable } from 'src/hooks'

/* NEXT Imports */
import Link from 'next/link'

/* Type Imports */
import type { IListSite, IListTransferInvestigate } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/investigate-transfer'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Stock In
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Transfer Investigate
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

  /* Functions */
  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickAction = (data: IListTransferInvestigate, action: string) => {
    router.push(`/wms/investigate-transfer/${action}/${data.transferInvestigateId}`)
  }

  /* Effects */
  useEffect(() => {
    setPagination({
      pageSize: 10,
      pageIndex: 0
    })
  }, [selectedSite])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Transfer Investigate' />
        <CardContent>
          <MaterialReactTable
            columns={columns(onClickAction, pagination.pageIndex, pagination.pageSize)}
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
}

export default MainPage
