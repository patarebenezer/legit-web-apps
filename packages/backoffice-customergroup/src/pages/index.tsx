import React, { FC, useCallback, useMemo, SyntheticEvent, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import { useGetListTable, useExportFile } from '../hooks'
import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  debounce
} from '@mui/material'
import { IListCustomerGroup } from 'src/types'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ groupID: '', isGenerate: false })
  const ability = useContext(AbilityContext)

  //state
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])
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
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        var mobPhone = value?.replace(/^0+/, '')
        setGlobalFilter(mobPhone.replace(/[-]/g, ''))
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `customer_group.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, pagination.pageIndex, globalFilter, dispatch]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', router.pathname) && (
            <>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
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
            </>
          )}
          {ability?.can('MANAGE', router.pathname) && (
            <Button
              color='primary'
              onClick={() => {
                router.push(`/customer-group/add`)
              }}
              variant='contained'
            >
              Add Group
            </Button>
          )}
        </Box>
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [ability, router, mutationExport?.isLoading, anchorEl, isDataSearch, refetch, handleDropdownClose, onExportFile])

  const onClickCustomerGroupDetail = useCallback(
    (row: IListCustomerGroup) => {
      router.push(`/customer-group/detail/${row.id}/${row.status}`)
    },
    [router]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <MaterialReactTable
            columns={columns(onClickCustomerGroupDetail)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
            // manualFiltering
            manualPagination
            manualSorting
            enableStickyHeader
            enableStickyFooter
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF',

                cursor: 'pointer'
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
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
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
    isLoading,
    data?.data,
    isError,
    renderToolbar,
    columnFilters,
    data?.total,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    onClickCustomerGroupDetail,
    handleChangeSearch,
    handleChangePagination
  ])

  return RenderMain
}

export default MainPage
