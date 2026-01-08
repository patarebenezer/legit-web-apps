/* React Imoprts */
import React, { useEffect, useState } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  Chip,
  TextField,
  Autocomplete,
  Stack,
  Breadcrumbs
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Pary Imports */
import Link from 'next/link'
import MaterialReactTable from 'material-react-table'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm, Controller } from 'react-hook-form'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

/* Custom Imports */
import columnsDetail from './columnsDetail'
import { useGetDetailInhouseTransferReq } from 'src/hooks'

/* Type Imports */
import type { IFormDetail } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/in-house-transfer-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Link passHref href='/wms/in-house-transfer-request'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      In House Transfer Request
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail In House Transfer Request
  </Typography>
]

type IProps = {
  inHouseTransferReqId: string
}

const DetailInhouseTransferReq: React.FC<IProps> = props => {
  /* Params */
  const { inHouseTransferReqId } = props

  /* States */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Queries */
  const dataDetailInhouseTransferReq = useGetDetailInhouseTransferReq({ inHouseTransferReqId })
  const {
    data: detailIhTransferReq,
    isSuccess: isSuccessGetDetailInhouseReq,
    isLoading,
    isFetching,
    isError
  } = dataDetailInhouseTransferReq

  /* Stores */
  const { watch, setValue, control } = useForm<IFormDetail>({
    defaultValues: {
      additionalInfo: '',
      transferDate: '',
      products: [
        {
          masterProductCode: '',
          masterProductName: '',
          masterProductId: 0,
          transferInhouseRequestProductId: '',
          transferQty: 0,
          unifOfMeasure: ''
        }
      ]
    }
  })

  /* Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isSuccessGetDetailInhouseReq) {
      const res = detailIhTransferReq?.data?.data
      setValue('transferInhouseCode', res.transferInhouseCode)
      setValue('transferDate', res.transferDate || '')
      setValue('status', res.status)
      setValue('additionalInfo', res.additionalInfo || '')
      setValue('masterWarehouse', {
        masterWarehouseCode: res.masterWarehouseCode,
        masterWarehouseId: res.masterWarehouseId,
        masterWarehouseName: res.masterWarehouseName
      })
      setValue('products', res.products)
      setValue('warehouseLocationFrom', {
        warehouseLocationFromId: res.warehouseLocationFromId,
        warehouseLocationFromName: res.warehouseLocationFromName
      })
      setValue('warehouseLocationTo', {
        warehouseLocationToId: res.warehouseLocationToId,
        warehouseLocationToName: res.warehouseLocationToName
      })
    }
  }, [detailIhTransferReq, isSuccessGetDetailInhouseReq, setValue])

  if (!isSuccessGetDetailInhouseReq) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail In House Transfer Request' />
        <CardContent>
          <Box>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item md={2}>
                <Typography mb={3}>IH Number </Typography>
                <Typography mb={3}>Warehouse </Typography>
              </Grid>
              <Grid item md={3}>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {watch('transferInhouseCode') || '-'}
                  </Typography>
                </Grid>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {watch('masterWarehouse.masterWarehouseName') || '-'}
                  </Typography>
                </Grid>
              </Grid>
              <Grid item md={2}>
                <Typography mb={3}>Status</Typography>
              </Grid>
              <Grid item md={3}>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    <Chip label={watch('status') || '-'} color='primary' />
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid container spacing={5}>
              <Grid item md={6}>
                <Controller
                  control={control}
                  name='warehouseLocationFrom'
                  rules={{ required: 'Origin This is required' }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      id='lorem'
                      value={fieldValue}
                      options={[]}
                      getOptionLabel={(options: any) => options.warehouseLocationFromName || ''}
                      onChange={(_, value) => onChange(value)}
                      fullWidth
                      disabled
                      renderInput={params => (
                        <TextField {...params} className='form-control' placeholder='Origin' label='Origin' disabled />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item md={6}>
                <Controller
                  control={control}
                  name='warehouseLocationTo'
                  rules={{ required: 'Destination This is required' }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      id='lorem'
                      value={fieldValue}
                      options={[]}
                      getOptionLabel={(options: any) => options.warehouseLocationToName || ''}
                      isOptionEqualToValue={() => true}
                      onChange={(_, value) => onChange(value)}
                      fullWidth
                      disabled
                      renderInput={params => (
                        <TextField {...params} className='form-control' placeholder='Destination' label='Destination' />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item md={6}>
                <Controller
                  name='transferDate'
                  control={control}
                  defaultValue=''
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        views={['day']}
                        label='Transfer Date'
                        value={value ?? ''}
                        onChange={onChange}
                        inputFormat='DD MMMM YYYY'
                        disableMaskedInput
                        disabled
                        renderInput={params => <TextField {...params} error={false} fullWidth disabled />}
                      />
                    </LocalizationProvider>
                  )}
                />
              </Grid>
              <Grid item md={6} />
              <Grid item md={12}>
                <Controller
                  name='additionalInfo'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <>
                      <TextField
                        id='outlined-basic'
                        label='Additional Info'
                        variant='outlined'
                        fullWidth
                        value={value ?? ''}
                        InputLabelProps={{ shrink: true }}
                        inputProps={{ maxLength: 120 }}
                        onChange={onChange}
                        disabled
                      />
                      <Typography align='right' marginTop={1}>
                        {watch('additionalInfo').length} / 120
                      </Typography>
                    </>
                  )}
                />
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Typography variant='h6' mb={3}>
                Details
              </Typography>
              <Grid item>
                <MaterialReactTable
                  columns={columnsDetail()}
                  data={detailIhTransferReq?.data?.data.products ?? []}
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
                  state={{
                    isLoading,
                    showAlertBanner: isError,
                    showProgressBars: isFetching
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Grid>
            </Grid>
            <Box display='flex' justifyContent='flex-end' columnGap={4} mt={5}>
              <LoadingButton
                variant='outlined'
                loading={isNavigateBack}
                onClick={() => {
                  setIsNavigateBack(true)
                  router.back()
                }}
              >
                Back
              </LoadingButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailInhouseTransferReq
