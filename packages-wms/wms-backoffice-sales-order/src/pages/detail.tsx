/* React Imports */
import React, { FC, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Grid,
  Box,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  TextField,
  Autocomplete,
  Chip
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { useForm, Controller } from 'react-hook-form'
import MaterialReactTable from 'material-react-table'

/* Custom Package Imports */
import { useGetDetailSalesOrder } from 'src/hooks'
import columnDetail from './columnDetail'

/* Types Imports */
import { IListMasterWarehouse, IListCustomer, ISalesTransferDetail } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-request'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Sales Order
  </Typography>
]

interface IProps {
  salesOrderId: string
}

type IFormInput = {
  masterWarehouse: IListMasterWarehouse | null
  deliveryDate: string
  salesOrderNumber: string
  poNumber: string | null
  additionalInfo: string
  customer: IListCustomer | null
  salesOrderProductList: ISalesTransferDetail[]
}

const DetailSalesOrder: FC<IProps> = props => {
  const { salesOrderId } = props
  const router = useRouter()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  // Queries
  const dataDetailSalesOrder = useGetDetailSalesOrder({ salesOrderId })
  const {
    data: detailSalesOrdeData,
    isSuccess: isSuccessDetailSalesOrder,
    isLoading,
    isError,
    isFetching
  } = dataDetailSalesOrder

  // UseForm
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      masterWarehouse: null,
      deliveryDate: '',
      poNumber: '',
      additionalInfo: '',
      customer: null,
      salesOrderProductList: [
        { masterProductId: '', product: null, qtyUnit: '', unitOfMeasure: null, totalPrice: 0, unitPrice: '' }
      ]
    }
  })

  const {
    setValue,
    control,
    getValues,
    formState: { errors }
  } = useFormMethods

  // Side Effect
  useEffect(() => {
    if (isSuccessDetailSalesOrder) {
      const responseData = detailSalesOrdeData.data
      setValue('salesOrderNumber', responseData.salesOrderNumber)
      setValue('poNumber', responseData.purchaseOrderNumber)
      setValue('deliveryDate', responseData.deliveryDate ? dayjs(responseData.deliveryDate).format('YYYY-MM-DD') : '')
      setValue(
        'customer',
        responseData.customerId
          ? {
              customerId: responseData.customerId,
              address: '',
              name: responseData.customerName,
              code: responseData.customerCode
            }
          : null
      )
      setValue('additionalInfo', responseData.additionalInfo === '-' ? '' : responseData.additionalInfo)
    }
  }, [detailSalesOrdeData?.data, isSuccessDetailSalesOrder, setValue])

  // Render Functions
  const renderStatus = (status: string) => {
    const lowerCase = status.toLocaleLowerCase()
    switch (lowerCase) {
      case 'new':
        return <Chip size='small' label='New' color='info' />
      case 'draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'authorized':
        return <Chip size='small' label='Authorized' color='success' />
      default:
        return <Chip size='small' label={status} color='secondary' />
    }
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Sales Order' />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>SO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailSalesOrdeData?.data?.salesOrderNumber || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {isSuccessDetailSalesOrder && renderStatus(dataDetailSalesOrder.data.data.status)}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {isSuccessDetailSalesOrder && detailSalesOrdeData.data.masterWarehouseName}
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Sales Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {dataDetailSalesOrder.data?.data.salesDate
                      ? dayjs(dataDetailSalesOrder.data?.data.salesDate).format('DD MMM YYYY')
                      : '-'}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Grid container spacing={2} sx={{ mb: 7 }}>
              <Grid item xs={12} md={3}>
                <Controller
                  name='poNumber'
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      disabled
                      label='Customer PO Number'
                      id='outlined-search'
                      className='form-control'
                      fullWidth
                      error={Boolean(get(errors, 'poNumber', null))}
                      helperText={get(errors, 'poNumber', null) ? 'This field is required' : ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  control={control}
                  name='customer'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      options={[]}
                      getOptionLabel={(option: IListCustomer) => option.code || ''}
                      isOptionEqualToValue={(option, value) => option.customerId === value.customerId}
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      sx={{ width: '100%' }}
                      renderOption={(props, option) => {
                        return (
                          <li {...props} key={option.customerId}>
                            {option.code}
                          </li>
                        )
                      }}
                      disabled
                      renderInput={params => (
                        <TextField {...params} className='form-control' label='Customer Code' disabled />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  control={control}
                  name='customer'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      options={[]}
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
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Customer Name'
                          disabled
                          error={Boolean(get(errors, 'customer', null))}
                          helperText={get(errors, 'customer', null) ? 'This field is required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  name='deliveryDate'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        label='Delivery Date'
                        value={value ?? ''}
                        onChange={onChange}
                        inputFormat='DD MMM YYYY'
                        disableMaskedInput
                        disablePast
                        disabled
                        renderInput={params => (
                          <TextField
                            {...params}
                            disabled
                            error={Boolean(get(errors, 'deliveryDate', null))}
                            helperText={get(errors, 'deliveryDate', null) ? 'This Field is required.' : ''}
                            fullWidth
                            onKeyPress={event => {
                              if (!/[]/.test(event.key)) {
                                event.preventDefault()
                              }
                            }}
                          />
                        )}
                      />
                    </LocalizationProvider>
                  )}
                />
              </Grid>
              <Grid item md={12}>
                <Controller
                  name='additionalInfo'
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <>
                      <TextField
                        id='outlined-basic'
                        label='Additional Info'
                        variant='outlined'
                        fullWidth
                        disabled
                        value={value ?? ''}
                        inputProps={{ maxLength: 120 }}
                        onChange={onChange}
                        error={Boolean(get(errors, 'additionalInfo', null))}
                        helperText={get(errors, 'additionalInfo', null) ? 'Additional Info is required.' : ''}
                      />
                      <Typography align='right' marginTop={1}>
                        {getValues('additionalInfo') ? getValues('additionalInfo').length : 0} / 120
                      </Typography>
                    </>
                  )}
                />
              </Grid>
            </Grid>
            <Grid item md={12} mb={5}>
              <Typography mb={3} variant='h6'>
                Details
              </Typography>
              <MaterialReactTable
                columns={columnDetail()}
                data={detailSalesOrdeData?.data?.salesOrderProductList ?? []}
                rowNumberMode='static'
                manualFiltering
                enablePagination={false}
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                enableBottomToolbar={false}
                manualSorting
                enableStickyHeader
                enableStickyFooter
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
                rowCount={detailSalesOrdeData?.data?.salesOrderProductList.length ?? 0}
                state={{
                  isLoading,
                  showAlertBanner: isError,
                  showProgressBars: isFetching
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Back
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailSalesOrder
