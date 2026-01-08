/* React Imports */
import React, { useCallback, useEffect, useRef, useState } from 'react'

/* MUI Imports */
import {
  Autocomplete,
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Divider,
  InputAdornment,
  Paper,
  Stack,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Breadcrumbs
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import numbro from 'numbro'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { extractData } from 'src/helpers'
import { renderStatus } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useReactToPrint } from 'react-to-print'
import { ComponentToPrint } from 'src/components'
import { Controller, useForm } from 'react-hook-form'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { useGetDetailJobOrder, useGetJobOrderPrintData, useGetListRecipe, useGetRecipeDetail } from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IListRecipe, IListUOM, IListWarehouse, IUpdateJobOrderFormInput } from 'src/types'

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', ...(configs ? configs : {}) })

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-order' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-order' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Order</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Job Order
  </Typography>
]

type IProps = {
  jobOrderId: string
}

const DetailJobOrder: React.FC<IProps> = props => {
  const { jobOrderId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Refs */
  const componentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)

  /* States */
  const [isFetchingPrintData, setIsFetchingPrintData] = useState(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [recipeSearchQueryString, setRecipeSearchQueryString] = useState('')
  const [recipeId, setRecipeId] = useState('')
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  /* RHK */
  const {
    control,
    watch,
    setValue,
    formState: { errors }
  } = useForm<IUpdateJobOrderFormInput>({
    defaultValues: {
      jobOrderId,
      jobOrderCode: null,
      item: null,
      uom: null,
      dedicatedLocation: null,
      jobOrderDate: '',
      qtyUomBase: '',
      qtyUomConversion: '',
      additionalInfo: '',
      recipeDetailFormValue: [],
      packagingDetail: []
    },
    mode: 'all',
    reValidateMode: 'onChange'
  })

  const [
    jobOrderCode,
    jobOrderDate,
    item,
    uom,
    dedicatedLocation,
    qtyUomBase,
    qtyUomConversion,
    recipeDetailFormValue,
    packagingDetail,
    additionalInfo
  ] = watch([
    'jobOrderCode',
    'jobOrderDate',
    'item',
    'uom',
    'dedicatedLocation',
    'qtyUomBase',
    'qtyUomConversion',
    'recipeDetailFormValue',
    'packagingDetail',
    'additionalInfo'
  ])

  /* Queries */
  const dataDetailJobOrder = useGetDetailJobOrder({ jobOrderId })
  const { data: detailJobOrder, isSuccess: isDetailJobOrderFetchingSuccess } = dataDetailJobOrder

  const dataRecipeList = useGetListRecipe({ search: recipeSearchQueryString })
  const { data: recipeList, isSuccess: isRecipeListFetchingSuccess } = dataRecipeList

  const dataRecipeDetail = useGetRecipeDetail({ recipeId: item?.recipeId || recipeId })
  const { data: recipeDetail, isSuccess: isRecipeDetailFetchingSuccess } = dataRecipeDetail

  const { data: jobOrderPrintData, mutateAsync: getPrintData } = useGetJobOrderPrintData()

  /* Side Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isInitialLoad && isDetailJobOrderFetchingSuccess) {
      setRecipeSearchQueryString(detailJobOrder.data.productName)
    }
  }, [isInitialLoad, isDetailJobOrderFetchingSuccess, detailJobOrder])

  useEffect(() => {
    if (isInitialLoad && isDetailJobOrderFetchingSuccess && isRecipeListFetchingSuccess) {
      const targetItem = recipeList.data.find(item => item.recipeId === detailJobOrder.data.recipeId)
      const targetPackaging = targetItem?.recipePackaging.find(
        packaging => packaging.recipePackagingId === detailJobOrder.data.recipePackagingId
      )
      const targetDedicatedLocation = targetPackaging?.warehouseTypes.find(
        warehouse => warehouse.warehouseTypeId === detailJobOrder.data.dedicatedWarehouseTypeId
      )
      setValue('item', targetItem as IListRecipe)
      setValue('uom', targetPackaging as IListUOM)
      setValue('dedicatedLocation', targetDedicatedLocation as IListWarehouse)
      setValue('jobOrderId', detailJobOrder?.data.jobOrderId)
      setValue('qtyUomConversion', detailJobOrder?.data.expectedQty)
      setValue(
        'qtyUomBase',
        numbro(detailJobOrder?.data.expectedQty || 0)
          .multiply(detailJobOrder?.data.conversionValue || 0)
          .value()
      )
      setValue('additionalInfo', detailJobOrder?.data.additionalInfo)
      setValue(
        'jobOrderDate',
        detailJobOrder?.data.jobOrderDate ? dayjs(detailJobOrder?.data.jobOrderDate).format('YYYY-MM-DD') : ''
      )
      targetItem && setIsInitialLoad(false)
    }
  }, [
    setValue,
    isInitialLoad,
    isDetailJobOrderFetchingSuccess,
    isRecipeListFetchingSuccess,
    detailJobOrder,
    recipeList
  ])

  useEffect(() => {
    if (isDetailJobOrderFetchingSuccess) {
      const response = detailJobOrder.data
      setValue('jobOrderCode', response.jobOrderCode)
      setRecipeId(response.recipeId)
    }
  }, [setValue, isDetailJobOrderFetchingSuccess, detailJobOrder])

  useEffect(() => {
    if (isRecipeDetailFetchingSuccess) {
      const formattedData = extractData({
        data: recipeDetail.data.recipeDetail,
        yield: item?.yield,
        expectedQtyBaseUom: qtyUomBase
      })

      setValue('recipeDetailFormValue', formattedData)
    }
  }, [setValue, isRecipeDetailFetchingSuccess, recipeDetail, item, qtyUomBase, qtyUomConversion])

  useEffect(() => {
    if (!uom) {
      setValue('packagingDetail', [])
      return
    }

    if (uom) {
      const data = recipeDetail?.data.recipePackaging.find(
        packaging => packaging.recipePackagingId === uom.recipePackagingId
      )

      const formattedData = extractData({
        data: data?.packagingDetail,
        yield: item?.yield,
        expectedQtyBaseUom: qtyUomBase
      })

      setValue('packagingDetail', formattedData)
    }
  }, [setValue, uom, recipeDetail, item, qtyUomBase, qtyUomConversion])

  /* Functions */
  const debouncedOnRecipeSearch = debounce((search: string) => {
    setRecipeSearchQueryString(search)
  }, 1000)

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  const handlePrintQrCode = useCallback(async () => {
    try {
      setIsFetchingPrintData(true)
      await getPrintData({ jobOrderId })
      setTimeout(handlePrint, 1000)
    } catch (error) {
      // nothing
    } finally {
      setIsFetchingPrintData(false)
    }
  }, [getPrintData, handlePrint, jobOrderId])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Job Order' />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>JO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{jobOrderCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Finish Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {detailJobOrder?.data.finishDate
                      ? dayjs(detailJobOrder.data.finishDate).format('DD MMM YYYY')
                      : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {isDetailJobOrderFetchingSuccess ? (
                    renderStatus(detailJobOrder.data.status)
                  ) : (
                    <Typography>-</Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobOrder?.data.masterWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Yield</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{item?.yield ? `${item.yield} ${item?.baseUOM || ''}` : '-'}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Grid container columnSpacing={6} rowSpacing={3} marginTop={4}>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='item'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={recipeList?.data ?? []}
                      getOptionLabel={(option: IListRecipe) => option.productCode || ''}
                      isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('uom', null)
                        setValue('dedicatedLocation', null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipeId}>
                          {option.productCode}
                        </li>
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Item Code'
                          onChange={e => debouncedOnRecipeSearch(e.target.value)}
                        />
                      )}
                      disabled
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='item'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={recipeList?.data ?? []}
                      getOptionLabel={(option: IListRecipe) => option.productName || ''}
                      isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('uom', null)
                        setValue('dedicatedLocation', null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipeId}>
                          {option.productName}
                        </li>
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Item Name'
                          onChange={e => debouncedOnRecipeSearch(e.target.value)}
                        />
                      )}
                      disabled
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='uom'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={item?.recipePackaging ?? []}
                      getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
                      isOptionEqualToValue={(option, value) => option.recipePackagingId === value.recipePackagingId}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('dedicatedLocation', null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipePackagingId}>
                          {option.unitOfMeasureName}
                        </li>
                      )}
                      renderInput={params => <TextField {...params} label='UOM Conversion' />}
                      disabled
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='jobOrderDate'
                  defaultValue=''
                  rules={{ required: 'This is required', min: dayjs().format('YYYY-MM-DD') }}
                  render={({ field: { value, ...rest } }) => (
                    <TextField
                      {...rest}
                      value={value ? dayjs(value).format('DD MMM YYYY') : '-'}
                      label='JO Date'
                      InputLabelProps={{ shrink: true }}
                      inputProps={{ min: dayjs().format('YYYY-MM-DD') }}
                      error={!!errors.jobOrderDate}
                      helperText={
                        !!errors.jobOrderDate
                          ? errors.jobOrderDate.type === 'min'
                            ? 'Minimal time is today'
                            : 'This is required'
                          : null
                      }
                      fullWidth
                      disabled
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={8} display='flex' gap={1} alignItems='center'>
                <Controller
                  control={control}
                  name='qtyUomBase'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled
                      decimalScale={5}
                      thousandSeparator=','
                      label='Expected Qty UOM Base'
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue)
                        setValue(
                          'qtyUomConversion',
                          floatValue
                            ? numbro(floatValue)
                                .divide(uom?.conversionValue || 0)
                                .value()
                            : 0
                        )
                      }}
                      {...(item
                        ? {
                            InputProps: {
                              endAdornment: <InputAdornment position='end'>{item.baseUOM}</InputAdornment>
                            }
                          }
                        : {})}
                    />
                  )}
                />
                <Typography alignContent='center'>or</Typography>
                <Controller
                  control={control}
                  name='qtyUomConversion'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled
                      decimalScale={5}
                      thousandSeparator=','
                      label='Expected Qty UOM Conversion'
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue)
                        setValue(
                          'qtyUomBase',
                          floatValue
                            ? numbro(floatValue)
                                .multiply(uom?.conversionValue || 0)
                                .value()
                            : 0
                        )
                      }}
                      {...(uom
                        ? {
                            InputProps: {
                              endAdornment: <InputAdornment position='end'>{uom.unitOfMeasureName}</InputAdornment>
                            }
                          }
                        : {})}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='dedicatedLocation'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={uom?.warehouseTypes ?? []}
                      getOptionLabel={(option: IListWarehouse) => option.warehouseTypeName || ''}
                      isOptionEqualToValue={(option, value) => option.warehouseTypeId === value.warehouseTypeId}
                      onChange={(_, value) => onChange(value)}
                      renderOption={(props, option) => (
                        <li {...props} key={option.warehouseTypeId}>
                          {option.warehouseTypeName}
                        </li>
                      )}
                      renderInput={params => <TextField {...params} label='Dedicated Location' />}
                      disabled
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <Controller
                  control={control}
                  name='additionalInfo'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field }) => <TextField {...field} label='Additional Info' fullWidth disabled />}
                />
              </Grid>
            </Grid>
            <Box sx={{ mt: 8 }}>
              <Typography variant='h6' sx={{ mb: 3 }}>
                Details
              </Typography>
              {item ? (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <StyledTableCell>Material</StyledTableCell>
                        <StyledTableCell>Material Description</StyledTableCell>
                        <StyledTableCell align='center'>Recipe Qty</StyledTableCell>
                        <StyledTableCell align='center'>Req Qty</StyledTableCell>
                        <StyledTableCell align='center'>SOH</StyledTableCell>
                        <StyledTableCell align='center'>UOM</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <>
                        {recipeDetailFormValue.map((product, index) => (
                          <>
                            <TableRow key={`material-${index}`}>
                              <TableCell>{product.productCode}</TableCell>
                              <TableCell>{product.productName}</TableCell>
                              <TableCell align='center'>{format(product.recipeQty as number)}</TableCell>
                              <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
                              <TableCell align='center'>{format(product.soh as number)}</TableCell>
                              <TableCell align='center'>{product.uOM}</TableCell>
                            </TableRow>
                            {product.substitute.map((item, index) => (
                              <TableRow key={`substitute-${index}`}>
                                <TableCell>{`${index + 1}. ${item.productCode}`}</TableCell>
                                <TableCell>{item.productName}</TableCell>
                                <TableCell align='center'>{format(item.recipeQty as number)}</TableCell>
                                <TableCell align='center'>{format(item.reqQty as number)}</TableCell>
                                <TableCell align='center'>{format(item.soh as number)}</TableCell>
                                <TableCell align='center'>{item.uOM}</TableCell>
                              </TableRow>
                            ))}
                          </>
                        ))}
                        {packagingDetail.map((product, index) => (
                          <>
                            <TableRow key={`material-${index}`}>
                              <TableCell>{product.productCode}</TableCell>
                              <TableCell>{product.productName}</TableCell>
                              <TableCell align='center'>{format(product.recipeQty as number)}</TableCell>
                              <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
                              <TableCell align='center'>{format(product.soh as number)}</TableCell>
                              <TableCell align='center'>{product.uOM}</TableCell>
                            </TableRow>
                            {product.substitute.map((item, index) => (
                              <TableRow key={`substitute-${index}`}>
                                <TableCell>{`${index + 1}. ${item.productCode}`}</TableCell>
                                <TableCell>{item.productName}</TableCell>
                                <TableCell align='center'>{format(item.recipeQty as number)}</TableCell>
                                <TableCell align='center'>{format(item.reqQty as number)}</TableCell>
                                <TableCell align='center'>{format(item.soh as number)}</TableCell>
                                <TableCell align='center'>{item.uOM}</TableCell>
                              </TableRow>
                            ))}
                          </>
                        ))}
                      </>
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography align='center' fontSize={20} fontStyle='italic' sx={{ marginY: 10 }}>
                  Select item first to see details
                </Typography>
              )}
            </Box>
            <Stack direction='row-reverse' spacing={3} sx={{ mt: 5 }}>
              {detailJobOrder?.data.status !== 'DRAFT' ? (
                <>
                  <LoadingButton
                    ref={printButtonRef}
                    loading={isFetchingPrintData}
                    size='large'
                    variant='outlined'
                    color='primary'
                    startIcon={<PrintOutlined />}
                    onClick={handlePrintQrCode}
                  >
                    Print JO
                  </LoadingButton>
                  <Divider orientation='vertical' flexItem />
                </>
              ) : null}
              <LoadingButton
                size='large'
                variant='outlined'
                color='primary'
                loading={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Back
              </LoadingButton>
            </Stack>
          </form>
          <ComponentToPrint
            isPrintable={true}
            ref={componentRef}
            username={detailJobOrder?.data.nameUser || null}
            warehouse={detailJobOrder?.data.masterWarehouseName || null}
            jobOrderCode={jobOrderCode}
            jobOrderQRCode={jobOrderPrintData?.data.jobOrderQRCode || null}
            jobOrderDate={jobOrderDate}
            recipeDetailFormValue={recipeDetailFormValue}
            packagingDetail={packagingDetail}
            item={item}
            uom={uom}
            dedicatedLocation={dedicatedLocation}
            qtyUomBase={qtyUomBase}
            baseUom={item?.baseUOM || null}
            qtyUomConversion={qtyUomConversion}
            uomConversion={uom?.unitOfMeasureName || null}
            resultQty={detailJobOrder?.data.resultQty?.toString() || null}
            additionalInfo={additionalInfo}
            status={detailJobOrder?.data.status || null}
          />
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailJobOrder
