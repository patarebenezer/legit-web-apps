/* React Imports */
import React, { useRef, useCallback, useState, useMemo, useEffect } from 'react'

/* MUI Imports */
import {
  Stack,
  Breadcrumbs,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Autocomplete,
  TextField,
  Typography,
  IconButton,
  Tooltip
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Event, Close, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import dayjs from 'dayjs'
import columns from './column'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import { useForm, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { WrappedSingleInputDateRangeField } from 'src/components'
import { useExportFile, useGetListItem, useGetListTable, useGetWarehouseLocation, useGetListCustomer } from 'src/hooks'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'
import type { IListItem, IListLocationWarehouse, IFormValues, IListCustomer, IApiResponse, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-report'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Report
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Sales Order Report
  </Typography>
]

const MainPage: React.FC = () => {
  /* Refs */
  const submittedFormValues = useRef<IFormValues | null>(null)

  /* Variables */
  const DEFAULT_PAGINATION = useMemo(
    () => ({
      pageIndex: 0,
      pageSize: 10
    }),
    []
  )

  const FORM_DEFAULT_VALUES: IFormValues = useMemo(
    () => ({
      createdDate: [null, null],
      etaDate: [null, null],
      warehouse: null,
      item: null,
      soStatus: null,
      customer: null,
      soNumber: '',
      shippingDate: [null, null]
    }),
    []
  )

  /* States */
  const [tableData, setTableData] = useState<IApiResponse | null>(null)
  const [pagination, setPagination] = useState<PaginationState>(DEFAULT_PAGINATION)
  const [searchWarehouseQueryString, setSearchWarehouseQueryString] = useState('')
  const [searchItemQueryParams, setSearchItemQueryParams] = useState({
    code: '',
    name: ''
  })
  const [customerListQuery, setCustomerListQuery] = useState({ code: '', name: '' })

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  /* Vars */
  const SO_STATUS = [
    {
      label: 'DRAFT'
    },
    {
      label: 'NEW'
    },
    {
      label: 'CLOSED'
    },
    {
      label: 'READY_TO_PACK'
    },
    {
      label: 'SHIPPED'
    },
    {
      label: 'IN_PROGRESS'
    },
    {
      label: 'COMPLETED'
    }
  ]

  /* Queries */
  const dataWarehouseList = useGetWarehouseLocation({
    search: searchWarehouseQueryString,
    sites: selectedSite?.sitesCode
  })
  const { data: warehouseList } = dataWarehouseList

  const dataItemList = useGetListItem({ ...searchItemQueryParams, sites: selectedSite?.sitesCode })
  const { data: itemList } = dataItemList

  const dataCustomerList = useGetListCustomer(customerListQuery)
  const { data: customerListData } = dataCustomerList

  /* Mutations */
  const dataTable = useGetListTable()
  const { isError, isLoading, mutate: generateTableList } = dataTable

  const { mutate: exportFile, isLoading: isExportingFile } = useExportFile()

  /* Functions */
  const handleChangePagination = useCallback(
    (value: any) => {
      if (submittedFormValues.current) {
        setPagination(prev => {
          const newValue = value(prev)
          generateTableList(
            {
              pagination: newValue,
              formValues: submittedFormValues.current as IFormValues,
              sites: selectedSite?.sitesCode
            },
            {
              onSuccess: data => setTableData(data),
              onError: () => setTableData(null)
            }
          )
          return newValue
        })
      }
    },
    [generateTableList, selectedSite]
  )

  const handleCustomerSearch = debounce((value: string, type: string) => {
    setCustomerListQuery({
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    })
  }, 1000)

  const handleWarehouseSearch = debounce((value: string) => setSearchWarehouseQueryString(value), 1000)

  const handleItemSearch = debounce((value: string, type: 'code' | 'name') => {
    setSearchItemQueryParams(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const handleGenerateTableList = (data: IFormValues) => {
    submittedFormValues.current = data
    setPagination(DEFAULT_PAGINATION)
    generateTableList(
      { pagination: DEFAULT_PAGINATION, formValues: data, sites: selectedSite?.sitesCode },
      {
        onSuccess: data => setTableData(data),
        onError: () => setTableData(null)
      }
    )
  }

  const handleExportTableList = () => {
    exportFile(
      { pagination, formValues: submittedFormValues.current as IFormValues, sites: selectedSite?.sitesCode },
      {
        onSuccess: data => {
          const fileName = `WMS_SALES_ORDER_REPORT_${dayjs().format('YYYY-MM-DD')}.xls`
          const url = window.URL.createObjectURL(new Blob([data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          link.remove()
        },
        onError: err =>
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: err.message
            })
          )
      }
    )
  }

  /* Effects */
  useEffect(() => {
    submittedFormValues.current = null
    setTableData(null)
    reset(FORM_DEFAULT_VALUES)
  }, [reset, selectedSite, FORM_DEFAULT_VALUES])

  /** Render Functions */
  const renderToolbar = () => {
    return (
      <Stack spacing={2} direction='row'>
        <Tooltip arrow title='Refresh Data'>
          <IconButton
            onClick={handleSubmit(handleGenerateTableList)}
            disabled={tableData?.data.length === 0 || !tableData}
          >
            <Refresh />
          </IconButton>
        </Tooltip>
      </Stack>
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Sales Order Report' />
        <CardContent>
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
            <Grid item xs={12} md={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                  control={control}
                  name='createdDate'
                  defaultValue={[null, null]}
                  render={({ field }) => (
                    <DateRangePicker
                      {...field}
                      format='DD MMM YYYY'
                      slots={{ field: WrappedSingleInputDateRangeField }}
                      slotProps={{
                        textField: {
                          InputProps: {
                            endAdornment: (
                              <>
                                {watch('createdDate')[0] && watch('createdDate')[1] && (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('createdDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                )}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.createdDate),
                          helperText: errors.createdDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'Created Date',
                          onMouseDown: e => e.preventDefault(),
                          onBeforeInput: e => e.preventDefault()
                        }
                      }}
                    />
                  )}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='warehouse'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={warehouseList?.data || []}
                    getOptionLabel={(option: IListLocationWarehouse) => option.masterWarehouseName || ''}
                    isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Warehouse'
                        placeholder='Enter Warehouse Origin Name'
                        onChange={e => handleWarehouseSearch(e.target.value)}
                        onBlur={() => setSearchWarehouseQueryString('')}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='customer'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={customerListData?.data || []}
                    getOptionLabel={(option: IListCustomer) => option.name || ''}
                    isOptionEqualToValue={(option, value) => option.customerId === value.customerId}
                    onChange={(_, value) => {
                      onChange(value)
                    }}
                    sx={{ width: '100%' }}
                    renderOption={(props, option) => {
                      return (
                        <li {...props} key={option.customerId}>
                          {option.name}
                        </li>
                      )
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Customer Name'
                        onChange={e => handleCustomerSearch(e.target.value, 'name')}
                        onBlur={() => handleCustomerSearch('', 'name')}
                      />
                    )}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='item'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={itemList?.data || []}
                    getOptionLabel={(option: IListItem) => option.productCode || ''}
                    isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Item Code'
                        placeholder='Enter Item Code'
                        onChange={e => handleItemSearch(e.target.value, 'code')}
                        onBlur={() => setSearchItemQueryParams(prev => ({ ...prev, code: '', name: '' }))}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='item'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={itemList?.data || []}
                    getOptionLabel={(option: IListItem) => option.productName || ''}
                    isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Item Name'
                        placeholder='Enter Item Name'
                        onChange={e => handleItemSearch(e.target.value, 'name')}
                        onBlur={() => setSearchItemQueryParams(prev => ({ ...prev, code: '', name: '' }))}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                  control={control}
                  name='etaDate'
                  defaultValue={[null, null]}
                  render={({ field }) => (
                    <DateRangePicker
                      {...field}
                      format='DD MMM YYYY'
                      slots={{ field: WrappedSingleInputDateRangeField }}
                      slotProps={{
                        textField: {
                          InputProps: {
                            endAdornment: (
                              <>
                                {watch('etaDate')[0] && watch('etaDate')[1] && (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('etaDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                )}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.etaDate),
                          helperText: errors.etaDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'ETA Date',
                          onMouseDown: e => e.preventDefault(),
                          onBeforeInput: e => e.preventDefault()
                        }
                      }}
                    />
                  )}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name={'soNumber'}
                defaultValue=''
                render={({ field: { onChange, ...rest } }) => (
                  <TextField {...rest} label='SO Number' fullWidth onChange={onChange} />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='soStatus'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={SO_STATUS || []}
                    getOptionLabel={(option: any) => option.label || ''}
                    isOptionEqualToValue={(option, value) => option.label === value.label}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => <TextField {...params} label='SO Status' placeholder='Enter SO Status' />}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                  control={control}
                  name='shippingDate'
                  defaultValue={[null, null]}
                  render={({ field }) => (
                    <DateRangePicker
                      {...field}
                      format='DD MMM YYYY'
                      slots={{ field: WrappedSingleInputDateRangeField }}
                      slotProps={{
                        textField: {
                          InputProps: {
                            endAdornment: (
                              <>
                                {watch('shippingDate')[0] && watch('shippingDate')[1] && (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('shippingDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                )}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.shippingDate),
                          helperText: errors.shippingDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'Shipping Date',
                          onMouseDown: e => e.preventDefault(),
                          onBeforeInput: e => e.preventDefault()
                        }
                      }}
                    />
                  )}
                />
              </LocalizationProvider>
            </Grid>
          </Grid>
          <LoadingButton
            variant='contained'
            loading={isLoading}
            onClick={handleSubmit(handleGenerateTableList)}
            sx={{ marginBottom: 5 }}
          >
            Generate
          </LoadingButton>
          <MaterialReactTable
            columns={columns(pagination.pageIndex, pagination.pageSize)}
            data={tableData?.data ?? []}
            rowNumberMode='static'
            initialState={{ density: 'compact' }}
            enablePinning
            enableColumnActions={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            renderTopToolbarCustomActions={renderToolbar}
            enableFilters={false}
            enableSorting={false}
            enableStickyHeader
            enableStickyFooter
            manualPagination
            manualSorting
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF',
                cursor: 'pointer'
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
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={tableData?.total ?? 0}
            state={{
              isLoading: isLoading && !tableData,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isLoading
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            variant='outlined'
            loading={isExportingFile}
            disabled={tableData?.data.length === 0 || !tableData}
            onClick={handleExportTableList}
          >
            Export
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default MainPage
