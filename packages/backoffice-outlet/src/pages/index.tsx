import React, { FC, useCallback, useMemo, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { CLoading } from '@backoffice/components'
import { useGetListTable, useDeleteOutlet, useExportFile } from '../hooks/index'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { IListOutlet } from 'src/types'
import { ModalDelete } from 'src/components'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import {
  Box,
  Button,
  Card,
  CardHeader,
  IconButton,
  Tooltip,
  Menu,
  MenuItem,
  Divider,
  Grid,
  debounce
} from '@mui/material'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile()
  const mutationDelete = useDeleteOutlet()
  const ability = useContext(AbilityContext)

  //FETCH LIST OUTLET
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const {
    data: listOutlet,
    isError,
    isFetching,
    isLoading,
    refetch
  } = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })

  //STATE
  const [outletSelected, setOutletSelected] = useState<number>(-99)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  //FUNCTIONS
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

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

  const toggleModalEdit = useCallback(
    (row: IListOutlet) => {
      router.push(`/outlets/detail/${row.outletId}`)
    },
    [router]
  )

  const toggleModalDeleteOutlet = useCallback(
    (data: IListOutlet) => {
      setOutletSelected(data.outletId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
    [cachePagination, debouncedResults]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          outletId: outletSelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Outlet'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, toggleModalDelete, outletSelected, refetch])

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
              const fileName = `outlet_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <>
            <Button
              color='secondary'
              disabled={mutationExport?.isLoading}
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
              router.push(`/outlets/add`)
            }}
            variant='contained'
          >
            Add Outlets
          </Button>
        )}
      </Box>
    )
  }, [refetch, ability, mutationExport?.isLoading, router, anchorEl, handleDropdownClose, onExportFile])

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <>
          <CLoading />
        </>
      )
    }

    return (
      <Card>
        <CardHeader title='List Outlet' />
        <MaterialReactTable
          columns={columns(toggleModalEdit, toggleModalDeleteOutlet, ability?.can('MANAGE', router.pathname))}
          data={listOutlet?.data ?? []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{ showColumnFilters: false, density: 'compact' }}
          manualPagination
          enableStickyHeader
          enableSorting={false}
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
          rowCount={listOutlet?.totalData ?? 0}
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
        <Grid item xs={12} md={6}>
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
      </Card>
    )
  }, [
    isLoading,
    toggleModalEdit,
    listOutlet?.data,
    listOutlet?.totalData,
    isError,
    ability,
    router,
    renderToolbar,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    handleChangeSearch,
    handleChangePagination,
    onDeleteData,
    openModalDelete,
    toggleModalDelete,
    toggleModalDeleteOutlet
  ])

  return RenderMain
}

export default MainPage
