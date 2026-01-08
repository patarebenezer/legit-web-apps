import { useCallback, useMemo, useState, useContext } from 'react'
import { useRouter } from 'next/router'
//mui
import MaterialReactTable from 'material-react-table'
import { Refresh, FileUploadOutlined, NavigateNext } from '@mui/icons-material'
import {
  Box,
  Button,
  Card,
  IconButton,
  Tooltip,
  MenuItem,
  Menu,
  Divider,
  CardHeader,
  debounce,
  Breadcrumbs,
  Typography
} from '@mui/material'
//types
import { IListToken } from 'src/types'
import type { PaginationState } from '@tanstack/react-table'
//hook
import { useExportFile, useGetDetailToken } from '../hooks'
import { useAppDispatch, useAppSelector } from 'backoffice/src/hooks/useStore'
//components
import { ModalDelete } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import Link from 'next/link'
import columnPresale from './columnPresale'
import useGetPresaleListTable from 'src/hooks/useGetPresaleListTable'
import useDeletePresale from 'src/hooks/useDeletePresale'
import useDuplicatePresale from 'src/hooks/useDuplicatePresale'
import ModalDuplicate from 'src/components/ModalDuplicate'

type IProps = {
  tokenId: string
}

const PresaleToken = (props: IProps) => {
  //query
  const { tokenId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationDelete = useDeletePresale()
  const mutationExport = useExportFile()
  const ability = useContext(AbilityContext)
  const accessToken = useAppSelector(state => state.auth.token.access_token)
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
  const [rowSelected, setRowSelected] = useState<string>('')
  const [isModalDuplicateOpen, setIsModalDuplicateOpen] = useState<boolean>(false)
  const toggleModalDuplicate = useCallback(() => {
    setIsModalDuplicateOpen(prev => !prev)
  }, [])

  //query get list table
  const { data: detailToken } = useGetDetailToken({ tokenId })

  const { data, isError, isFetching, isLoading, refetch } = useGetPresaleListTable({
    globalFilter,
    pagination,
    eventId: detailToken?.data.eventId,
    tokenId
  })

  //function
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const onClickPresaleDetail = useCallback(
    (row: IListToken) => {
      router.push({
        pathname: '/token/detailpresale/[id]',
        query: { id: row.id, eventId: row.eventId, status: row.status }
      })
    },
    [router]
  )

  const onClickPresaleAdd = useCallback(
    (tokenId: string) => {
      router.push(`/token/addpresale/${tokenId}`)
    },
    [router]
  )

  const onClickPresaleHistory = useCallback(
    (row: IListToken) => {
      router.push({
        pathname: '/token/historypresale/[id]',
        query: { id: row.id, type: row.type }
      })
    },
    [router]
  )

  const mutation = useDuplicatePresale()
  const onSubmitPresaleDuplicate = useCallback(async () => {
    mutation.mutate(
      {
        id: rowSelected
      },
      {
        onSuccess(data: any) {
          if (data) {
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Presale Successfully Duplicate'
              })
            )
          }
          toggleModalDuplicate()
        },
        onError(err) {
          console.error('Error duplicate data presale', err)
        }
      }
    )
  }, [mutation, toggleModalDuplicate, refetch, dispatch])

  const onClickDuplicate = useCallback(
    (row: IListToken) => {
      setRowSelected(row?.id)
      toggleModalDuplicate()
    },
    [toggleModalDuplicate]
  )

  const onClickPresaleWinner = useCallback(
    (row: IListToken) => {
      router.push({ pathname: `/token/winner/${row.id}`, query: { presaleId: tokenId } })
    },
    [router, tokenId]
  )

  const toggleModalDelete = useCallback(() => {
    setIsModalDeleteOpen(!isModalDeleteOpen)
  }, [isModalDeleteOpen])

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
        <Button color='primary' onClick={() => onClickPresaleAdd(tokenId)} variant='contained'>
          Add Pre-Sale Program
        </Button>
      </Box>
    )
  }, [ability, router.pathname, mutationExport?.isLoading, anchorEl, refetch, onExportFile, onClickPresaleAdd, tokenId])

  const RenderMain = useMemo(() => {
    const breadcrumbs = [
      <Link passHref href='/' color='error'>
        <Typography key='1' sx={{ cursor: 'pointer' }}>
          Home
        </Typography>
      </Link>,
      <Link passHref href='/'>
        <Typography key='2' sx={{ cursor: 'pointer' }}>
          Product
        </Typography>
      </Link>,
      <Link passHref href='/token'>
        <Typography key='3' sx={{ cursor: 'pointer' }}>
          Token
        </Typography>
      </Link>,
      <Typography key='4' fontWeight='500'>
        Presale
      </Typography>
    ]
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Pre-Sale Token Program' />
          <MaterialReactTable
            columns={columnPresale(
              onClickPresaleDetail,
              onClickPresaleHistory,
              onClickPresaleWinner,
              onClickDuplicate,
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
          <ModalDuplicate
            isModalDuplicateOpen={isModalDuplicateOpen}
            toggleModalDuplicate={toggleModalDuplicate}
            onSubmitDuplicate={onSubmitPresaleDuplicate}
          />
        </Card>
      </>
    )
  }, [
    onClickPresaleDetail,
    onClickPresaleHistory,
    onClickPresaleWinner,
    onClickDuplicate,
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
    handleDeleteData,
    isModalDuplicateOpen,
    toggleModalDuplicate,
    onSubmitPresaleDuplicate
  ])

  return RenderMain
}

export default PresaleToken
