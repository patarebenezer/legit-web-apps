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
  Tooltip,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Refresh } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { debounce } from 'lodash'
import MaterialReactTable from 'material-react-table'
import Link from 'next/link'
import columns from './column'
import { useExportFile, useGetListItem, useGetListTable, useGetWarehouseLocation } from 'src/hooks'
import dayjs from 'dayjs'

/* Type Imports */
import type { PaginationState } from '@tanstack/react-table'
import type { IListItem, IListLocationWarehouse, IFormValues, IApiResponse, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/missing-item'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Report
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Missing Item
  </Typography>
]

const MainPage: React.FC = () => {
  /* Refs */
  const submittedFormValues = useRef<IFormValues | null>(null)

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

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
      item: null
    }),
    []
  )

  /* States */
  const [tableData, setTableData] = useState<IApiResponse | null>(null)
  const [pagination, setPagination] = useState<PaginationState>(DEFAULT_PAGINATION)
  const [searchWarehouseQueryString, setSearchWarehouseQueryString] = useState('')
  const [searchItemQueryParams, setSearchItemQueryParams] = useState('')

  /* Hooks */
  const dispatch = useAppDispatch()
  const { control, reset, handleSubmit } = useForm<IFormValues>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  /* Queries */
  const dataWarehouseList = useGetWarehouseLocation({
    search: searchWarehouseQueryString,
    sites: selectedSite?.sitesCode
  })
  const { data: warehouseList } = dataWarehouseList

  const dataItemList = useGetListItem({ search: searchItemQueryParams, sites: selectedSite?.sitesCode })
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

  const handleItemSearch = debounce((value: string) => setSearchItemQueryParams(value), 1000)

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
      {
        pagination,
        formValues: submittedFormValues.current as IFormValues,
        sites: selectedSite?.sitesCode
      },
      {
        onSuccess: data => {
          const fileName = `WMS_MISSING_ITEM_${dayjs().format('YYYY-MM-DD')}.xls`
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
        <CardHeader title='Missing Item' />
        <CardContent>
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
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
                        placeholder='Enter Warehouse Name'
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
                        onChange={e => handleItemSearch(e.target.value)}
                        onBlur={() => setSearchItemQueryParams('')}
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
                        onChange={e => handleItemSearch(e.target.value)}
                        onBlur={() => setSearchItemQueryParams('')}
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
