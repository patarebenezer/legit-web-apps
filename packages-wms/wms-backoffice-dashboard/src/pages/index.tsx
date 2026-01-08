/* React Imports */
import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react'

/* MUI Imports */
import {
  Grid,
  Breadcrumbs,
  Typography,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Autocomplete,
  CardActions,
  Stack,
  Tooltip,
  IconButton
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import { useForm, Controller } from 'react-hook-form'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'

/* NEXT Imprts */
import Link from 'next/link'

/* Custom Package Imports */
import * as Utils from '@backoffice/utils'
import columns from './column'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import {
  useGetWarehouseLocation,
  useGetProductList,
  useGetDetailInventories,
  useGetListStockLocation,
  useExportFile,
  useGetListBrand
} from 'src/hooks'

/* Types Import */
import type { PaginationState } from '@tanstack/react-table'
import type {
  IFormValues,
  IListProduct,
  IListLocationWarehouse,
  IListStockLocation,
  IListBrand,
  IListSite,
  IApiResponse
} from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/dashboard' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      WMS
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Dashboard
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

  const FORM_DEFAULT_VALUES = useMemo(
    () => ({
      warehouse: null,
      location: null,
      item: null,
      brand: null
    }),
    []
  )

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [tableData, setTableData] = useState<IApiResponse | null>(null)
  const [pagination, setPagination] = useState<PaginationState>(DEFAULT_PAGINATION)
  const [searchItemQueryParams, setSearchItemQueryParams] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode
  })
  const [searchBrandQueryParams, setSearchBrandQueryParams] = useState({ brandCode: '', brandName: '' })
  const [searchWarehouseQueryString, setSearchWarehouseQueryString] = useState('')
  const [searchStockLocation, setSearchStockLocation] = useState<string>('')

  /* Queries */
  const dataStockLocation = useGetListStockLocation({ search: searchStockLocation })
  const dataMasterWarehouseList = useGetWarehouseLocation({
    search: searchWarehouseQueryString,
    sites: selectedSite?.sitesCode
  })
  const dataProductList = useGetProductList(searchItemQueryParams)
  const dataBrandList = useGetListBrand(searchBrandQueryParams)

  const { data: dataResBrandList } = dataBrandList
  const { data: dataResMasterWarehouseList } = dataMasterWarehouseList
  const { data: dataResProductList } = dataProductList
  const { data: dataResStockLocation } = dataStockLocation

  /* Mutations */
  const { mutate: exportFile, isLoading: isExportingFile } = useExportFile()

  const dataTable = useGetDetailInventories()
  const { isError, isLoading, mutateAsync: generateTableList } = dataTable

  /* Stores */
  const { control, reset, handleSubmit } = useForm<IFormValues>({
    defaultValues: FORM_DEFAULT_VALUES
  })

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

  const handleWarehouseSearch = debounce((value: string) => setSearchWarehouseQueryString(value), 1000)
  const handleStockLocationSearch = debounce((value: string) => setSearchStockLocation(value), 1000)

  const handleItemSearch = debounce((value: string, type: 'code' | 'name') => {
    setSearchItemQueryParams(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const handleBrancSearch = debounce((value: string, type: 'code' | 'name') => {
    setSearchBrandQueryParams({
      brandCode: type === 'code' ? value : '',
      brandName: type === 'name' ? value : ''
    })
  }, 1000)

  const handleGenerateTableList = (data: IFormValues) => {
    submittedFormValues.current = data
    setPagination(DEFAULT_PAGINATION)
    generateTableList(
      {
        pagination: DEFAULT_PAGINATION,
        formValues: data,
        sites: selectedSite?.sitesCode
      },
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
          const fileName = `DASHBOARD_DATA_${dayjs().format('YYYY-MM-DD')}.xls`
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
        <CardHeader title='Dashboard' />
        <CardContent>
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='warehouse'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResMasterWarehouseList?.data || []}
                    getOptionLabel={(option: IListLocationWarehouse) => option.masterWarehouseName || ''}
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
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='location'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResStockLocation?.data.data || []}
                    getOptionLabel={(option: IListStockLocation) => option.warehouseTypeName || ''}
                    isOptionEqualToValue={(option, value) => option.warehouseTypeId === value.warehouseTypeId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Stock Location'
                        placeholder='Enter Stock Location'
                        onChange={e => handleStockLocationSearch(e.target.value)}
                        onBlur={() => setSearchStockLocation('')}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='item'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResProductList?.data || []}
                    getOptionLabel={(option: IListProduct) => option.productCode || ''}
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
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='item'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResProductList?.data || []}
                    getOptionLabel={(option: IListProduct) => option.productName || ''}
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
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='brand'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResBrandList?.data || []}
                    getOptionLabel={(option: IListBrand) => option.brandCode || ''}
                    isOptionEqualToValue={(option, value) => option.brandId === value.brandId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Brand Code'
                        placeholder='Enter Brand Code'
                        onChange={e => handleBrancSearch(e.target.value, 'code')}
                        onBlur={() => setSearchBrandQueryParams({ brandCode: '', brandName: '' })}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='brand'
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={dataResBrandList?.data || []}
                    getOptionLabel={(option: IListBrand) => option.brandName || ''}
                    isOptionEqualToValue={(option, value) => option.brandId === value.brandId}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Brand Name'
                        placeholder='Enter Brand Name'
                        onChange={e => handleBrancSearch(e.target.value, 'name')}
                        onBlur={() => setSearchBrandQueryParams({ brandCode: '', brandName: '' })}
                      />
                    )}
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
