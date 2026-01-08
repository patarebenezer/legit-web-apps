import { useCallback, useMemo, useState, useContext } from 'react'
import { useRouter } from 'next/router'
//mui
import columns from './column'
import MaterialReactTable from 'material-react-table'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { Box, Button, Card, IconButton, Tooltip, MenuItem, Menu, Divider, CardHeader, debounce } from '@mui/material'
//types
import { IListToken } from 'src/types'
import type { PaginationState } from '@tanstack/react-table'
//hook
import { useGetListTable, useDeleteTicket, useExportFile } from '../hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
//components
import { ModalDelete } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const ListToken = () => {
  //query
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteTicket()
  const mutationExport = useExportFile()
  const ability = useContext(AbilityContext)

  //state
  const [tokenSelected, setTokenSelected] = useState<string>()
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)

  //query get list table
  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    globalFilter,
    pagination
  })

  //function
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const onClickTopUp = useCallback(
    (row: IListToken) => {
      router.push(`/token/top-up/${row.id}`)
    },
    [router]
  )

  const onClickRefund = useCallback(
    (row: IListToken) => {
      router.push(`/token/refund/${row.id}`)
    },
    [router]
  )

  const onClickPresale = useCallback(
    (row: IListToken) => {
      router.push(`/token/presale/${row.id}`)
    },
    [router]
  )

  const onClickTicketDetail = useCallback(
    (row: IListToken) => {
      router.push(`/token/detail/${row.id}`)
    },
    [router]
  )

  const toggleModalDelete = useCallback(() => {
    setIsModalDeleteOpen(!isModalDeleteOpen)
  }, [isModalDeleteOpen])

  const onClickOpenModalDelete = useCallback(
    (data: IListToken) => {
      setTokenSelected(data?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleDeleteData = useCallback(() => {
    toggleModalDelete()
    try {
      mutationDelete.mutate(
        {
          tokenId: tokenSelected
        },
        {
          onSuccess(data) {
            if (data) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Token Successfully Deleted'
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
  }, [dispatch, mutationDelete, refetch, tokenSelected, toggleModalDelete])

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

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `token_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [mutationExport, pagination.pageSize, globalFilter, dispatch]
  )

  //top toolbar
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
              onClose={() => setAnchorEl(null)}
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
              router.push(`/token/add`)
            }}
            variant='contained'
          >
            Add Token
          </Button>
        )}
      </Box>
    )
  }, [mutationExport?.isLoading, anchorEl, ability, router, refetch, onExportFile])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader title='Token' />
        <MaterialReactTable
          columns={columns(
            onClickTicketDetail,
            onClickOpenModalDelete,
            onClickTopUp,
            onClickRefund,
            onClickPresale,
            ability?.can('MANAGE', router.pathname)
          )}
          data={data?.data || []} //data is undefined on first render
          enableRowNumbers
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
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
          onGlobalFilterChange={handleChangeSearch}
          onPaginationChange={handleChangePagination}
          positionToolbarAlertBanner='bottom'
          rowCount={data?.total ?? 0}
          state={{
            globalFilter,
            isLoading,
            pagination,
            showAlertBanner: isError,
            showProgressBars: isFetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
        <ModalDelete
          isModalDeleteOpen={isModalDeleteOpen}
          toggleModalDelete={toggleModalDelete}
          handleDeleteData={handleDeleteData}
        />
      </Card>
    )
  }, [
    onClickTicketDetail,
    onClickOpenModalDelete,
    onClickTopUp,
    onClickRefund,
    onClickPresale,
    ability,
    router.pathname,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    isModalDeleteOpen,
    toggleModalDelete,
    handleDeleteData
  ])

  return RenderMain
}

export default ListToken
