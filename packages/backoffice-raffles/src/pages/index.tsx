import { FC, useMemo, useState, useCallback } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useGetListTable } from '../hook'
import { Box, Button, Card, MenuItem, Tooltip, IconButton, Menu, Divider } from '@mui/material'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { IListRaffles } from '../types'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import * as Utils from '@backoffice/utils'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const dataTable = useGetListTable({
    globalFilter,
    pagination
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onClickCoinDetail = useCallback(
    (row: IListRaffles) => {
      router.push(`/raffles/detail/${row?.id}/${row?.status}`)
    },
    [router]
  )

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      setGlobalFilter(value)
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)

      const fileName = `raffles_list.${type === 'CSV' ? 'csv' : 'xlsx'}`

      const params = {
        limit: pagination.pageSize,
        orderBy: 'createdAt',
        pageIndex: pagination.pageIndex,
        ...(globalFilter !== '' ? { search: globalFilter } : {}),
        sortBy: 'desc',
        type: type
      }

      Utils.HttpClient.get(`/api/v1/backoffice/loyalty/export/raffles`, { params, responseType: 'blob' })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
        })
        .catch(err => {
          console.log('error>>generateExcel', err)
        })
    },
    [pagination, globalFilter]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <Button color='secondary' startIcon={<FileUploadOutlined />} variant='outlined' onClick={handleDropdownOpen}>
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleDropdownClose()}
          sx={{ '& .MuiMenu-paper': { width: 230 } }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
            Excel
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
            CSV
          </MenuItem>
        </Menu>
        <Button
          color='primary'
          onClick={() => {
            router.push(`/raffles/add`)
          }}
          variant='contained'
        >
          Add Doorprize
        </Button>
      </Box>
    )
  }, [refetch, router, anchorEl, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            Loyalty Program
          </Link>
          <Typography color='text.primary'>Raffles</Typography>
        </Breadcrumbs>
        <Card sx={{ marginTop: 5 }}>
          <MaterialReactTable
            columns={columns(onClickCoinDetail)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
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
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    onClickCoinDetail,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting
  ])

  return RenderMain
}

export default MainPage
