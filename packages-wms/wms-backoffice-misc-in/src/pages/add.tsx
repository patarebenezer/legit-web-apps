/* React Imports */
import React, { useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Autocomplete,
  CardActions
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { srcToFile } from 'src/utils'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { NumericFormat } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { useReactToPrint } from 'react-to-print'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { BasketComponentToPrint, SubmitConfirmationModal, Webcam } from 'src/components'
import {
  useGetDetailMiscIn,
  useGetDetailPrintMiscIn,
  useGetListProduct,
  useGetListReason,
  useGetListUOM,
  useGetListWarehouse,
  useImageUploader,
  useProcessItem,
  useRegisterMiscIn
} from 'src/hooks'

/* Type Imports */
import type { IListProduct, IListReason, IListSite, IListUOM, TListWarehouse } from 'src/types'

interface IFormValues {
  warehouse: TListWarehouse | null
  item: IListProduct | null
  uom: IListUOM | null
  reason: IListReason | null
  qtyReceiving: number | ''
  qtyBasket: number | ''
  priceUnit: number | ''
  expiredDate: string | null
  documents: Array<{
    src: string
    file: File
  }>
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-in'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Misc Issue
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-in'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Misc In
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Misc In
  </Typography>
]

const MiscInAddPage: React.FC<{ dynamicRoute: string }> = props => {
  const { dynamicRoute } = props

  /* Refs */
  const basketComponentRef = useRef(null)
  const FORM_DEFAULT_VALUES = useRef<IFormValues>({
    warehouse: null,
    item: null,
    uom: null,
    reason: null,
    qtyReceiving: '',
    qtyBasket: '',
    priceUnit: '',
    expiredDate: null,
    documents: []
  })

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [isFirstFetchDone, setIsFirstFetchDone] = useState(false)
  const [isSecondFetchDone, setIsSecondFetchDone] = useState(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [miscInId, setMiscInId] = useState('')
  const [warehouseListQuery, setWarehouseListQuery] = useState({
    search: '',
    sites: selectedSite?.sitesCode
  })
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode
  })
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  /* Mutations */
  const {
    data: processItemResponse,
    mutateAsync: processItem,
    isSuccess: isProcessingItemSuccess,
    isLoading: isProcessingItem,
    reset: resetProcessItem
  } = useProcessItem()
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const {
    mutateAsync: registerMiscIn,
    isLoading: isSubmittingMiscIn,
    isSuccess: isMiscInSubmitted
  } = useRegisterMiscIn()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const handleBasketPrint = useReactToPrint({
    content: () => basketComponentRef.current,
    pageStyle: '@page { size: 5cm 5cm }',
    onAfterPrint: () => window.focus()
  })
  const {
    control,
    setValue,
    getValues,
    watch,
    trigger,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: FORM_DEFAULT_VALUES.current
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'documents',
    rules: { required: isProcessingItemSuccess, minLength: isProcessingItemSuccess ? 1 : undefined }
  })

  const [item, warehouse] = watch(['item', 'warehouse'])

  /* Variables */
  const isWarehouse = warehouse?.persona === 'WAREHOUSE'

  /* Queries */
  const dataProductList = useGetListProduct({ ...productListQuery, firstMasterWarehouse: warehouse?.masterWarehouseId })
  const { data: productList } = dataProductList

  const dataUOMList = useGetListUOM({ productId: item?.masterProductId })
  const { data: UOMList } = dataUOMList

  const dataDetailMiscIn = useGetDetailMiscIn({ miscInId })
  const { data: detailMiscIn } = dataDetailMiscIn

  const dataDetailPrintMiscIn = useGetDetailPrintMiscIn({ miscInId: isWarehouse ? miscInId : '' })
  const { data: detailPrintMiscIn } = dataDetailPrintMiscIn

  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  const dataWarehouseList = useGetListWarehouse(warehouseListQuery)
  const { data: warehouseList, isSuccess: isSuccessFetchWarehouseList } = dataWarehouseList

  /* Functions */
  const handleWarehouseSearch = debounce((value: string) => {
    setWarehouseListQuery(prev => ({
      ...prev,
      search: value
    }))
  }, 1000)

  const handleProductSearch = debounce((value: string, type: string) => {
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const handleProcessItem = async () => {
    const data = getValues()
    const response = await processItem({
      productId: data.uom?.productId as number,
      sites: selectedSite?.sitesCode,
      masterWarehouseId: data.warehouse?.masterWarehouseId
    })
    if (response?.status !== 200) return
  }

  const handleLowerFormFieldsReset = () => {
    reset(formValues => ({
      ...formValues,
      reason: null,
      qtyReceiving: '',
      qtyBasket: '',
      priceUnit: '',
      expiredDate: null,
      documents: []
    }))
    trigger()
  }

  const handlePhotoCapture = async (imageSrc: string) => {
    const fileObj = await srcToFile(
      imageSrc,
      `MISCIN_${dayjs()
        .format()
        .replace(/[^0-9]/gi, '')}.jpg`
    )
    append({
      src: imageSrc,
      file: fileObj
    })
  }

  const handlePhotoDelete = (index: number) => {
    remove(index)
  }

  const showConfirmationModal = () => {
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async (data: IFormValues) => {
    try {
      const responses = await Promise.all(
        data.documents.map(document => uploadImage({ file: document.file, fileName: document.file.name }))
      )
      const isAllResponseSuccess = responses.every(response => response?.status === 200)
      if (!isAllResponseSuccess) throw new Error('Error Uploading Files')
      const registerMiscInResponse = await registerMiscIn({
        sites: selectedSite?.sitesCode,
        masterWarehouseId: data.warehouse?.masterWarehouseId as number,
        productId: data.uom?.productId as number,
        qty: data.qtyReceiving as number,
        price: data.priceUnit as number,
        expiredDate:
          processItemResponse?.data.data.isHasExpiredDate && data.warehouse?.isMaintainExpiredDate
            ? (data.expiredDate as string)
            : '',
        reason: data.reason?.name as string,
        qtyBasket: data.qtyBasket == '' ? 0 : data.qtyBasket,
        miscInDocumentList: responses.map(response => ({
          documentUrl: response?.data.data.id,
          documentType: 'JPG',
          documentThumbnailUrl: response?.data.data.id
        }))
      })
      if (![200, 201].includes(registerMiscInResponse?.status ?? 0)) throw new Error('Error Submitting Misc In')
      setIsSubmitConfirmationModalOpen(false)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Misc In Successfully Added'
        })
      )
      setMiscInId(registerMiscInResponse.data.data.miscInId)
      router.push(`/wms/misc-in/detail/${registerMiscInResponse.data.data.miscInId}`)
    } catch (err: any) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: err?.message
        })
      )
    }
  }

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccessFetchWarehouseList) {
      setWarehouseIds(prev =>
        prev.concat(warehouseList?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [warehouseList?.data, isSuccessFetchWarehouseList])

  useEffect(() => {
    if (isSuccessFetchWarehouseList) {
      if (!isFirstFetchDone) {
        if (warehouseByIds.length === 1) {
          FORM_DEFAULT_VALUES.current.warehouse = warehouseList.data[0]
          reset(FORM_DEFAULT_VALUES.current)
        }
        setIsFirstFetchDone(true)
      } else {
        setIsSecondFetchDone(true)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reset, isSuccessFetchWarehouseList, warehouseList, warehouseByIds])

  /* Render Functions */
  const renderExpiredDateHelperTextMessage = (errors: any, isHasExpiredDate: boolean | undefined): string => {
    if (errors?.expiredDate) {
      return 'This is required'
    }
    if (!isHasExpiredDate && isHasExpiredDate !== undefined) {
      return "This item doesn't need expired date"
    }
    return ''
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Add New Misc In'
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <CardContent
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        >
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 6 }}>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>MI Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailMiscIn?.data.mistInNumber ?? '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailMiscIn?.data.createdDate ? dayjs(detailMiscIn.data.createdDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {!isFirstFetchDone || (warehouseByIds.length === 1 && !isSecondFetchDone) ? (
                  <Typography>{warehouseList?.data[0].masterWarehouseName ?? '-'}</Typography>
                ) : (
                  <Controller
                    control={control}
                    name='warehouse'
                    defaultValue={null}
                    rules={{ required: 'This is required' }}
                    render={({ field: { ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        fullWidth
                        autoHighlight
                        size='small'
                        options={warehouseList?.data || []}
                        disabled={isProcessingItem || isUploadingImage || isMiscInSubmitted}
                        getOptionLabel={option => option.masterWarehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                        onChange={(_, value) => {
                          reset({
                            warehouse: value,
                            item: null,
                            uom: null,
                            qtyReceiving: '',
                            qtyBasket: '',
                            priceUnit: '',
                            expiredDate: null,
                            reason: null,
                            documents: []
                          })
                          resetProcessItem()
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            placeholder='Enter Warehouse Name'
                            error={!!errors.warehouse}
                            helperText={errors.warehouse?.message}
                            onChange={e => handleWarehouseSearch(e.target.value)}
                            onBlur={() => setWarehouseListQuery(prev => ({ ...prev, search: '' }))}
                          />
                        )}
                      />
                    )}
                  />
                )}
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <Typography>Misc In Data</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='item'
                defaultValue={null}
                rules={{ required: true }}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={productList?.data || []}
                    disabled={!warehouse || isProcessingItem || isUploadingImage || isMiscInSubmitted}
                    getOptionLabel={(option: IListProduct) => option.productCode || ''}
                    isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                    onChange={(_, value) => {
                      onChange(value)
                      setValue('uom', null)
                      resetProcessItem()
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Item Code'
                        placeholder='Enter Item Code'
                        onChange={e => handleProductSearch(e.target.value, 'code')}
                        onBlur={() =>
                          setProductListQuery(prev => ({
                            ...prev,
                            code: '',
                            name: ''
                          }))
                        }
                        error={Boolean(get(errors, 'item', null))}
                        helperText={Boolean(get(errors, 'item', null)) ? 'This is required' : ''}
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
                rules={{ required: true }}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={productList?.data || []}
                    disabled={!warehouse || isProcessingItem || isUploadingImage || isMiscInSubmitted}
                    getOptionLabel={(option: IListProduct) => option.productName || ''}
                    isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                    onChange={(_, value) => {
                      onChange(value)
                      setValue('uom', null)
                      resetProcessItem()
                      handleLowerFormFieldsReset()
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Item Name'
                        placeholder='Enter Item Name'
                        onChange={e => handleProductSearch(e.target.value, 'name')}
                        onBlur={() =>
                          setProductListQuery(prev => ({
                            ...prev,
                            code: '',
                            name: ''
                          }))
                        }
                        error={Boolean(get(errors, 'item', null))}
                        helperText={Boolean(get(errors, 'item', null)) ? 'This is required' : ''}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid container>
                <Grid item xs>
                  <Controller
                    control={control}
                    name='qtyReceiving'
                    defaultValue=''
                    {...(isProcessingItemSuccess
                      ? {
                          rules: {
                            required: true,
                            validate: (val: number | '') => (val || 0) > 0
                          }
                        }
                      : {})}
                    render={({ field: { onChange, ...rest } }) => (
                      <NumericFormat
                        {...rest}
                        label='Misc In Qty'
                        fullWidth
                        customInput={TextField}
                        thousandSeparator=','
                        allowNegative={false}
                        decimalScale={2}
                        onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                        error={Boolean(errors?.qtyReceiving)}
                        disabled={!isProcessingItemSuccess || isSubmittingMiscIn || isMiscInSubmitted}
                        helperText={
                          errors?.qtyReceiving
                            ? errors.qtyReceiving.type === 'validate'
                              ? 'Value must be greater than zero'
                              : 'This is required'
                            : ''
                        }
                        InputProps={{
                          sx: {
                            borderTopRightRadius: 0,
                            borderBottomRightRadius: 0
                          }
                        }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs='auto'>
                  <Controller
                    control={control}
                    name='uom'
                    defaultValue={null}
                    rules={{ required: true }}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        autoHighlight
                        sx={{ minWidth: '150px' }}
                        options={UOMList?.data || []}
                        disabled={!item || isProcessingItem || isUploadingImage || isMiscInSubmitted}
                        getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
                        isOptionEqualToValue={(option, value) => option.unitOfMeasureName === value.unitOfMeasureName}
                        onChange={(_, value) => {
                          onChange(value)
                          resetProcessItem()
                          if (value) {
                            handleProcessItem()
                          }
                          handleLowerFormFieldsReset()
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='UOM'
                            placeholder='Enter UOM Name'
                            InputProps={{
                              ...params.InputProps,
                              sx: {
                                borderTopLeftRadius: 0,
                                borderBottomLeftRadius: 0
                              }
                            }}
                            {...(item
                              ? {
                                  error: Boolean(get(errors, 'uom', null)),
                                  helperText: Boolean(get(errors, 'uom', null)) ? 'This is required' : ''
                                }
                              : {})}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <Controller
                control={control}
                name='priceUnit'
                defaultValue=''
                {...(isProcessingItemSuccess
                  ? {
                      rules: {
                        required: true,
                        validate: (val: number | '') => (val || 0) > 0
                      }
                    }
                  : {})}
                render={({ field: { onChange, value, ...rest } }) => (
                  <NumericFormat
                    {...rest}
                    value={value}
                    label='Price Unit'
                    fullWidth
                    customInput={TextField}
                    thousandSeparator=','
                    allowNegative={false}
                    decimalScale={2}
                    onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                    error={Boolean(errors?.priceUnit)}
                    disabled={!isProcessingItemSuccess || isSubmittingMiscIn || isMiscInSubmitted}
                    helperText={
                      errors?.priceUnit
                        ? errors.priceUnit.type === 'validate'
                          ? 'Value must be greater than zero'
                          : 'This is required'
                        : ''
                    }
                    {...(value == ''
                      ? {}
                      : {
                          InputProps: {
                            startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                          }
                        })}
                  />
                )}
              />
            </Grid>
            {warehouse?.isMaintainExpiredDate ? (
              <Grid item xs={12} md>
                <Controller
                  name='expiredDate'
                  control={control}
                  rules={{
                    required: {
                      value: !!processItemResponse?.data.data.isHasExpiredDate && !!warehouse?.isMaintainExpiredDate,
                      message: 'This is required'
                    }
                  }}
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Expired Date'
                        value={value}
                        onChange={data => onChange(data ? dayjs(new Date(data)).format('YYYY-MM-DD') : data)}
                        inputFormat='DD MMM YYYY'
                        disableMaskedInput
                        disablePast
                        disabled={
                          !isProcessingItemSuccess ||
                          !processItemResponse?.data.data.isHasExpiredDate ||
                          isUploadingImage ||
                          isSubmittingMiscIn ||
                          isMiscInSubmitted
                        }
                        renderInput={params => (
                          <TextField
                            {...params}
                            onMouseDown={e => {
                              setOpenDatePicker(true)
                              e.preventDefault()
                            }}
                            error={!!errors.expiredDate}
                            helperText={renderExpiredDateHelperTextMessage(
                              errors,
                              processItemResponse?.data.data.isHasExpiredDate
                            )}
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
            ) : null}
            {isWarehouse ? (
              <Grid item xs={12} md>
                <Controller
                  control={control}
                  name='qtyBasket'
                  defaultValue=''
                  {...(isProcessingItemSuccess
                    ? {
                        rules: {
                          required: isWarehouse,
                          validate: (val: number | '') => (val || 0) > 0
                        }
                      }
                    : {})}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Basket Qty'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={0}
                      onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                      error={Boolean(errors?.qtyBasket)}
                      disabled={!isProcessingItemSuccess || isSubmittingMiscIn || isMiscInSubmitted}
                      helperText={
                        errors?.qtyBasket
                          ? errors.qtyBasket.type === 'validate'
                            ? 'Value must be greater than zero'
                            : 'This is required'
                          : ''
                      }
                    />
                  )}
                />
              </Grid>
            ) : null}
            <Grid item xs={12} md>
              <Controller
                control={control}
                name='reason'
                defaultValue={null}
                rules={{ required: isProcessingItemSuccess }}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    options={reasonList?.reasons ?? []}
                    getOptionLabel={(option: any) => (option ? `${option.code} ${option.name}` : '')}
                    isOptionEqualToValue={(option, value) => option.code === value.code}
                    disabled={!isProcessingItemSuccess || isUploadingImage || isSubmittingMiscIn || isMiscInSubmitted}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Reason'
                        error={Boolean(get(errors, 'reason', null))}
                        helperText={Boolean(get(errors, 'reason', null)) ? 'This is required' : ''}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography>Upload Photo</Typography>
            </Grid>
            <Grid item xs={12}>
              <Webcam
                multiple={false}
                imageSrcs={fields.map(field => field.src)}
                onCapture={handlePhotoCapture}
                onDelete={handlePhotoDelete}
                disabled={!isProcessingItemSuccess || isUploadingImage || isSubmittingMiscIn || isMiscInSubmitted}
              />
              {errors?.documents ? (
                <Typography fontSize='small' color='error'>
                  This is required
                </Typography>
              ) : null}
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            loading={isNavigatingBack}
            size='large'
            variant='outlined'
            color='secondary'
            sx={{ marginRight: 'auto' }}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            {isMiscInSubmitted ? 'Back' : 'Cancel'}
          </LoadingButton>
          <LoadingButton
            size='large'
            variant='contained'
            loading={isUploadingImage || isSubmittingMiscIn}
            disabled={!isProcessingItemSuccess || isMiscInSubmitted}
            onClick={handleSubmit(showConfirmationModal)}
          >
            Submit
          </LoadingButton>
          {isWarehouse ? (
            <Button
              size='large'
              variant='outlined'
              startIcon={<PrintOutlined />}
              disabled={!isMiscInSubmitted || !detailPrintMiscIn}
              onClick={handleBasketPrint}
            >
              Print Basket
            </Button>
          ) : null}
        </CardActions>
        <BasketComponentToPrint
          ref={basketComponentRef}
          data={
            detailMiscIn && detailPrintMiscIn
              ? {
                  ...detailPrintMiscIn.data,
                  mistInNumber: detailMiscIn.data.mistInNumber,
                  qtyBasket: detailMiscIn.data.qtyBasket
                }
              : null
          }
        />
        <SubmitConfirmationModal
          open={isSubmitConfirmationModalOpen}
          onClose={() => setIsSubmitConfirmationModalOpen(false)}
          isConfirmButtonLoading={isUploadingImage || isSubmittingMiscIn}
          isConfirmButtonDisabled={!isProcessingItemSuccess || isMiscInSubmitted}
          onConfirmButtonClick={handleSubmit(onSubmit)}
        />
      </Card>
    </Stack>
  )
}

export default MiscInAddPage
