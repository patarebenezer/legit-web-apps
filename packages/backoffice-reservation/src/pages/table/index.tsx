import React, { FC, useCallback, useMemo, useState, useContext, SyntheticEvent, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useGetListBrand, useGetListOutlet, useGetListSync, useGetListTable } from 'src/hooks'
import {
  Autocomplete,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  FormHelperText,
  Grid,
  IconButton,
  Tab,
  TextField,
  Tooltip,
  Typography,
  debounce
} from '@mui/material'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { IListReservation } from 'src/types'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { KeyboardArrowLeft, KeyboardArrowRight, NavigateNext, QrCode2, Refresh } from '@mui/icons-material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { ModalStatus, ModalWhatsapp } from 'src/components'
import ModalScan from 'src/components/ModalScan'
import { useAppSelector } from 'backoffice/src/hooks/useStore'
import { get, isEmpty } from 'lodash'
import moment from 'moment'

interface RenderTableProps {
  data: any
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Lifestyle CRM
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='500'>
    Reservation
  </Typography>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const { data: listBrand } = useGetListBrand()
  const [paramsBrand, setParamsBrand] = useState<any>(null)
  const [paramsOutlet, setParamsOutlet] = useState<any>(null)
  const { data: listOutlets } = useGetListOutlet({
    brandIds: !paramsBrand ? null : [paramsBrand]
  })
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })
  const [dataSelected, setDataSelected] = useState<any>()
  const [optionsBrand, setOptionsBrand] = useState<any>([])
  const [optionsOutlet, setOptionsOutlet] = useState<any>([])
  const [dataSelectedStatus, setDataSelectedStatus] = useState<any>()
  const [value, setValueTab] = useState<string>('1')
  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }
  const [openModaWhatsapp, setOpenModalWhatsapp] = useState<boolean>(false)
  const [isOpenModalScan, setIsOpenModalScan] = useState<boolean>(false)
  const toggleModalScan = useCallback(() => {
    setIsOpenModalScan(!isOpenModalScan)
  }, [isOpenModalScan])
  const authRedux = useAppSelector(state => state.auth)
  const containsBrand = authRedux?.userData?.brandIds?.length > 0 && authRedux?.userData?.brandIds?.[0]
  const containsOutlet = authRedux?.userData?.outletIds?.length > 0 && authRedux?.userData?.outletIds?.[0]
  const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'))

  useEffect(() => {
    if (!isEmpty(listBrand?.data) && authRedux?.userData?.brandIds?.length > 0) {
      if (authRedux?.userData?.brandIds?.[0] !== '') {
        const brandId = authRedux.userData.brandIds[0] // Mengambil hanya satu brandId dari array
        const brandData = listBrand?.data?.find((brand: any) => brand?.brandId === Number(brandId))
        if (brandData) {
          setBrandValue(brandData)
          setParamsBrand(brandId)
        }
        const filteredBrandData = listBrand?.data?.filter(
          (brandData: any) => authRedux?.userData?.brandIds?.includes(brandData?.brandId?.toString()) // Mengubah ke string sebelum pencocokan
        )
        setOptionsBrand(filteredBrandData)
      } else {
        setBrandValue(listBrand?.data?.[0])
        setParamsBrand(listBrand?.data?.[0]?.brandId)
        setOptionsBrand([listBrand?.data?.[0]])
      }
    } else {
      setBrandValue(listBrand?.data?.[0])
      setParamsBrand(listBrand?.data?.[0]?.brandId)
    }
  }, [authRedux.userData.brandIds, authRedux.userData?.outletIds, authRedux.userData.roles, listBrand?.data])

  useEffect(() => {
    if (!isEmpty(listOutlets?.data)) {
      if (authRedux?.userData?.outletIds?.length > 0 && brandValue && paramsBrand) {
        if (authRedux?.userData?.outletIds?.[0] !== '') {
          const outletId = authRedux?.userData?.outletIds[0] // Mengambil hanya satu outletId dari array
          const outletData = listOutlets?.data?.find((outlet: any) => outlet?.id === Number(outletId))
          if (outletData) {
            setOutletValue(outletData)
            setParamsOutlet(authRedux?.userData?.outletIds[0])
          } else {
            setOutletValue(listOutlets?.data?.[0])
            setParamsOutlet(listOutlets?.data?.[0]?.id)
          }
          const filteredOutletData = listOutlets?.data?.filter((outletData: any) =>
            authRedux?.userData?.outletIds?.includes(outletData?.id?.toString())
          )
          if (filteredOutletData?.length > 0) {
            setOptionsOutlet(filteredOutletData)
          } else {
            setOptionsOutlet(listOutlets?.data)
          }
        } else {
          setOutletValue(listOutlets?.data?.[0])
          setParamsOutlet(listOutlets?.data?.[0]?.id)
        }
      } else if (paramsBrand && brandValue) {
        setOutletValue(listOutlets?.data?.[0])
        setParamsOutlet(listOutlets?.data?.[0]?.id)
      }
    }
  }, [authRedux?.userData?.outletIds, brandValue, listOutlets?.data, paramsBrand])

  const toggleModalWhatsapp = useCallback(() => {
    setOpenModalWhatsapp(!openModaWhatsapp)
  }, [openModaWhatsapp])

  const toggleModalWhatsappDetails = useCallback(
    (data: any) => {
      setDataSelected(data)
      toggleModalWhatsapp()
    },
    [toggleModalWhatsapp]
  )

  const [openModalStatus, setOpenModalStatus] = useState<boolean>(false)

  const toggleModalStatus = useCallback(() => {
    setOpenModalStatus(!openModalStatus)
  }, [openModalStatus])

  const toggleModalStatusDetails = useCallback(
    (data: any) => {
      setDataSelectedStatus(data)
      toggleModalStatus()
    },
    [toggleModalStatus]
  )

  const {
    control,
    formState: { errors }
  } = useForm()

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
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

  const dataSync: any = useGetListSync({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    selectedDate,
    paramsBrand,
    paramsOutlet
  })
  const { isSuccess, isError: isErrorSync, refetch: refetchSync } = dataSync

  const dataTable: any = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    selectedDate,
    paramsBrand,
    paramsOutlet,
    dataTable: value,
    isSync: value === '1' ? isSuccess || isErrorSync : true
  })
  const { data: dataReservation, isError, isFetching, isLoading, refetch } = dataTable

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          p: '0.5rem',
          width: '100%',
          flexWrap: 'wrap',
          justifyContent: 'flex-end'
        }}
      >
        <Tooltip arrow title='Refresh Data'>
          <IconButton
            onClick={() => {
              refetch()
            }}
          >
            <Refresh />
          </IconButton>
        </Tooltip>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginLeft: 'auto' }}>
          <Button
            sx={{ color: 'rgba(102, 108, 255, 1)' }}
            size='medium'
            onClick={toggleModalScan}
            color='secondary'
            variant='outlined'
            endIcon={<QrCode2 />}
          >
            Scan QR
          </Button>
        </Box>
      </Box>
    )
  }, [refetch, toggleModalScan])

  const onClickReservationView = useCallback(
    (row: IListReservation) => {
      router.push(`/reservation/view/${row?.reservationId}/${row?.customerId}`)
    },
    [router]
  )

  const onClickRecomendationReservation = useCallback(
    (row: IListReservation) => {
      router.push(`/reservation/recomendation/${row?.reservationId}/${row?.customerId}`)
    },
    [router]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handlePrevDate = () => {
    const prevDate = moment(selectedDate).subtract(1, 'day').format('YYYY-MM-DD')
    setSelectedDate(prevDate)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleNextDate = () => {
    const nextDate = moment(selectedDate).add(1, 'day').format('YYYY-MM-DD')
    setSelectedDate(nextDate)
  }

  const onChangeBrands = useCallback((values: any) => {
    if (values !== null) {
      setBrandValue(values?.brandName)
      setParamsBrand(values?.brandId)
      setOutletValue(null)
      setParamsOutlet(null)
    } else {
      setBrandValue(null)
      setParamsBrand(null)
      setOutletValue(null)
      setParamsOutlet(null)
    }
  }, [])

  const onChangeOutlets = useCallback((values: any) => {
    if (values !== null) {
      setOutletValue(values?.outletName)
      setParamsOutlet(values?.id)
    } else {
      setOutletValue(null)
      setParamsOutlet(null)
    }
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const RenderTable: React.FC<RenderTableProps> = ({ data }) => {
    return (
      <>
        <MaterialReactTable
          columns={columns(
            onClickReservationView,
            onClickRecomendationReservation,
            toggleModalWhatsappDetails,
            toggleModalStatusDetails,
            ability?.can('MANAGE', router.pathname)
          )}
          // muiTablePaginationProps={{
          //   rowsPerPageOptions: [100],
          //   showFirstButton: false,
          //   showLastButton: false
          // }}
          data={dataReservation?.data ?? []} //data is undefined on first render
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            showGlobalFilter: true, //show the global filter by default
            columnVisibility: { sendWA: ability?.can('MANAGE', router.pathname) }
          }}
          manualPagination
          muiSearchTextFieldProps={{
            placeholder: 'Search by name and phone number',
            sx: {
              minWidth: '380px',
              '@media (max-width: 1024px)': {
                minWidth: '380px'
              },
              '@media (max-width: 820px)': {
                minWidth: '160px'
              },
              '@media (max-width: 768px)': {
                minWidth: '130px'
              }
            },
            variant: 'outlined'
          }}
          positionGlobalFilter='right'
          manualSorting
          manualFiltering
          enableStickyHeader
          enableStickyFooter
          muiTableBodyRowProps={() => ({
            sx: {
              backgroundColor: '#FFFFFF'
            }
          })}
          enableHiding={false}
          enableFilters={false}
          enableDensityToggle={false}
          enableFullScreenToggle={false}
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
          rowCount={dataReservation?.total ?? 0}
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
      </>
    )
  }

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Reservation List' />
          <Box sx={{ display: 'flex', gap: '2rem', p: '0.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', gap: '2rem', p: '0.5rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
              <Grid item xs={12} md={3}>
                <Autocomplete
                  disablePortal
                  options={!containsBrand ? listBrand?.data || [] : optionsBrand || []}
                  onChange={(_, values) => {
                    onChangeBrands(values)
                  }}
                  value={brandValue || []}
                  getOptionLabel={(options: any) => options.brandName || options}
                  sx={{ width: '237px' }}
                  disableClearable={true}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Brand'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Brand'
                      color='error'
                      error={get(errors, 'brandNames.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.brandNames && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.brandNames?.message}</>
                  </FormHelperText>
                )}
              </Grid>
              <Grid item xs={12} md={3}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  disableClearable={true}
                  options={!containsOutlet ? listOutlets?.data || [] : optionsOutlet || []}
                  onChange={(_, values) => onChangeOutlets(values)}
                  getOptionLabel={(options: any) => options.outletName || options}
                  value={outletValue}
                  sx={{ width: '237px' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Outlet'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Outlet'
                      color='error'
                      error={get(errors, 'outletNames.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors?.outletNames && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    <>{errors?.outletNames?.message}</>
                  </FormHelperText>
                )}
              </Grid>
            </Box>
            <Grid item xs={12} md={3}></Grid>
            <Grid item xs={12} md={3}>
              <Box display='flex' alignItems='center' border='1px solid #ccc' borderRadius='5px'>
                <IconButton onClick={handlePrevDate}>
                  <KeyboardArrowLeft />
                </IconButton>
                <TextField
                  size='small'
                  value={selectedDate}
                  onChange={e => {
                    setSelectedDate(e.target.value)
                  }}
                  type='date'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  sx={{
                    border: 'none', // Remove the border
                    '&:focus': {
                      border: 'none' // Remove border on focus
                    }
                  }}
                />
                <IconButton onClick={handleNextDate}>
                  <KeyboardArrowRight />
                </IconButton>
              </Box>
            </Grid>
          </Box>
          <TabContext value={value}>
            <TabList
              variant='scrollable'
              sx={{ ml: 5 }}
              onChange={handleChange}
              aria-label='forced scroll tabs example'
            >
              <Tab value='1' label='Reservation' />
              <Tab value='2' label='Waitlist' />
              <Tab value='3' label='Finished' />
              {/* <Tab value='4' label='Blocks' /> */}
            </TabList>
            <TabPanel value='1'>
              <Typography>
                <RenderTable data={dataReservation} />
              </Typography>
            </TabPanel>
            <TabPanel value='2'>
              <Typography>
                <RenderTable data={dataReservation} />
              </Typography>
            </TabPanel>
            <TabPanel value='3'>
              <Typography>
                <RenderTable data={dataReservation} />
              </Typography>
            </TabPanel>
            <TabPanel value='4'>
              <Typography>
                <RenderTable data={dataReservation} />
              </Typography>
            </TabPanel>
          </TabContext>
        </Card>
        <ModalWhatsapp openModal={openModaWhatsapp} toggle={toggleModalWhatsapp} data={dataSelected} />
        <ModalStatus openModal={openModalStatus} toggle={toggleModalStatus} data={dataSelectedStatus} />
        <ModalScan openModal={isOpenModalScan} toggle={toggleModalScan} setGlobalFilter={setGlobalFilter} />
      </>
    )
  }, [
    containsBrand,
    listBrand?.data,
    optionsBrand,
    brandValue,
    errors,
    containsOutlet,
    listOutlets?.data,
    optionsOutlet,
    outletValue,
    handlePrevDate,
    selectedDate,
    handleNextDate,
    value,
    RenderTable,
    dataReservation,
    openModaWhatsapp,
    toggleModalWhatsapp,
    dataSelected,
    openModalStatus,
    toggleModalStatus,
    dataSelectedStatus,
    isOpenModalScan,
    toggleModalScan,
    onChangeBrands,
    onChangeOutlets
  ])

  return RenderMain
}

export default MainPage
