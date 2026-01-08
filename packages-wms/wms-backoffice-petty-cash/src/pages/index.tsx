/** React Importd */
import React, { useState, useCallback, useEffect } from 'react'

/** MUI Imports */
import {
  Breadcrumbs,
  Typography,
  Stack,
  Card,
  CardHeader,
  Button,
  IconButton,
  Tooltip,
  CardContent
} from '@mui/material'
import { FileUploadOutlined, NavigateNext, Refresh } from '@mui/icons-material'

/** Third Party Imports */
import dayjs from 'dayjs'
import MaterialReactTable from 'material-react-table'
import { LoadingButton } from '@mui/lab'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

/** Next Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/** Custom Imports */
import columns from './column'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useGetExportData, useGetListTable } from 'src/hooks'
import type { IListSite, ITypeListTable } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Petty Cash Fund
  </Typography>
]

const MainPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [isExporting, setIsExporting] = useState(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  /* Mutations */
  const { mutateAsync: mutationExport } = useGetExportData({ columnFilters, sites: selectedSite?.sitesCode })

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

  const onClickActions = useCallback(
    (row: ITypeListTable) => {
      router.push(`/wms/petty-cash/detail/${row.pettyCashId}`)
    },
    [router]
  )

  const handleExportTableList = useCallback(() => {
    try {
      setIsExporting(true)
      mutationExport(undefined, {
        onSuccess: data => {
          const fileName = `PETTY-CASH-FUND_${dayjs().format('YYYY-MM-DD')}.xls`
          const url = window.URL.createObjectURL(new Blob([data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          link.remove()
        }
      })
    } catch (error) {
      // nothing
    } finally {
      setIsExporting(false)
    }
  }, [mutationExport])

  /* Effects */
  useEffect(() => {
    setPagination({
      pageSize: 10,
      pageIndex: 0
    })
  }, [selectedSite])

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

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Petty Cash Fund'
          action={
            <Stack direction='row' spacing={2}>
              <LoadingButton
                loading={isExporting}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                onClick={handleExportTableList}
                variant='outlined'
              >
                Export
              </LoadingButton>
              <Button
                color='primary'
                onClick={() => {
                  router.push('/wms/petty-cash/add')
                }}
                variant='contained'
              >
                Add New
              </Button>
            </Stack>
          }
        />
        <CardContent>
          <MaterialReactTable
            columns={columns(onClickActions, pagination.pageIndex, pagination.pageSize)}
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

export default MainPage
