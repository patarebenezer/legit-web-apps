import { FC, useMemo, useState, useCallback, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useDeleteShortVideo, useGetListTable, useExportFile } from '../hook'
import {
  Box,
  Button,
  Card,
  Tooltip,
  IconButton,
  Breadcrumbs,
  Typography,
  Link,
  Grid,
  Menu,
  debounce,
  MenuItem,
  Divider
} from '@mui/material'
import { FileUploadOutlined, Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { IListShortVideo } from '../types'
import { ModalDelete, ModalViewVideo } from 'src/components'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationDelete = useDeleteShortVideo()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ storyId: '' })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [shortVideoSelected, setShortVideoSelected] = useState<any>('')
  const [shortVideoViewSelected, setShortVideoViewSelected] = useState<any>('')
  const ability = useContext(AbilityContext)
  const [pagination, setPagination] = useState<PaginationState>({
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
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [openModalViewVideo, setOpenModalViewVideo] = useState<boolean>(false)
  const toggleModalViewVideo = useCallback(() => {
    setOpenModalViewVideo(!openModalViewVideo)
  }, [openModalViewVideo])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const toggleModalDeleteShortVideo = useCallback(
    (data: IListShortVideo) => {
      setShortVideoSelected(data?.storyId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onClickShortVideoDetail = useCallback(
    (row: IListShortVideo) => {
      router.push(`/short-video/detail/${row.storyId}/${row.status}/${row.position}`)
    },
    [router]
  )

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (value === '') {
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
              const fileName = `list_short_video.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
    [pagination.pageSize, mutationExport, pagination.pageIndex, globalFilter, dispatch]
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
              router.push(`/short-video/add`)
            }}
            variant='contained'
          >
            Add Short Video
          </Button>
        )}
      </Box>
    )
  }, [refetch, router, ability, handleDropdownClose, anchorEl, mutationExport?.isLoading, onExportFile])

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          storyId: shortVideoSelected
        },
        {
          onSuccess(data: any) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Short Video'
                })
              )
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, toggleModalDelete, shortVideoSelected, refetch])

  const toggleModalViewVideoDetails = useCallback(
    (data: IListShortVideo) => {
      setShortVideoViewSelected(data?.urlVideo)
      toggleModalViewVideo()
    },
    [toggleModalViewVideo]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            CMS
          </Link>
          <Typography color='text.primary'>Short Video</Typography>
        </Breadcrumbs>
        <Card sx={{ marginTop: 5 }}>
          <MaterialReactTable
            columns={columns(
              onClickShortVideoDetail,
              toggleModalDeleteShortVideo,
              toggleModalViewVideoDetails,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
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
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
            <ModalViewVideo
              openModal={openModalViewVideo}
              toggle={toggleModalViewVideo}
              linkVideo={shortVideoViewSelected}
            />
          </Grid>
        </Card>
      </>
    )
  }, [
    isLoading,
    data?.data,
    data?.total,
    isError,
    toggleModalDelete,
    openModalViewVideo,
    toggleModalViewVideo,
    shortVideoViewSelected,
    globalFilter,
    toggleModalViewVideoDetails,
    ability,
    router,
    pagination,
    isFetching,
    onDeleteData,
    openModalDelete,
    sorting,
    renderToolbar,
    onClickShortVideoDetail,
    handleChangeSearch,
    handleChangePagination,
    toggleModalDeleteShortVideo
  ])

  return RenderMain
}

export default MainPage
