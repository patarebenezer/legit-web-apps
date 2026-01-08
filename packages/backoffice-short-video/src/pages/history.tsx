import { useMemo, useState, useCallback, useContext } from 'react'
import {
  Box,
  Card,
  CardHeader,
  Grid,
  Typography,
  Tooltip,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Divider,
  debounce
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import {
  ThumbUpAlt,
  ChatBubbleOutlineOutlined,
  ShareOutlined,
  ThumbDownAlt,
  RemoveRedEyeOutlined
} from '@mui/icons-material'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnTable'
import { useRouter } from 'next/router'
import { Refresh, FileUploadOutlined } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useDeleteComment, useExportFile, useGetListHistory, useHideComment } from 'src/hook'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import * as Utils from '@backoffice/utils'
import { IListHistory } from 'src/types'
import { ModalConfirm, ModalDelete } from 'src/components'

type IProps = {
  storyId: string
  status: string
  position: number
}

export function HistoryShortVideo(props: IProps) {
  const { storyId, status, position } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ storyId })
  const ability = useContext(AbilityContext)
  const [commentSelected, setCommentSelected] = useState<any>('')
  const mutationHideComment = useHideComment()
  const mutationDelete = useDeleteComment()

  //pagination
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const dataTable = useGetListHistory({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    storyId
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [openModalHide, setOpenModalHide] = useState<boolean>(false)
  const toggleModalHide = useCallback(() => {
    setOpenModalHide(!openModalHide)
  }, [openModalHide])
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [shortVideoSelected, setShortVideoSelected] = useState<any>('')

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
              const fileName = `detail_history_short_video.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
      </Box>
    )
  }, [anchorEl, mutationExport?.isLoading, refetch, handleDropdownClose, onExportFile])

  const RenderBoxInfo = useMemo(() => {
    return (
      <>
        <Grid container spacing={6}>
          <Grid item xs={3} md={2.4}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#ededff',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <ThumbUpAlt sx={{ color: '#666CFF' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${data?.totalLike ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Like
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={3} md={2.4}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#ffeae9',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <ThumbDownAlt sx={{ color: '#FF4D49' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${data?.totalDislike ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Dislikes
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={3} md={2.4}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#eefbe5',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <ChatBubbleOutlineOutlined sx={{ color: '#72E128' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${data?.totalComment ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Comment
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={3} md={2.4}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#e5f8fe',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <ShareOutlined sx={{ color: '#25c6f9' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${data?.totalShare ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Share
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={3} md={2.4}>
            <Card sx={{ p: '20px' }}>
              <Box
                sx={{
                  backgroundColor: '#edfbe5',
                  borderRadius: '8px',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <RemoveRedEyeOutlined sx={{ color: '#67cb24' }} />
              </Box>
              <Typography variant='h6' sx={{ fontWeight: 500, mt: '24px' }}>
                {`${data?.totalView ?? 0}`}
              </Typography>
              <Typography variant='body2' sx={{ fontWeight: 500, mt: '4px', mb: '18px' }}>
                Total Watches
              </Typography>
              <Typography
                variant='caption'
                sx={{
                  fontWeight: 500,
                  fontSize: 12,
                  backgroundColor: '#edeff1',
                  borderRadius: 64,
                  py: 1,
                  px: 2,
                  marginTop: 10
                }}
              >
                Last 4 Month
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </>
    )
  }, [data?.totalComment, data?.totalDislike, data?.totalLike, data?.totalShare, data?.totalView])

  const onClickComment = useCallback(
    (data: IListHistory) => {
      setCommentSelected(data)
      toggleModalHide()
    },
    [toggleModalHide]
  )

  const toggleModalDeleteShortVideo = useCallback(
    (data: IListHistory) => {
      setShortVideoSelected(data?.storyCommentId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )
  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          storyCommentId: shortVideoSelected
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
                  msg: 'Success Delete Comment'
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

  const onHideData = useCallback(() => {
    try {
      mutationHideComment.mutate(
        {
          storyCommentId: commentSelected?.storyCommentId
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalHide()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: `Success ${commentSelected?.hide ? 'Show' : 'Hide'} Comment`
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>hide', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>hide', error)
    }
  }, [dispatch, mutationHideComment, toggleModalHide, commentSelected?.hide, commentSelected?.storyCommentId, refetch])

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='Details History' />
          <MaterialReactTable
            columns={columns(onClickComment, toggleModalDeleteShortVideo)}
            data={data?.data?.data ?? []}
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
            }}
            manualFiltering
            enableRowNumbers
            rowNumberMode='static'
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
            rowCount={data?.data?.total ?? 0}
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
    handleChangeSearch,
    handleChangePagination,
    data?.data?.total,
    data?.data?.data,
    toggleModalDeleteShortVideo,
    isError,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    ability,
    onClickComment,
    router,
    sorting,
    renderToolbar
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderBoxInfo}
        {RenderTable}
        <Grid item xs={12} md={6}>
          <ModalConfirm
            openModal={openModalHide}
            toggle={toggleModalHide}
            hideData={onHideData}
            wording={commentSelected?.hide ? 'Show' : 'Hide'}
          />
          <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
      </>
    )
  }, [
    RenderBoxInfo,
    onHideData,
    RenderTable,
    openModalDelete,
    toggleModalDelete,
    toggleModalHide,
    onDeleteData,
    commentSelected?.hide,
    openModalHide
  ])
  return RenderMain
}

export default HistoryShortVideo
