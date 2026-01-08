import React, { FC, useCallback, useMemo, SyntheticEvent, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh, FileUploadOutlined, FileDownloadOutlined, Search } from '@mui/icons-material'
import { useGetListTable, useExportFile, useUploadFile, useGetDetailReedem, useGetAutoFillData } from '../hooks'
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  Divider,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Tooltip,
  Typography,
  debounce
} from '@mui/material'
import { useRouter } from 'next/router'
import { IListReedemItem } from 'src/types'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { ModalPrice, ModalUpload } from 'src/components'
import LinkNext from 'next/link'
import { NavigateNext } from '@mui/icons-material'

const breadcrumbs = [
  <LinkNext passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </LinkNext>,
  <LinkNext passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Loyalty Program
    </Typography>
  </LinkNext>,
  <Typography key='3' fontWeight='600'>
    Rewards Item
  </Typography>
]
const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutationExport = useExportFile({ reedemId: '' })
  const mutationUpload = useUploadFile()
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [reedemItemId, setRedeemItemId] = useState<any>('')
  const { data: detailReedem } = useGetDetailReedem({ reedemItemId })
  const { data: dataAutoFill } = useGetAutoFillData({ voucherId: reedemItemId })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [openModalShowAllPrice, setOpenModalShowAllPrice] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState([])
  const toggleModalShowAllPrice = useCallback(() => {
    setOpenModalShowAllPrice(!openModalShowAllPrice)
  }, [openModalShowAllPrice])
  const [openModalShowImport, setOpenModalShowImport] = useState(false)
  const toggleModalShowImport = useCallback(() => {
    setOpenModalShowImport(!openModalShowImport)
  }, [openModalShowImport])
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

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

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const dataTable: any = useGetListTable({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const submitFile = useCallback(() => {
    mutationUpload.mutate(
      {
        file: linkDocument
      },
      {
        onSuccess(response: any) {
          if (response) {
            setUploadSuccess(response?.data)
            if (response?.data?.success > 0 && response?.data?.failed === 0) {
              const timeout = setTimeout(() => {
                toggleModalShowImport()
                refetch()
                setUploadSuccess([])
              }, 3000)
              return () => clearTimeout(timeout)
            }
          }
        },
        onError(err: any) {
          console.log('error submit add notification', err)
        }
      }
    )
  }, [linkDocument, mutationUpload, refetch, toggleModalShowImport])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `reedem_list.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={toggleModalShowImport}
              >
                Import
              </Button>
              <Button
                disabled={mutationExport?.isLoading}
                color='secondary'
                startIcon={<FileDownloadOutlined />}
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
                router.push(`/reedem-item/add`)
              }}
              variant='contained'
            >
              Add Reward Items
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
  }, [
    ability,
    router,
    toggleModalShowImport,
    mutationExport?.isLoading,
    anchorEl,
    isDataSearch,
    refetch,
    handleDropdownClose,
    onExportFile
  ])

  const onClickNotificationDetail = useCallback(
    (row: IListReedemItem) => {
      router.push(`/reedem-item/detail/${row.id}`)
    },
    [router]
  )

  const onClickShowPrice = useCallback(
    (data: IListReedemItem) => {
      setRedeemItemId(data?.id)
      toggleModalShowAllPrice()
    },
    [toggleModalShowAllPrice]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <MaterialReactTable
            columns={columns(onClickNotificationDetail, onClickShowPrice)}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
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
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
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
        </Card>
        {dataAutoFill?.data && detailReedem?.data?.coinCosts && (
          <ModalPrice
            openModal={openModalShowAllPrice}
            toggle={toggleModalShowAllPrice}
            data={detailReedem?.data?.coinCosts}
            dataAutoFill={dataAutoFill?.data}
          />
        )}
        <ModalUpload
          openModal={openModalShowImport}
          toggle={toggleModalShowImport}
          setLinkDocument={setLinkDocument}
          linkDocument={linkDocument}
          submitFile={submitFile}
          uploadSuccess={uploadSuccess}
          setUploadSuccess={setUploadSuccess}
        />
      </>
    )
  }, [
    onClickNotificationDetail,
    onClickShowPrice,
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
    sorting,
    openModalShowAllPrice,
    toggleModalShowAllPrice,
    detailReedem?.data?.coinCosts,
    dataAutoFill?.data,
    openModalShowImport,
    toggleModalShowImport,
    linkDocument,
    submitFile,
    uploadSuccess
  ])

  return RenderMain
}

export default MainPage
