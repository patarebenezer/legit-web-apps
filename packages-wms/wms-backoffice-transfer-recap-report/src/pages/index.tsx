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
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import { useForm, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { WrappedSingleInputDateRangeField } from 'src/components'
import { useExportFile, useGetListItem, useGetListTable, useGetWarehouseLocation } from 'src/hooks'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'
import type { IListItem, IListLocationWarehouse, IFormValues, IApiResponse, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/transfer-recap-report'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Report
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Transfer Recap Report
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
      deliveryDate: [null, null],
      warehouseDestination: null,
      warehouseOrigin: null,
      item: null,
      toStatus: null,
      trStatus: null,
      trNumber: '',
      toNumber: ''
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
  const TR_STATUS = [
    {
      label: 'Draft',
      value: 'DRAFT'
    },
    {
      label: 'New',
      value: 'NEW'
    },
    {
      label: 'Withdraw',
      value: 'WITHDRAW'
    },
    {
      label: 'Reject',
      value: 'REJECT'
    },
    {
      label: 'Authorized',
      value: 'AUTHORIZED'
    },
    {
      label: 'In Progress',
      value: 'IN_PROGRESS'
    },
    {
      label: 'Partially Complete',
      value: 'PARTIALLY_COMPLETE'
    },
    {
      label: 'Completed',
      value: 'COMPLETED'
    },
    {
      label: 'Ready To Pack',
      value: 'READY_TO_PACK'
    },
    {
      label: 'Closed',
      value: 'CLOSED'
    }
  ]

  const TO_STATUS = [
    {
      label: 'Ready To Pack',
      value: 'READY_TO_PACK'
    },
    {
      label: 'Shipped',
      value: 'SHIPPED'
    }
  ]

  /* Queries */
  const dataWarehouseList = useGetWarehouseLocation(searchWarehouseQueryString)
  const { data: warehouseList } = dataWarehouseList

  const dataItemList = useGetListItem({ ...searchItemQueryParams, sites: selectedSite?.sitesCode })
  const { data: itemList } = dataItemList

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
            { pagination: newValue, formValues: submittedFormValues.current as IFormValues },
            {
              onSuccess: data => setTableData(data),
              onError: () => setTableData(null)
            }
          )
          return newValue
        })
      }
    },
    [generateTableList]
  )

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
      { pagination: DEFAULT_PAGINATION, formValues: data },
      {
        onSuccess: data => setTableData(data),
        onError: () => setTableData(null)
      }
    )
  }

  const handleExportTableList = () => {
    exportFile(
      { pagination, formValues: submittedFormValues.current as IFormValues },
      {
        onSuccess: data => {
          const fileName = `WMS_TRANSFER_RECAP_REPORT_${dayjs().format('YYYY-MM-DD')}.xls`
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
        <CardHeader title='Transfer Recap Report' />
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
                name='warehouseOrigin'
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
                        label='Origin'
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
                name='warehouseDestination'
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
                        label='Destination'
                        placeholder='Enter Warehouse Destination Name'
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
                  name='deliveryDate'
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
                                {watch('deliveryDate')[0] && watch('deliveryDate')[1] && (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('deliveryDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                )}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.deliveryDate),
                          helperText: errors.deliveryDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'Delivery Date',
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
                name={'trNumber'}
                defaultValue=''
                render={({ field: { onChange, ...rest } }) => (
                  <TextField {...rest} label='TR Number' fullWidth onChange={onChange} />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name={'toNumber'}
                defaultValue=''
                render={({ field: { onChange, ...rest } }) => (
                  <TextField {...rest} label='TO Number' fullWidth onChange={onChange} />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='trStatus'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={TR_STATUS || []}
                    getOptionLabel={(option: any) => option.label || ''}
                    isOptionEqualToValue={(option, value) => option.label === value.label}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => <TextField {...params} label='TR Status' placeholder='Enter TR Status' />}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='toStatus'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={TO_STATUS || []}
                    getOptionLabel={(option: any) => option.label || ''}
                    isOptionEqualToValue={(option, value) => option.label === value.label}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => <TextField {...params} label='TO Status' placeholder='Enter TO Status' />}
                  />
                )}
              />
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
            disabled={!tableData || tableData?.data.length === 0}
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
