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
import { useExportFile, useGetListItem, useGetListTable, useGetListWarehouse } from 'src/hooks'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'
import type { IListItem, IListWarehouse, IFormValues, IListStatus, IApiResponse, IListSite } from 'src/types'

const statusList: IListStatus[] = [
  {
    name: 'Draft',
    value: 'DRAFT'
  },
  {
    name: 'New',
    value: 'NEW'
  },
  {
    name: 'In Progress',
    value: 'IN_PROGRESS'
  },
  {
    name: 'Completed',
    value: 'COMPLETED'
  },
  {
    name: 'Closed',
    value: 'CLOSED'
  },
  {
    name: 'Ready To Cook',
    value: 'READY_TO_COOK'
  }
]

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-usage' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Report</Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Job Usage Report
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
      finishDate: [null, null],
      warehouse: null,
      item: null,
      jobOrderStatus: null,
      jobOrderCode: ''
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
    setValue,
    watch,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const [createdDate, finishDate] = watch(['createdDate', 'finishDate'])

  /* Queries */
  const dataWarehouseList = useGetListWarehouse({ search: searchWarehouseQueryString, sites: selectedSite?.sitesCode })
  const { data: warehouseList } = dataWarehouseList

  const dataItemList = useGetListItem({ ...searchItemQueryParams, sites: selectedSite?.sitesCode })
  const { data: itemList } = dataItemList

  /* Mutations */
  const dataTable = useGetListTable()
  const { isError, isLoading, mutate: generateTableList } = dataTable

  const { mutate: exportFile, isLoading: isExportingFile } = useExportFile()

  /* Functions */
  const handleChangePagination = useCallback(
    (onChangeFn: any) => {
      if (submittedFormValues.current) {
        setPagination(prev => {
          const newValue = onChangeFn(prev)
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
    [generateTableList, submittedFormValues, selectedSite]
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
          const fileName = `WMS_JOB_USAGE_${dayjs().format('YYYY-MM-DD')}.xls`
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
    setSearchItemQueryParams(prev => ({
      ...prev,
      sites: selectedSite?.sitesCode
    }))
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
        <CardHeader title='Job Usage Report' />
        <CardContent>
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
            <Grid item xs={12} md={6}>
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
                                {createdDate[0] || createdDate[1] ? (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('createdDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                ) : null}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.createdDate),
                          helperText: errors.createdDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'JO Date',
                          onMouseDown: e => e.preventDefault(),
                          onBeforeInput: e => e.preventDefault()
                        }
                      }}
                    />
                  )}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='warehouse'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={warehouseList?.data || []}
                    getOptionLabel={(option: IListWarehouse) => option.masterWarehouseName || ''}
                    isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Warehouse'
                        placeholder='Enter Warehouse Name'
                        onChange={e => handleWarehouseSearch(e.target.value)}
                        onBlur={() => setSearchWarehouseQueryString('')}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={6} md={4}>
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
            <Grid item xs={6} md={4}>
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
                  name='finishDate'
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
                                {finishDate[0] || finishDate[1] ? (
                                  <IconButton
                                    onClick={e => {
                                      e.stopPropagation()
                                      setValue('finishDate', [null, null])
                                    }}
                                  >
                                    <Close sx={{ color: '#9A9BA7' }} />
                                  </IconButton>
                                ) : null}
                                <Event sx={{ color: '#9A9BA7' }} />
                              </>
                            )
                          },
                          error: Boolean(errors.finishDate),
                          helperText: errors.finishDate ? 'This is required' : '',
                          fullWidth: true,
                          label: 'Finish Date',
                          onMouseDown: e => e.preventDefault(),
                          onBeforeInput: e => e.preventDefault()
                        }
                      }}
                    />
                  )}
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={6}>
              <Controller
                control={control}
                name='jobOrderCode'
                defaultValue=''
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    label='JO Number'
                    placeholder='Enter JO Number'
                    onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={6}>
              <Controller
                control={control}
                name='jobOrderStatus'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={statusList}
                    getOptionLabel={(option: IListStatus) => option.name || ''}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => <TextField {...params} label='JO Status' placeholder='Enter JO Status' />}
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
