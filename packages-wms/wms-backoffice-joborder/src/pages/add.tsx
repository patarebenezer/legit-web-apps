/* React Imports */
import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react'

/* MUI Imports */
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Autocomplete,
  TextField,
  Typography,
  Stack,
  InputAdornment,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  styled,
  tableCellClasses,
  Breadcrumbs,
  Divider
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import get from 'lodash/get'
import dayjs from 'dayjs'
import numbro from 'numbro'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { extractData } from 'src/helpers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { renderStatus } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { useReactToPrint } from 'react-to-print'
import { useForm, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { ComponentToPrint, SubmitConfirmationModal, ModalDraftLimit } from 'src/components'
import {
  useGetListRecipe,
  useGetRecipeDetail,
  useAddJobOrder,
  useAddJobOrderAsDraft,
  useGetJobOrderPrintData
} from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IAddJobOrderFormInput, IListRecipe, IListSite, IListUOM, IListWarehouse } from 'src/types'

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
    Add New Job Order
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddJobOrder: React.FC = () => {
  /* Refs */
  const componentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)

  /* Variables */
  const FORM_DEFAULT_VALUES: IAddJobOrderFormInput = useMemo(
    () => ({
      isMoreThanSoh: false,
      jobOrderId: '',
      warehouse: '',
      username: '',
      item: null,
      uom: null,
      dedicatedLocation: null,
      jobOrderCode: '',
      jobOrderQRCode: '',
      jobOrderDate: '',
      qtyUomBase: '',
      qtyUomConversion: '',
      additionalInfo: '',
      recipeDetailFormValue: [],
      packagingDetail: []
    }),
    []
  )

  /* States */
  const [isFetchingPrintData, setIsFetchingPrintData] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [submitSelection, setSubmitSelection] = useState<'add' | 'draft' | null>(null)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)
  const [recipeSearchQueryString, setRecipeSearchQueryString] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isOpenModalLimit, setIsModalLimit] = useState<boolean>(false)

  /* Mutations */
  const addMutation = useAddJobOrder()
  const draftMutation = useAddJobOrderAsDraft()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    getValues,
    reset,
    formState: { isValid, dirtyFields }
  } = useForm<IAddJobOrderFormInput>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const isTypeField =
    dirtyFields?.dedicatedLocation ||
    dirtyFields?.isMoreThanSoh ||
    dirtyFields?.item ||
    dirtyFields?.jobOrderDate ||
    dirtyFields?.packagingDetail

  const [
    warehouse,
    username,
    jobOrderId,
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
    'warehouse',
    'username',
    'jobOrderId',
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
  const dataRecipeList = useGetListRecipe({ search: recipeSearchQueryString, sites: selectedSite?.sitesCode })
  const { data: recipeList } = dataRecipeList

  const dataRecipeDetail = useGetRecipeDetail({ recipeId: item?.recipeId })
  const { data: recipeDetail, isSuccess: isRecipeDetailFetchingSuccess } = dataRecipeDetail

  const { data: jobOrderPrintData, mutateAsync: getPrintData } = useGetJobOrderPrintData()

  /* Functions */
  const onToggleModalLimit = useCallback(() => {
    setIsModalLimit(prev => !prev)
  }, [])

  const debouncedOnRecipeSearch = debounce((search: string) => {
    setRecipeSearchQueryString(search)
  }, 1000)

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  const showConfirmationModal = (type: 'add' | 'draft') => {
    setSubmitSelection(type)
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = (data: IAddJobOrderFormInput) => {
    const action = {
      targetMutation: submitSelection === 'draft' ? draftMutation : addMutation,
      successMessage:
        submitSelection === 'draft' ? 'Job Order Successfully Saved As Draft' : 'Job Order Successfully Added'
    }

    const recipeDetail = data.recipeDetailFormValue.map(item => ({
      masterProductId: item.masterProductId?.toString() as string,
      reqQty: format(
        numbro(item.reqQty as number)
          .multiply(item.recipeConversionValue as number)
          .value()
      )
        .toString()
        .replace(/,/g, ''),
      uOM: item.uOM,
      substituteList: item.substitute.map(substituteItem => ({
        masterProductId: substituteItem.masterProductId?.toString() as string,
        reqQty: format(
          numbro(substituteItem.reqQty as number)
            .multiply(substituteItem.recipeConversionValue as number)
            .value()
        )
          .toString()
          .replace(/,/g, ''),
        uOM: substituteItem.uOM,
        seq: substituteItem.seq?.toString() as string
      }))
    }))

    const packagingDetail = data.packagingDetail.map(item => ({
      masterProductId: item.masterProductId?.toString() as string,
      reqQty: format(
        numbro(item.reqQty as number)
          .multiply(item.recipeConversionValue as number)
          .value()
      )
        .toString()
        .replace(/,/g, ''),
      uOM: item.uOM,
      substituteList: item.substitute.map(substituteItem => ({
        masterProductId: substituteItem.masterProductId?.toString() as string,
        reqQty: format(
          numbro(substituteItem.reqQty as number)
            .multiply(substituteItem.recipeConversionValue as number)
            .value()
        )
          .toString()
          .replace(/,/g, ''),
        uOM: substituteItem.uOM,
        seq: substituteItem.seq?.toString() as string
      }))
    }))

    const jobOrderMasterProductList = [...recipeDetail, ...packagingDetail]

    action.targetMutation.mutate(
      {
        productId: data.uom?.productId.toString() as string,
        recipeId: data?.item?.recipeId as string,
        recipePackagingId: data?.uom?.recipePackagingId as string,
        unitOfMeasureId: data.uom?.unitOfMeasureId as string,
        jobOrderDate: data.jobOrderDate,
        additionalInfo: data.additionalInfo || '-',
        expectedQty: data.qtyUomConversion?.toString() as string,
        yield: data.item?.yield.toString() as string,
        dedicatedWarehouseTypeId: data.dedicatedLocation?.warehouseTypeId.toString() as string,
        jobOrderMasterProductList
      },
      {
        onSuccess: response => {
          if (response?.data.data === 'DRAFT_LIMIT_EXCEEDED') {
            setIsSubmitConfirmationModalOpen(false)
            onToggleModalLimit()
            return
          }
          if (response) {
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: action.successMessage
              })
            )
            submitSelection === 'draft' && router.push('/wms/job-order')
            setIsSubmitted(true)
            setIsSubmitConfirmationModalOpen(false)
            setValue('jobOrderId', response.data.data.jobOrderId)
            setValue('jobOrderCode', response.data.data.jobOrderCode)
            setValue('jobOrderQRCode', response.data.data.jobOrderQRCode)
            setValue('warehouse', response.data.data.masterWarehouseName)
            setValue('username', response.data.data.user)
          }
        },
        onError: err => {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const handlePrintQrCode = useCallback(async () => {
    try {
      setIsFetchingPrintData(true)
      await getPrintData({ jobOrderId: jobOrderId ?? '' })
      setTimeout(handlePrint, 1000)
    } catch (error) {
      // nothing
    } finally {
      setIsFetchingPrintData(false)
    }
  }, [getPrintData, handlePrint, jobOrderId])

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    reset(FORM_DEFAULT_VALUES)
  }, [reset, selectedSite, FORM_DEFAULT_VALUES])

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

  useEffect(() => {
    const handleKeyboardPrint = (e: any): void => {
      if (!isSubmitted) return

      if (!(e.key.toLowerCase() === 'p' && (navigator.platform.match('Mac') ? e.metaKey : e.ctrlKey))) return

      e.preventDefault()
      printButtonRef.current?.click()
    }

    window.addEventListener('keydown', handleKeyboardPrint)

    return () => window.removeEventListener('keydown', handleKeyboardPrint)
  }, [isSubmitted])

  /* Render Functions */
  const renderTableData = (recipeData: any[], isSubstitute?: boolean, forwardedState?: any): any => {
    if (!recipeData) return null

    const localState = forwardedState ? forwardedState : { isMoreThanSoh: false }
    const components: any[] = []

    for (const [index, product] of recipeData.entries()) {
      const isThisItemMoreThanSoh = (product?.reqQty || 0) > (product?.soh || 0)
      if (!localState.isMoreThanSoh && isThisItemMoreThanSoh) localState.isMoreThanSoh = true
      components.push(
        <>
          <TableRow
            key={`${isSubstitute ? 'substitute' : 'material'}-${index}`}
            sx={{
              backgroundColor: isThisItemMoreThanSoh ? '#FFDD83' : undefined
            }}
          >
            <TableCell>{`${isSubstitute ? `${index + 1}. ` : ''}${product.productCode}`}</TableCell>
            <TableCell>{product.productName}</TableCell>
            <TableCell align='center'>{format(product.recipeQty as number)}</TableCell>
            <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
            <TableCell align='center'>{format(product.soh as number)}</TableCell>
            <TableCell align='center'>{product.uOM}</TableCell>
          </TableRow>
          {renderTableData(product.substitute, true, localState)}
        </>
      )
    }

    if (!forwardedState) return { isMoreThanSoh: localState.isMoreThanSoh, components }
    return components
  }

  let isMoreThanSoh = false
  const renderTableBody = (recipeData1: any[], recipeData2: any[]) => {
    const { isMoreThanSoh: isMoreThanSoh1, components: components1 } = renderTableData(recipeData1)
    const { isMoreThanSoh: isMoreThanSoh2, components: components2 } = renderTableData(recipeData2)

    isMoreThanSoh = isMoreThanSoh1 || isMoreThanSoh2
    return (
      <>
        {components1}
        {components2}
      </>
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Job Order' />
        <CardContent>
          <form autoComplete='off'>
            <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>JO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{addMutation.data?.data.data.jobOrderCode ?? '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Finish Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {renderStatus('New')}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{addMutation.data?.data.data.masterWarehouseName ?? '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Yield</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{item ? `${item.yield} ${item.baseUOM || ''}` : '-'}</Typography>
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
                      autoHighlight
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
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
                          onBlur={() => setRecipeSearchQueryString('')}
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
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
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
                          onBlur={() => setRecipeSearchQueryString('')}
                        />
                      )}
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
                      autoHighlight
                      disabled={!Boolean(item) || addMutation.isSuccess || draftMutation.isSuccess}
                      options={item?.recipePackaging ?? []}
                      getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
                      isOptionEqualToValue={(option, value) => option.recipePackagingId === value.recipePackagingId}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('dedicatedLocation', value ? value.warehouseTypes[0] : null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipePackagingId}>
                          {option.unitOfMeasureName}
                        </li>
                      )}
                      renderInput={params => <TextField {...params} label='UOM Conversion' />}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  name='jobOrderDate'
                  control={control}
                  rules={{ required: 'This is required', min: dayjs().format('YYYY-MM-DD') }}
                  render={({ field: { value, onChange }, formState: { errors } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        disabled={addMutation.isSuccess || draftMutation.isSuccess}
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='JO Date'
                        value={value ?? ''}
                        onChange={data => onChange(data ? dayjs(new Date(data)).format('YYYY-MM-DD') : data)}
                        inputFormat='DD MMM YYYY'
                        disableMaskedInput
                        disablePast
                        renderInput={params => (
                          <TextField
                            {...params}
                            onMouseDown={e => {
                              setOpenDatePicker(true)
                              e.preventDefault()
                            }}
                            fullWidth
                            error={Boolean(get(errors, 'jobOrderDate', null))}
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
              <Grid item xs={12} md={8} display='flex' gap={1} alignItems='center'>
                <Controller
                  control={control}
                  name='qtyUomBase'
                  defaultValue=''
                  rules={{ required: 'This is required', validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled={!Boolean(uom) || addMutation.isSuccess || draftMutation.isSuccess}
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
                  rules={{ required: 'This is required', validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled={!Boolean(uom) || addMutation.isSuccess || draftMutation.isSuccess}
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
                      disabled
                      autoHighlight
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
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <Controller
                  control={control}
                  name='additionalInfo'
                  defaultValue=''
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
                      label='Additional Info'
                    />
                  )}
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
                    <TableBody>{renderTableBody(recipeDetailFormValue, packagingDetail)}</TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography align='center' fontSize={20} fontStyle='italic' sx={{ marginY: 10 }}>
                  Select item first to see details
                </Typography>
              )}
            </Box>
            {isMoreThanSoh ? (
              <Typography sx={{ color: '#FFDD83', fontSize: 'large', textShadow: '0 0 10px 10px gray' }}>
                There are some insufficient items
              </Typography>
            ) : null}
            <Stack direction='row-reverse' spacing={3} sx={{ mt: 5 }}>
              <LoadingButton
                ref={printButtonRef}
                loading={isFetchingPrintData}
                size='large'
                variant='outlined'
                color='primary'
                startIcon={<PrintOutlined />}
                disabled={!isSubmitted}
                onClick={handlePrintQrCode}
              >
                Print JO
              </LoadingButton>
              <Divider orientation='vertical' flexItem />
              <LoadingButton
                size='large'
                variant='contained'
                color='primary'
                loading={addMutation.isLoading}
                disabled={!recipeDetail || !isValid || isMoreThanSoh || isSubmitted || draftMutation.isLoading}
                onClick={handleSubmit(() => showConfirmationModal('add'))}
              >
                Submit
              </LoadingButton>
              <LoadingButton
                size='large'
                variant='outlined'
                color='primary'
                loading={draftMutation.isLoading}
                disabled={!recipeDetail || !isTypeField || isMoreThanSoh || isSubmitted || addMutation.isLoading}
                onClick={() => showConfirmationModal('draft')}
              >
                Save As Draft
              </LoadingButton>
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
                Cancel
              </LoadingButton>
            </Stack>
          </form>
          <ComponentToPrint
            isPrintable={isSubmitted}
            ref={componentRef}
            username={username}
            warehouse={warehouse}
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
            resultQty={null}
            additionalInfo={additionalInfo}
            status='New'
          />
        </CardContent>
      </Card>
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={addMutation.isLoading || draftMutation.isLoading}
        isConfirmButtonDisabled={addMutation.isSuccess || draftMutation.isSuccess}
        onConfirmButtonClick={() => onSubmit(getValues())}
        onExited={() => setSubmitSelection(null)}
        isDraft={submitSelection === 'draft'}
      />
      <ModalDraftLimit onClose={onToggleModalLimit} open={isOpenModalLimit} />
    </Stack>
  )
}

export default AddJobOrder
