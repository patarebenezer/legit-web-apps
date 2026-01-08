/* React Imports */
import React, { useContext, useCallback, useMemo, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Card,
  CardHeader,
  Button,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  CardContent
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useRouter } from 'next/router'
import { ScanModal } from 'src/components'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useGetListTable } from 'src/hooks'

/* Type Imports */
import type { IListTransferIn } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-in' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock In</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Transfer In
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
  const [isScanModalOpen, setIsScanModalOpen] = useState(false)

  /* Queries */
  const dataTable = useGetListTable({
    site: selectedSite,
    columnFilters,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  /* Functions */
  const toggleScanModal = () => setIsScanModalOpen(prev => !prev)

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])

  const onClickTransferInAction = useCallback(
    (row: IListTransferIn) => {
      router.push(`/wms/transfer-in/edit/${row.transferOutId}`)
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
          <CardHeader
            title='Transfer In'
            action={
              <Button color='primary' onClick={toggleScanModal} variant='contained'>
                Scan
              </Button>
            }
          />
          <CardContent>
            <MaterialReactTable
              columns={columns(
                onClickTransferInAction,
                pagination.pageIndex,
                pagination.pageSize,
                Boolean(ability?.can('MANAGE', router.pathname))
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
          <ScanModal open={isScanModalOpen} onClose={toggleScanModal} />
        </Card>
      </Stack>
    )
  }, [
    onClickTransferInAction,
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
    isScanModalOpen,
    refetch
  ])

  return RenderMain
}

export default MainPage
