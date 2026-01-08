import React, { useCallback, useMemo, SyntheticEvent, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useGetDetailCustomerList, useExportFile, useGetListMenuRecomendation } from '../../hooks'
import {
  Autocomplete,
  Box,
  Button,
  Divider,
  FormHelperText,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  debounce
} from '@mui/material'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  id: string
}

const timeCategoryOption = [
  { name: 'Morning', id: '1' },
  { name: 'Lunch', id: '2' },
  { name: 'Tea Time', id: '3' },
  { name: 'Dinner', id: '4' },
  { name: 'After Hours', id: '5' }
]

export function MenuRecomendation(props: IProps) {
  //props
  const { id } = props

  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ id, menu: 'MENU_RECOMENDATION' })
  const [timeCategory, setTimeCategory] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const ability = useContext(AbilityContext)
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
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
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const dataTable = useGetListMenuRecomendation({
    timeCategory,
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: id
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const { data: dataDetailCustomerList } = useGetDetailCustomerList({
    id: id
  })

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
              const fileName = `${dataDetailCustomerList?.data?.data?.name}_menu_recomendation.${
                type === 'CSV' ? 'csv' : 'xlsx'
              }`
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
    [
      mutationExport,
      pagination.pageSize,
      pagination.pageIndex,
      globalFilter,
      dataDetailCustomerList?.data?.data?.name,
      dispatch
    ]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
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
      </Box>
    )
  }, [mutationExport?.isLoading, ability, router, anchorEl, refetch, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Grid container spacing={5}>
          <Grid item xs={6} md={6}>
            <Autocomplete
              disablePortal
              freeSolo
              id='combo-box-demo'
              options={timeCategoryOption || []}
              getOptionLabel={(options: any) => options?.name}
              onChange={(_, option: any) => setTimeCategory(option?.name || '')}
              fullWidth
              renderInput={params => (
                <TextField
                  {...params}
                  className='form-control'
                  label='Meal Category'
                  placeholder='Meal Category'
                  size='small'
                  id='outlined-search'
                  color='error'
                />
              )}
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: '16px' }}>
          <MaterialReactTable
            columns={columns()}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            enableStickyHeader
            manualSorting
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
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Box>
      </>
    )
  }, [
    timeCategory,
    isLoading,
    handleChangeSearch,
    handleChangePagination,
    data,
    isError,
    renderToolbar,
    globalFilter,
    pagination,
    isFetching,
    sorting
  ])

  return RenderMain
}

export default MenuRecomendation
