/* React Imports */
import React, { useRef, useState, useEffect, useCallback } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Autocomplete,
  CardActions
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, QrCodeScanner } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import axios from 'axios'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import cloneDeep from 'lodash/cloneDeep'
import { useRouter } from 'next/router'
import { srcToFile } from 'src/utils'
import { NumericFormat } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { CoreMiscOutActions } from 'src'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { ScanBasketCodeModal, SubmitConfirmationModal, Webcam } from 'src/components'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import {
  useGetListProduct,
  useGetListReason,
  useGetListUOM,
  useGetListWarehouse,
  useGetWarehouseList,
  useImageUploader,
  useProcessItem,
  useRegisterMiscOut
} from 'src/hooks'

/* Type Imports */
import type {
  IListProduct,
  IListReason,
  IListSite,
  IListUOM,
  TApiScanBasketResponse,
  TListStockLocation,
  TListWarehouse
} from 'src/types'

type TListExpiredDate = {
  productInventoryId: string
  expiredDate: string
}

interface IFormValues {
  notes: string
  stockLocation: TListStockLocation | null
  warehouse: TListWarehouse | null
  item: Partial<IListProduct> | null
  uom: Partial<IListUOM> | null
  reason: IListReason | null
  qtyReceiving: number | ''
  priceUnit: number | ''
  expiredDate: Partial<TListExpiredDate> | null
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
  <Link passHref href='/wms/misc-out'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Misc Issue
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-out'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Misc Out
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Misc Out
  </Typography>
]

const MiscOutAddPage: React.FC<{ dynamicRoute: string }> = props => {
  const { dynamicRoute } = props

  /* Refs */
  const FORM_DEFAULT_VALUES = useRef<IFormValues>({
    notes: '',
    stockLocation: null,
    warehouse: null,
    item: null,
    uom: null,
    reason: null,
    qtyReceiving: '',
    priceUnit: '',
    expiredDate: null,
    documents: []
  })

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const scannedData: TApiScanBasketResponse['data'] | null = useAppSelector(store => store.miscOut.scannedData)

  /* States */
  const [isEverSearchDestinationWarehouse, setIsEverSearchDestinationWarehouse] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [scannedDataCopy, setScannedDataCopy] = useState<TApiScanBasketResponse['data'] | null>(null)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [warehouseListQuery, setWarehouseListQuery] = useState({
    search: '',
    sites: selectedSite?.sitesCode
  })
  const [stockLocationSearchQuery, setStockLocationSearchQuery] = useState('')
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode
  })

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
    mutateAsync: registerMiscOut,
    isLoading: isSubmittingMiscOut,
    isSuccess: isMiscOutSubmitted
  } = useRegisterMiscOut()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    setValue,
    getValues,
    setError,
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

  const [warehouse, stockLocation, item] = watch(['warehouse', 'stockLocation', 'item'])

  /* Queries */
  const dataProductList = useGetListProduct({ ...productListQuery, firstMasterWarehouse: warehouse?.masterWarehouseId })
  const { data: productList } = dataProductList

  const dataUOMList = useGetListUOM({ productId: item?.masterProductId })
  const { data: UOMList } = dataUOMList

  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  const dataWarehouseList = useGetListWarehouse(warehouseListQuery)
  const { data: warehouseList, isSuccess: isSuccessFetchWarehouseList } = dataWarehouseList

  const dataStockLocationList = useGetWarehouseList({
    search: stockLocationSearchQuery,
    masterWarehouseId: warehouse?.masterWarehouseId
  })
  const { data: stockLocationList } = dataStockLocationList

  /* Variables */
  const isWarehouse = warehouse?.persona === 'WAREHOUSE'
  const isMainStockLocation = stockLocation?.warehouseLocation === 'MAIN'

  /* Functions */
  const handleWarehouseSearch = debounce((value: string) => {
    setWarehouseListQuery(prev => ({
      ...prev,
      search: value
    }))
  }, 1000)

  const handleStockLocationSearch = debounce((value: string) => {
    setStockLocationSearchQuery(value)
  }, 1000)

  const handleProductSearch = debounce((value: string, type: string) => {
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const handleProcessItem = useCallback(
    async (useMainStockLocation?: boolean) => {
      try {
        const data = getValues()
        const response = await processItem({
          productId: data.uom?.productId as number,
          warehouseTypeLocation: useMainStockLocation ? 'MAIN' : data.stockLocation?.warehouseLocation,
          masterWarehouseId: data.warehouse?.masterWarehouseId
        })
        setValue('priceUnit', response?.data.price)
      } catch (error) {
        // nothing
      }
    },
    [setValue, getValues, processItem]
  )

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

  const handleGetExpiredDate = (params: {
    isMaintainExpiredDate: boolean
    scannedDataExpiredDate?: string | null
    selectedExpiredDate?: string | null
  }) => {
    if (!params.isMaintainExpiredDate) return ''
    if (params.scannedDataExpiredDate) return params.scannedDataExpiredDate
    if (params.selectedExpiredDate) return params.selectedExpiredDate
    return ''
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
      const registerMiscOutResponse = await registerMiscOut({
        ...(scannedDataCopy ? { productInventoryId: scannedDataCopy.productInventoryId } : {}),
        notes: data.notes,
        sites: selectedSite?.sitesCode,
        masterWarehouseId: data.warehouse?.masterWarehouseId as number,
        productId: data.uom?.productId as number,
        qty: data.qtyReceiving as number,
        price: data.priceUnit as number,
        expiredDate: handleGetExpiredDate({
          isMaintainExpiredDate: !!data.warehouse?.isMaintainExpiredDate,
          scannedDataExpiredDate: scannedDataCopy?.expiredDate,
          selectedExpiredDate: data.expiredDate?.expiredDate
        }),
        warehouseTypeLocation: scannedDataCopy
          ? scannedDataCopy.warehouseTypeLocation
          : (data.stockLocation?.warehouseLocation as string),
        reason: data.reason?.name as string,
        miscOutDocumentList: responses.map(response => ({
          documentUrl: response?.data.data.id,
          documentType: 'JPG',
          documentThumbnailUrl: response?.data.data.id
        }))
      })
      if (![200, 201].includes(registerMiscOutResponse?.status ?? 0)) throw new Error('Error Submitting Misc Out')
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Misc Out Successfully Added'
        })
      )
      router.push(`/wms/misc-out/detail/${registerMiscOutResponse.data.miscOutId}`)
    } catch (err: any) {
      if (axios.isAxiosError(err) && err.response?.data.message === 'OUT_OF_STOCK') {
        setError('qtyReceiving', {
          type: 'max',
          message: 'Qty stock is not enough'
        })
      }
    } finally {
      setIsSubmitConfirmationModalOpen(false)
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
    if (scannedData) {
      setScannedDataCopy(cloneDeep(scannedData))
      dispatch(CoreMiscOutActions.clearScannedData())
    }
  }, [dispatch, scannedData])

  useEffect(() => {
    if (scannedDataCopy) {
      reset(prev => ({
        ...prev,
        warehouse: scannedDataCopy.masterWarehouse,
        item: {
          productCode: scannedDataCopy.productCode,
          productName: scannedDataCopy.masterProductName
        },
        qtyReceiving: '',
        uom: {
          productId: scannedDataCopy.productId,
          unitOfMeasureName: scannedDataCopy.unitOfMeasure
        },
        priceUnit: '',
        expiredDate: scannedDataCopy.expiredDate
          ? {
              expiredDate: scannedDataCopy.expiredDate
            }
          : null,
        reason: null,
        documents: []
      }))
      handleProcessItem(true)
    }
  }, [reset, setValue, handleProcessItem, scannedDataCopy])

  useEffect(() => {
    if (isSuccessFetchWarehouseList) {
      if (warehouseList.data.length === 1 && !isEverSearchDestinationWarehouse) {
        FORM_DEFAULT_VALUES.current.warehouse = warehouseList.data[0]
        reset(FORM_DEFAULT_VALUES.current)
      }
    }
  }, [reset, isSuccessFetchWarehouseList, warehouseList, isEverSearchDestinationWarehouse])

  /* Render Functions */
  const renderExpiredDateHelperTextMessage = (
    errors: any,
    isHasExpiredDate: boolean | undefined,
    scannedDataCopy: TApiScanBasketResponse['data'] | null
  ): string => {
    if (errors?.expiredDate) {
      return 'This is required'
    }
    if (!isHasExpiredDate && isHasExpiredDate !== undefined && !scannedDataCopy?.expiredDate) {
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
          title='Add New Misc Out'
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
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ pl: 2, mb: 6 }}>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>MO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>-</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{isMiscOutSubmitted ? dayjs().format('DD MMM YYYY') : '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {warehouseList?.data.length === 1 && !isEverSearchDestinationWarehouse ? (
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
                        disabled={isProcessingItem || isUploadingImage || isMiscOutSubmitted}
                        getOptionLabel={option => option.masterWarehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                        onChange={(_, value) => {
                          reset({
                            warehouse: value,
                            stockLocation: null,
                            item: null,
                            uom: null,
                            qtyReceiving: '',
                            priceUnit: '',
                            expiredDate: null,
                            reason: null,
                            documents: []
                          })
                          resetProcessItem()
                          setScannedDataCopy(null)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            placeholder='Enter Warehouse Name'
                            error={!!errors.warehouse}
                            helperText={errors.warehouse?.message}
                            onChange={e => {
                              if (!isEverSearchDestinationWarehouse) {
                                setIsEverSearchDestinationWarehouse(true)
                              }
                              handleWarehouseSearch(e.target.value)
                            }}
                            onBlur={() => {
                              setWarehouseListQuery(prev => ({
                                ...prev,
                                search: ''
                              }))
                            }}
                          />
                        )}
                      />
                    )}
                  />
                )}
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                  <Typography color='#4C4E64AD'>Location</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Controller
                  control={control}
                  name='stockLocation'
                  defaultValue={null}
                  rules={{ required: 'This is required' }}
                  render={({ field: { ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      fullWidth
                      autoHighlight
                      disabled={!warehouse || isMiscOutSubmitted}
                      size='small'
                      options={!warehouse ? [] : stockLocationList?.data ?? []}
                      getOptionLabel={option => option.warehouseName || ''}
                      isOptionEqualToValue={(option, value) => option.warehouseId === value.warehouseId}
                      onChange={(_, value) => {
                        reset(prev => ({
                          ...prev,
                          stockLocation: value,
                          item: null,
                          uom: null,
                          qtyReceiving: '',
                          priceUnit: '',
                          expiredDate: null,
                          reason: null,
                          documents: []
                        }))
                        resetProcessItem()
                        setScannedDataCopy(null)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          placeholder='Enter Stock Location Name'
                          error={!!errors.stockLocation}
                          helperText={errors.stockLocation?.message}
                          onChange={e => handleStockLocationSearch(e.target.value)}
                          onBlur={() => setStockLocationSearchQuery('')}
                        />
                      )}
                    />
                  )}
                />
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <Grid container spacing={6} sx={{ alignItems: 'center' }}>
                <Grid item xs={12} md>
                  <Typography>Add Misc Out Data</Typography>
                </Grid>
                <Grid item xs={12} md='auto'>
                  <Button
                    fullWidth
                    variant='contained'
                    disabled={
                      !isWarehouse ||
                      !isMainStockLocation ||
                      isUploadingImage ||
                      isSubmittingMiscOut ||
                      isMiscOutSubmitted
                    }
                    startIcon={<QrCodeScanner />}
                    onClick={() => setIsAddDialogOpen(true)}
                  >
                    Scan QR Code
                  </Button>
                </Grid>
              </Grid>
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
                    disabled={
                      !stockLocation ||
                      !!scannedDataCopy ||
                      isProcessingItem ||
                      isUploadingImage ||
                      isMiscOutSubmitted ||
                      (isWarehouse && isMainStockLocation)
                    }
                    getOptionLabel={option => option.productCode || ''}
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
                    disabled={
                      !stockLocation ||
                      !!scannedDataCopy ||
                      isProcessingItem ||
                      isUploadingImage ||
                      isMiscOutSubmitted ||
                      (isWarehouse && isMainStockLocation)
                    }
                    getOptionLabel={option => option.productName || ''}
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
                            required: 'This is required',
                            validate: (val: number | '') => (val || 0) > 0
                          }
                        }
                      : {})}
                    render={({ field: { onChange, ...rest } }) => (
                      <NumericFormat
                        {...rest}
                        label='Misc Out Qty'
                        fullWidth
                        customInput={TextField}
                        thousandSeparator=','
                        allowNegative={false}
                        decimalScale={2}
                        onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                        error={Boolean(errors?.qtyReceiving)}
                        disabled={!isProcessingItemSuccess || isSubmittingMiscOut || isMiscOutSubmitted}
                        helperText={
                          errors.qtyReceiving?.type === 'validate'
                            ? 'Value must be greater than zero'
                            : errors.qtyReceiving?.message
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
                        disabled={
                          !!scannedDataCopy || !item || isProcessingItem || isUploadingImage || isMiscOutSubmitted
                        }
                        getOptionLabel={option => option.unitOfMeasureName || ''}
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
                render={({ field: { onChange, value, ...rest } }) => (
                  <NumericFormat
                    {...rest}
                    disabled
                    fullWidth
                    value={value}
                    label='Price Unit'
                    customInput={TextField}
                    thousandSeparator=','
                    allowNegative={false}
                    decimalScale={2}
                    onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                    error={Boolean(errors?.priceUnit)}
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
                  control={control}
                  name='expiredDate'
                  defaultValue={null}
                  rules={{
                    required: {
                      value: !!processItemResponse?.data.isHasExpiredDate && !!warehouse?.isMaintainExpiredDate,
                      message: 'This is required'
                    }
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      options={processItemResponse?.data.productInventoryList || []}
                      disabled={
                        !!scannedDataCopy ||
                        !isProcessingItemSuccess ||
                        isProcessingItem ||
                        isUploadingImage ||
                        isMiscOutSubmitted ||
                        !processItemResponse?.data.isHasExpiredDate
                      }
                      getOptionLabel={option => {
                        return option.expiredDate ? dayjs(option.expiredDate).format('DD MMM YYYY') : ''
                      }}
                      isOptionEqualToValue={(option, value) => option.productInventoryId === value.productInventoryId}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Expired Date'
                          placeholder='Enter Expired Date'
                          error={!!errors.expiredDate}
                          helperText={renderExpiredDateHelperTextMessage(
                            errors,
                            processItemResponse?.data.isHasExpiredDate,
                            scannedDataCopy
                          )}
                        />
                      )}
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
                    disabled={!isProcessingItemSuccess || isUploadingImage || isSubmittingMiscOut || isMiscOutSubmitted}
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
              <Controller
                control={control}
                name='notes'
                defaultValue=''
                rules={{
                  maxLength: {
                    value: 200,
                    message: 'Can not more than 200 characters'
                  }
                }}
                render={({ field }) => {
                  return (
                    <TextField
                      {...field}
                      fullWidth
                      multiline
                      rows={4}
                      label='Notes'
                      error={!!errors.notes}
                      helperText={errors.notes?.message}
                      onChange={e => field.onChange(e.target.value.replace(/(\n)+/gim, ''))}
                      disabled={
                        !isProcessingItemSuccess || isUploadingImage || isSubmittingMiscOut || isMiscOutSubmitted
                      }
                    />
                  )
                }}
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
                disabled={!isProcessingItemSuccess || isUploadingImage || isSubmittingMiscOut || isMiscOutSubmitted}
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
            {isMiscOutSubmitted ? 'Back' : 'Cancel'}
          </LoadingButton>
          <LoadingButton
            size='large'
            variant='contained'
            loading={isUploadingImage || isSubmittingMiscOut}
            disabled={!isProcessingItemSuccess || isMiscOutSubmitted}
            onClick={handleSubmit(showConfirmationModal)}
          >
            Submit
          </LoadingButton>
        </CardActions>
        <SubmitConfirmationModal
          open={isSubmitConfirmationModalOpen}
          onClose={() => setIsSubmitConfirmationModalOpen(false)}
          isConfirmButtonLoading={isUploadingImage || isSubmittingMiscOut}
          isConfirmButtonDisabled={!isProcessingItemSuccess || isMiscOutSubmitted}
          onConfirmButtonClick={handleSubmit(onSubmit)}
        />
      </Card>
      <ScanBasketCodeModal
        open={isAddDialogOpen}
        warehouseId={stockLocation?.warehouseId ?? null}
        onClose={() => setIsAddDialogOpen(false)}
        onSuccessSubmit={() => {}}
      />
    </Stack>
  )
}

export default MiscOutAddPage
