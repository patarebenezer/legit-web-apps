import React, { useMemo, useState, useEffect, useCallback, SyntheticEvent } from 'react'
import type { PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import {
  Card,
  Box,
  Stack,
  TextField,
  Grid,
  Tooltip,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Breadcrumbs
} from '@mui/material'
import { Refresh, NavigateNext, FileDownload } from '@mui/icons-material'
import moment from 'moment'
import columns from './column'
import { useRouter } from 'next/router'
import { useGetListTable, useGetOrderList, useExportFile, useGetListDataByOutlet, useExportFileDetail } from '../hook'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs'
import { DateRange, DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import dayjs, { Dayjs } from 'dayjs'
import { IListOutlet, IListSalesRecap } from 'src/types'
import ModalSalesRecapDetail from 'src/components/ModalSalesRecapDetail'
import Autocomplete from '@mui/material/Autocomplete'
import Link from 'next/link'

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Report</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Sales Recap
  </Typography>
]

const CoreSalesRecapV2Page = () => {
  /* Store */
  const router = useRouter()
  const mutationExport = useExportFile()
  const mutationExportDetail = useExportFileDetail()
  const dispatch = useAppDispatch()
  dayjs.locale('id')

  /* State */
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [paginationOrderList] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [paginationOutlet] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 500
  })

  const [newDate, setNewDate] = useState<{ startDate: string | null | undefined; endDate: string | null | undefined }>({
    startDate: '',
    endDate: ''
  })

  const [flag, setFlag] = useState<number>(0)

  const [dateValue, setDateValue] = useState<DateRange<Dayjs | null>>([dayjs().subtract(7, 'day'), dayjs()])

  const [openModalSalesRecapDetail, setOpenModalSalesRecapDetail] = useState<boolean>(false)
  const [orderDetailSelected, setOrderDetailSelected] = useState<string | null>('')
  const [salesRecapDetailSelected, setSalesRecapDetailSelected] = useState<IListSalesRecap>()
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [globalFilterOutlet] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [selectedOutlet, setSelectedOutlet] = useState<IListOutlet[]>([])

  const toggleModalSalesRecapDetail = useCallback(() => {
    setOpenModalSalesRecapDetail(!openModalSalesRecapDetail)
  }, [openModalSalesRecapDetail])

  /* Effect */
  useEffect(() => {
    let now = new Date()
    let y = now.getFullYear()
    let m = now.getMonth()
    let d = now.getDate()
    let start
    let end

    if (m === 12) {
      start = `${y}-${m < 10 ? 0 : ''}${m}-${d < 10 ? 0 : ''}${d}`
      end = `${y + 1}-01-${d}`
    } else {
      start = `${y}-${m < 10 ? '0' : ''}${m + 1}-${(d - 7).toString().padStart(2, '0')}`
      end = `${y}-${m < 10 ? 0 : ''}${m + 1}-${d < 10 ? 0 : ''}${d}`
    }
    if (flag === 0) {
      setNewDate({ startDate: start, endDate: end })
    }
  }, [flag])

  /* Queries */
  const {
    data: listSalesRecap,
    isError,
    isLoading,
    isFetching,
    refetch
  } = useGetListTable({
    globalFilter,
    newDate,
    pagination,
    outletId: selectedOutlet.map(outlet => outlet.outletId || 0)
  })

  const { data: listByOutlet } = useGetListDataByOutlet({
    globalFilterOutlet,
    paginationOutlet
  })

  /* Function */

  const onExportFile = useCallback(
    (fileType: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          fileType: fileType,
          // pageSize: pagination.pageSize,
          // pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          startDate: newDate.startDate,
          endDate: newDate.endDate,
          outletIds: selectedOutlet.map(outlet => outlet.outletId || 0)
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `Sales Recap Report ${moment(newDate.startDate).format('DD-MM-YYYY')} - ${moment(
                newDate.endDate
              ).format('DD-MM-YYYY')}.${fileType === 'csv' ? 'csv' : 'xlsx'}`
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
    [mutationExport, globalFilter, newDate.startDate, newDate.endDate, selectedOutlet, dispatch]
  )

  const onExportFileDetail = useCallback(
    (fileType: string) => {
      setAnchorEl(null)
      mutationExportDetail.mutate(
        {
          fileType: fileType,
          // pageSize: pagination.pageSize,
          // pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          startDate: newDate.startDate,
          endDate: newDate.endDate,
          outletIds: selectedOutlet.map(outlet => outlet.outletId || 0)
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `Sales Recap Detail Report ${moment(newDate.startDate).format('DD-MM-YYYY')} - ${moment(
                newDate.endDate
              ).format('DD-MM-YYYY')}.${fileType === 'csv' ? 'csv' : 'xlsx'}`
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
    [mutationExportDetail, globalFilter, newDate.startDate, newDate.endDate, selectedOutlet, dispatch]
  )

  const handleChangeDate = useCallback(
    (val: any) => {
      setFlag(flag + 1)

      const start = `${val[0]?.year()}-${val[0]?.month() + 1 < 10 ? 0 : ''}${val[0]?.month() + 1}-${
        val[0]?.date() < 10 ? 0 : ''
      }${val[0]?.date()}`

      const end = `${val[1]?.year()}-${val[1]?.month() + 1 < 10 ? 0 : ''}${val[1]?.month() + 1}-${
        val[1]?.date() < 10 ? 0 : ''
      }${val[1]?.date()}`

      if (start !== 'undefined-NaN-undefined' && end !== 'undefined-NaN-undefined') {
        setNewDate({
          startDate: start,
          endDate: end
        })
        setDateValue(val)
      } else {
        setNewDate({
          startDate: null,
          endDate: null
        })
      }
      setPagination({
        pageIndex: 0,
        pageSize: cachePagination.pageSize
      })
    },
    [cachePagination.pageSize, flag]
  )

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

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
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
          <MenuItem onClick={() => onExportFile('xlsx')} sx={{ py: 2 }}>
            Sales Recap Report
          </MenuItem>
          <Divider sx={{ mt: 0, mb: 1 }} />
          <MenuItem onClick={() => onExportFileDetail('xlsx')}>Sales Recap Detail Report</MenuItem>
        </Menu>
      </Box>
    )
  }, [anchorEl, handleDropdownClose, onExportFile, onExportFileDetail, refetch])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (!value) {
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

  const { data: dataOrderDetail } = useGetOrderList({
    paginationOrderList,
    orderID: orderDetailSelected
  })

  const handleModalDetailSalesRecap = useCallback(
    (row: MRT_Row<IListSalesRecap>) => {
      setSalesRecapDetailSelected(row?.original)
      setOrderDetailSelected(row?.original.orderId)
      toggleModalSalesRecapDetail()
    },
    [toggleModalSalesRecapDetail]
  )

  const renderOptionsListOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<IListOutlet>) => {
    return (
      <li {...props} key={option.outletId}>
        {option.outletName}
      </li>
    )
  }

  const RenderTable = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Box sx={{ p: 4 }}>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={3} md={5}>
                <Autocomplete
                  id='combo-box-demo'
                  size='small'
                  fullWidth
                  multiple
                  options={(listByOutlet?.data?.data as IListOutlet[]) || []}
                  renderOption={renderOptionsListOutlet}
                  getOptionLabel={(option: IListOutlet) => option.outletName}
                  isOptionEqualToValue={(option, value) => option.outletId === value.outletId}
                  value={selectedOutlet}
                  onChange={(event, newValue) => {
                    setSelectedOutlet(newValue)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      label='Select Outlet'
                      placeholder='Choose Outlet'
                      color='primary'
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={5}>
                <Stack spacing={3}>
                  <LocalizationProvider
                    dateAdapter={AdapterDayjs}
                    localeText={{ start: 'Start Date', end: 'End Date' }}
                  >
                    <DateRangePicker
                      value={dateValue}
                      inputFormat='DD-MM-YYYY'
                      onChange={(values: any) => {
                        handleChangeDate(values)
                      }}
                      renderInput={(startProps: any, endProps: any) => (
                        <>
                          <TextField size='small' {...startProps} fullWidth />
                          <Box sx={{ mx: 2 }}>-</Box>
                          <TextField size='small' {...endProps} fullWidth />
                        </>
                      )}
                    />
                  </LocalizationProvider>
                </Stack>
              </Grid>
              <Grid item xs={12} sm={3} md={2}>
                <Button
                  disabled={mutationExport?.isLoading}
                  color='secondary'
                  startIcon={<FileDownload />}
                  variant='outlined'
                  onClick={handleDropdownOpen}
                  fullWidth
                >
                  Export
                </Button>
              </Grid>
            </Grid>
          </Box>
          <MaterialReactTable
            columns={columns(handleModalDetailSalesRecap, pagination.pageIndex, pagination.pageSize)}
            data={listSalesRecap?.data?.data ?? []}
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualSorting
            enableStickyHeader
            enableSorting={false}
            enableDensityToggle={false}
            enableColumnActions={false}
            enableColumnFilters={false}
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
            onSortingChange={setSorting}
            renderTopToolbarCustomActions={renderToolbar}
            onPaginationChange={handleChangePagination}
            onGlobalFilterChange={handleChangeSearch}
            positionToolbarAlertBanner='bottom'
            rowCount={listSalesRecap?.data?.totalData ?? 0}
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
        <Grid item xs={12} md={6}>
          {openModalSalesRecapDetail && (
            <ModalSalesRecapDetail
              openModal={openModalSalesRecapDetail}
              toggle={toggleModalSalesRecapDetail}
              dataSalesRecap={salesRecapDetailSelected}
              dataOrder={dataOrderDetail?.data?.data || []}
            />
          )}
        </Grid>
      </>
    )
  }, [
    dataOrderDetail?.data?.data,
    dateValue,
    globalFilter,
    handleChangeDate,
    handleChangePagination,
    handleChangeSearch,
    handleModalDetailSalesRecap,
    isError,
    isFetching,
    isLoading,
    listByOutlet?.data?.data,
    listSalesRecap?.data?.data,
    listSalesRecap?.data?.totalData,
    mutationExport?.isLoading,
    openModalSalesRecapDetail,
    pagination,
    renderToolbar,
    salesRecapDetailSelected,
    selectedOutlet,
    sorting,
    toggleModalSalesRecapDetail
  ])

  return RenderTable
}

export default CoreSalesRecapV2Page
