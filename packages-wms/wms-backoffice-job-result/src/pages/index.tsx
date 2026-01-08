/* React Imports */
import React, { useContext, useCallback, useMemo, useState } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { ScanModal } from 'src/components'
import { useRouter } from 'next/router'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import type { IListJobResult } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-result' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Job Result
  </Typography>
]

const MainPage: React.FC = () => {
  /* States */
  const [isScanModalOpen, setIsScanModalOpen] = useState(false)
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
  const toggleScanModal = () => setIsScanModalOpen(prev => !prev)

  const onClickJobResultProcess = useCallback(
    (row: IListJobResult) => {
      router.push(`/wms/job-result/process/${row.jobScalingId}`)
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
            title='Job Result'
            action={
              <Button color='primary' onClick={toggleScanModal} variant='contained'>
                Scan
              </Button>
            }
          />
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickJobResultProcess,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
              )}
              data={data?.data ?? []}
              rowNumberMode='static'
              initialState={{ showColumnFilters: true, density: 'compact' }}
              manualFiltering
              manualPagination
              manualSorting
              enablePinning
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
              onPaginationChange={property => setPagination(property)}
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
              getRowId={row => row.jobOrderId}
            />
          </CardContent>
        </Card>
        <ScanModal open={isScanModalOpen} onClose={toggleScanModal} />
      </Stack>
    )
  }, [
    refetch,
    isScanModalOpen,
    ability,
    router,
    data?.data,
    data?.total,
    isError,
    isFetching,
    isLoading,
    onClickJobResultProcess,
    pagination,
    sorting
  ])

  return RenderMain
}

export default MainPage
