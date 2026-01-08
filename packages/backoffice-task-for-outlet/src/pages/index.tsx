import {
  ArrowDropDown,
  ArrowDropUp,
  DescriptionOutlined,
  ImportExport,
  InsertDriveFile,
  NavigateNext,
  Refresh,
  UploadFile
} from '@mui/icons-material'
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  Grid,
  IconButton,
  Link,
  Menu,
  MenuItem,
  Tooltip,
  Typography
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import { useCallback, useMemo, useState } from 'react'
import { ListTaskForOutletProps } from 'src/types'
import ModalShowAllBrand from 'src/components/ModalShowAllBrand'
import { useRouter } from 'next/router'
import { useDeleteTaskForOutlet, useFileTaskOutlet, useGetListOutletByBrand, useGetListTaskForOutlet } from 'src/hooks'
import columnTaskForOutlet from './columnTaskForOutlet'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalDeleteTask from 'src/components/ModalDeleteTask'
import type { ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { debounce } from 'lodash'
import ModalUploadTask from 'src/components/ModalUploadTask'
import * as Utils from '@backoffice/utils'
import useExportTaskOutlet from 'src/hooks/useExportTaskOutlet'

const MainPage = () => {
  const router = useRouter()
  const [openModalShowAllBrand, setOpenModalShowAllBrand] = useState(false)
  const [openModalUpload, setOpenModalUpload] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [idOutlet, setIdOutlet] = useState<string>('')
  const [taskName, setTaskForOutletName] = useState<string>('')
  const [campaignProgram, setCampaignProgram] = useState<string>('')
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const debouncedResults = useMemo(() => debounce((fn: any) => fn(), 500), [])
  const mutationUplaodFile = useFileTaskOutlet()
  const [exportType, setExportType] = useState<string>('')
  const mutationExport = useExportTaskOutlet({
    exportType: exportType
  })

  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = useCallback((event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }, [])

  const handleDropdownClose = useCallback(() => {
    setAnchorEl(null)
  }, [])

  const handleDownloadDetail = useCallback(
    async (value: string) => {
      setExportType(value)
      handleDropdownClose()
      if (exportType) {
        try {
          await mutationExport.refetch()
        } catch (error) {
          console.error(error)
        }
      }
    },
    [exportType, handleDropdownClose, mutationExport]
  )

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

  const dataTable = useGetListTaskForOutlet({
    globalFilter,
    pagination,
    columnFilters
  })

  const {
    data: dataTaskForOutlet,
    isError,
    isFetching: isFetchingTaskOutlet,
    isLoading: isLoadingTaskOutlet,
    refetch
  } = dataTable

  const dispatch = useAppDispatch()
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const breadcrumbs = useMemo(
    () => [
      <Link key='1' href='/'>
        <Typography>Home</Typography>
      </Link>,
      <Link key='2' href='/'>
        <Typography>CMS</Typography>
      </Link>,
      <Typography key='3' fontWeight='600'>
        Task For Outlet
      </Typography>
    ],
    []
  )

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const handleAddTask = useCallback(() => {
    router.push('/task-for-outlet/add')
  }, [router])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const submitFile = useCallback(() => {
    try {
      mutationUplaodFile.mutate(
        {
          idUrl: linkDocument?.data?.data?.id
        },
        {
          onSuccess(data: any) {
            if (data?.status === 200) {
              toggleModalUpload()
              refetch()
              setLinkDocument(null)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: data?.data?.message
                })
              )
            }
          },
          onError() {
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Failed Upload File'
            })
          }
        }
      )
    } catch (error) {
      Utils.utilActions.UtilsShowAlert({
        type: 'error',
        msg: 'Failed Upload File'
      })
    }
  }, [mutationUplaodFile, linkDocument?.data?.data?.id, toggleModalUpload, refetch, dispatch])

  const renderRightAction = useMemo(() => {
    return (
      <Box sx={{ display: 'flex', gap: 4 }}>
        <Button
          startIcon={<ImportExport />}
          endIcon={Boolean(anchorEl) ? <ArrowDropUp /> : <ArrowDropDown />}
          variant='outlined'
          onClick={handleDropdownOpen}
        >
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => handleDropdownClose()}
          sx={{ mt: 2 }}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={() => handleDownloadDetail('EXCEL')} sx={{ py: 2 }}>
            <InsertDriveFile /> <span style={{ fontSize: '1rem', color: '#607274', marginLeft: '5px' }}>EXCEL</span>
          </MenuItem>
          <MenuItem onClick={() => handleDownloadDetail('CSV')} sx={{ py: 2 }}>
            <DescriptionOutlined />
            <span style={{ fontSize: '1rem', color: '#607274', marginLeft: '5px' }}>CSV</span>
          </MenuItem>
        </Menu>
        <Button startIcon={<UploadFile />} variant='outlined' onClick={toggleModalUpload}>
          Import
        </Button>
        <Button variant='contained' onClick={handleAddTask}>
          Add Task
        </Button>
      </Box>
    )
  }, [anchorEl, handleDropdownOpen, toggleModalUpload, handleAddTask, handleDropdownClose, handleDownloadDetail])

  const mutationDelete = useDeleteTaskForOutlet()

  const toggleModalShowAllBrand = useCallback(() => {
    setOpenModalShowAllBrand(!openModalShowAllBrand)
  }, [openModalShowAllBrand])

  const onClickView = useCallback(
    (data: ListTaskForOutletProps) => {
      router.push(`/task-for-outlet/edit/${data.id}`)
    },
    [router]
  )

  const [idBrand, setIdBrand] = useState('')
  const { data: listDetailBrandOutlet } = useGetListOutletByBrand(idBrand, {
    pageIndex: pagination.pageIndex,
    pageSize: pagination.pageSize
  })

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const onClickShowBrandOutlet = useCallback(
    (data: ListTaskForOutletProps) => {
      setTaskForOutletName(data.name)
      setCampaignProgram(data.kpiType)
      toggleModalShowAllBrand()
      setIdBrand(data.id)
    },
    [toggleModalShowAllBrand]
  )

  const onClickDelete = useCallback(
    (data: { id: string }) => {
      setIdOutlet(data.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          taskId: idOutlet
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Task'
                })
              )
            }
          },
          onError(err) {
            console.error('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.error('err>>response>>submit', error)
    }
  }, [mutationDelete, idOutlet, toggleModalDelete, refetch, dispatch])

  const renderModals = useMemo(() => {
    return (
      <>
        <ModalShowAllBrand
          openModal={openModalShowAllBrand}
          toggle={toggleModalShowAllBrand}
          data={listDetailBrandOutlet?.data?.data ?? []}
          campaignName={taskName}
          campaignProgram={campaignProgram}
        />
      </>
    )
  }, [openModalShowAllBrand, toggleModalShowAllBrand, listDetailBrandOutlet?.data?.data, taskName, campaignProgram])

  const renderMain = useMemo(() => {
    return (
      <Box>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mx: 4 }}>
            <Box sx={{ display: 'flex', gap: 4 }}>
              <Tooltip arrow title='Refresh Data'>
                <IconButton onClick={() => refetch()}>
                  <Refresh />
                </IconButton>
              </Tooltip>
              <CardHeader title='Task For Outlet' />
            </Box>
            <Box>{renderRightAction}</Box>
          </Box>
          <MaterialReactTable
            columns={columnTaskForOutlet(pagination, onClickView, onClickShowBrandOutlet, onClickDelete)}
            data={dataTaskForOutlet?.data ?? []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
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
            onPaginationChange={setPagination}
            onColumnFiltersChange={handleChangeColumnFilter}
            onGlobalFilterChange={handleChangeSearch}
            positionToolbarAlertBanner='bottom'
            rowCount={dataTaskForOutlet?.total || 0}
            state={{
              pagination,
              globalFilter,
              columnFilters,
              showAlertBanner: isError,
              isLoading: isLoadingTaskOutlet,
              showProgressBars: isFetchingTaskOutlet
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
        {renderModals}
        <Grid item xs={12} md={6}>
          <ModalDeleteTask openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
        </Grid>
        <ModalUploadTask
          openModal={openModalUpload}
          toggle={toggleModalUpload}
          setLinkDocument={setLinkDocument}
          linkDocument={linkDocument}
          submitFile={submitFile}
        />
      </Box>
    )
  }, [
    breadcrumbs,
    columnFilters,
    dataTaskForOutlet?.data,
    dataTaskForOutlet?.total,
    globalFilter,
    handleChangeColumnFilter,
    handleChangeSearch,
    isError,
    isFetchingTaskOutlet,
    isLoadingTaskOutlet,
    linkDocument,
    onClickDelete,
    onClickShowBrandOutlet,
    onClickView,
    onDeleteData,
    openModalDelete,
    openModalUpload,
    pagination,
    refetch,
    renderModals,
    renderRightAction,
    submitFile,
    toggleModalDelete,
    toggleModalUpload
  ])

  return renderMain
}

export default MainPage
