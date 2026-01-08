import { FC, useMemo, useState, useCallback, useEffect, SyntheticEvent, useContext } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Refresh, FileUploadOutlined, Search } from '@mui/icons-material'
import 'dayjs/locale/id'
import columns from './column'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import dayjs, { Dayjs } from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs'
import { DateRange, DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import moment from 'moment'
import { IListTransaction } from 'src/types'
import ModalDelivery from 'src/components/ModalDelivery'
import { ModalDetails } from 'src/components'
import {
  useGetListTableHistory,
  useCalculateCoins,
  useFinishByOutlet,
  useRecalculateCoins,
  useExportFile
} from '../hook'
import {
  Card,
  Box,
  Tooltip,
  IconButton,
  Button,
  Stack,
  TextField,
  Menu,
  MenuItem,
  Divider,
  debounce,
  Grid
} from '@mui/material'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const mutation = useCalculateCoins()
  const mutationExport = useExportFile()
  const mutationFinishedOutlet = useFinishByOutlet()
  const mutationRecalculate = useRecalculateCoins()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)

  //FETCH LIST TRANCSACTION
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [newDate, setNewDate] = useState<{ startDate: string | null | undefined; endDate: string | null | undefined }>({
    startDate: '',
    endDate: ''
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetListTableHistory({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    newDate
  })

  //USE EFFECT
  const [flag, setFlag] = useState<number>(0)
  useEffect(() => {
    let now = new Date()
    let y = now.getFullYear()
    let m = now.getMonth() + 1
    let d = now.getDate()
    let start
    let end

    if (m === 12) {
      start = `${y}-${m < 10 ? 0 : ''}${m}-${d < 10 ? 0 : ''}${d}`
      end = `${y + 1}-01-${d}`
    } else {
      start = `${y}-${m < 10 ? 0 : ''}${m}-${d < 10 ? 0 : ''}${d}`
      end = `${y}-${m < 10 ? 0 : ''}${m + 1}-${d < 10 ? 0 : ''}${d}`
    }
    if (flag === 0) {
      setNewDate({ startDate: start, endDate: end })
    }
  }, [flag])

  //STATE
  dayjs.locale('id')
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [dataSelected, setDataSelected] = useState<IListTransaction>()
  const [transactionSelected, setTransactionSelected] = useState<any>('-99')
  const [openModalDetails, setOpenModalDetails] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [transactionDetailsSelected, setTransactionDetailsSelected] = useState<any>('-99')
  const [openModalDelivery, setOpenModalDelivery] = useState<boolean>(false)

  //FUNCTIONS
  const toggleModalDelivery = useCallback(() => {
    setOpenModalDelivery(!openModalDelivery)
  }, [openModalDelivery])

  const toggleModalDetails = useCallback(() => {
    setOpenModalDetails(!openModalDetails)
  }, [openModalDetails])

  const [dateValue, setDateValue] = useState<DateRange<Dayjs | null>>([
    dayjs(moment().format('YYYY-MM-DD')),
    dayjs(moment().add(1, 'M').format('YYYY-MM-DD'))
  ])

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

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'asc',
          startEnd: newDate.endDate,
          startPeriod: newDate.startDate,
          type: type
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `Transaction ${moment(newDate.startDate).format('DD-MM-YYYY')} - ${moment(
                newDate.endDate
              ).format('DD-MM-YYYY')}.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
      newDate.endDate,
      newDate.startDate,
      dispatch
    ]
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

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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
                size='small'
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
                <MenuItem onClick={() => onExportFile('CSV')}>CSV</MenuItem>
              </Menu>
            </>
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
    router.pathname,
    mutationExport?.isLoading,
    anchorEl,
    isDataSearch,
    refetch,
    handleDropdownClose,
    onExportFile
  ])

  const actionCalculateCoins = useCallback(
    (dataList: IListTransaction) => {
      try {
        mutationRecalculate.mutate(
          {
            cartId: dataList?.cartId
          },
          {
            onSuccess(data) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Calculate Coins'
                  })
                )
                console.log('success>>response>>recalculate')
              }
            },
            onError(err) {
              console.log('err>>response>>recalculate', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>recalculate', error)
      }
    },
    [dispatch, mutationRecalculate]
  )

  const actionFinishByOutlet = useCallback(
    (data: IListTransaction) => {
      try {
        mutationFinishedOutlet.mutate(
          {
            cartId: data?.cartId
          },
          {
            onSuccess(data) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Finish By Outlet'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>calculates', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>calculatecoins', error)
      }
    },
    [dispatch, mutationFinishedOutlet]
  )

  const toggleModalDeliveryDetails = useCallback(
    (data: IListTransaction) => {
      setDataSelected(data)
      setTransactionSelected(data?.cartId)
      toggleModalDelivery()
    },
    [toggleModalDelivery]
  )

  const toggleModalsDetails = useCallback(
    (data: IListTransaction) => {
      setTransactionDetailsSelected(data?.cartId)
      toggleModalDetails()
    },
    [toggleModalDetails]
  )

  const RenderTable = useMemo(() => {
    return (
      <>
        <Card>
          <Box sx={{ display: 'flex', justifyContent: 'end', my: 5, mr: 5 }}>
            <Stack spacing={3}>
              <LocalizationProvider dateAdapter={AdapterDayjs} localeText={{ start: 'Start Date', end: 'End Date' }}>
                <DateRangePicker
                  value={dateValue}
                  inputFormat='DD-MM-YYYY'
                  onChange={(values: any) => {
                    handleChangeDate(values)
                  }}
                  renderInput={(startProps: any, endProps: any) => (
                    <>
                      <TextField size='small' {...startProps} />
                      <Box sx={{ mx: 2 }}> to </Box>
                      <TextField size='small' {...endProps} />
                    </>
                  )}
                />
              </LocalizationProvider>
            </Stack>
          </Box>
          <MaterialReactTable
            columns={columns(
              actionCalculateCoins,
              fetchingSubmit,
              toggleModalDeliveryDetails,
              toggleModalsDetails,
              actionFinishByOutlet,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data || []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualSorting
            enableStickyHeader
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
            renderTopToolbarCustomActions={renderToolbar}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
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
          {transactionSelected !== '-99' && (
            <ModalDelivery openModal={openModalDelivery} cart={transactionSelected} toggle={toggleModalDelivery} />
          )}
          {transactionDetailsSelected !== '-99' && (
            <ModalDetails
              openModal={openModalDetails}
              cartId={transactionDetailsSelected}
              newDate={newDate}
              toggle={toggleModalDetails}
              visible={ability?.can('MANAGE', router.pathname)}
              actionFinishByOutlet={actionFinishByOutlet}
              toggleModalDeliveryDetails={toggleModalDeliveryDetails}
              fetchData={mutationFinishedOutlet?.isSuccess}
              actionCalculateCoins={actionCalculateCoins}
              fetchingSubmit={mutationRecalculate?.isLoading}
            />
          )}
        </Card>
      </>
    )
  }, [
    mutationRecalculate?.isLoading,
    mutationFinishedOutlet?.isSuccess,
    ability,
    router,
    newDate,
    transactionSelected,
    openModalDetails,
    openModalDelivery,
    toggleModalDelivery,
    toggleModalDeliveryDetails,
    toggleModalDetails,
    toggleModalsDetails,
    transactionDetailsSelected,
    actionCalculateCoins,
    globalFilter,
    fetchingSubmit,
    isError,
    isLoading,
    pagination,
    isFetching,
    renderToolbar,
    sorting,
    dateValue,
    handleChangeDate,
    data?.data,
    data?.total,
    handleChangeSearch,
    handleChangePagination,
    actionFinishByOutlet
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderTable}</>
  }, [RenderTable])

  return RenderMain
}

export default MainPage
