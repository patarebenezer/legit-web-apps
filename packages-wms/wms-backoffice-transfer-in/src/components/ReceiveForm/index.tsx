/** React Imports */
import React, { Fragment, useRef, useState, useEffect } from 'react'

/** Mui Imports */
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { Box, Button, TableCell, TableRow, TextField, Typography } from '@mui/material'

/** Icon Imports */
import { Clear, PrintOutlined, SaveOutlined } from '@mui/icons-material'

/** Third Imports */
import * as Utils from '@backoffice/utils'
import dayjs from 'dayjs'
import { NumericFormat } from 'react-number-format'
import { useReactToPrint } from 'react-to-print'
import { Controller, useFormContext, useFieldArray, useForm, useController } from 'react-hook-form'

/** Custom Componentes Imports */
import { LoadingButton } from '@mui/lab'
import { TempInventoryBasketComponentToPrint, Webcam } from 'src/components'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { formatNumber, srcToFile, uploadAll } from 'src/utils'
import { useGetTempInventoryQr, useImageUploader, useSaveTemp, useTransferInContext } from 'src/hooks'

/** Types Imports */
import type { IProps, TSubFormValues } from './types'
import type { IListSite, IPropsRegisterTransferInFormInputWithAdjustableExpiredDate } from 'src/types'

const ReceiveForm: React.FC<IProps> = props => {
  const { parentIndex, showClearButton, onClearButtonClick } = props

  /* Refs */
  const basketComponentRef = useRef(null)

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { transferOutId, transferInDetail, selectedProduct } = useTransferInContext()

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Variables */
  const isWarehouse = transferInDetail?.persona === 'WAREHOUSE'

  /* States */
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [isPrinting, setIsPrinting] = useState(false)

  /* Mutations */
  const { mutateAsync: uploadImage, isLoading: isUploadingImage } = useImageUploader()
  const { mutateAsync: saveTemp, isLoading: isSaving, isSuccess: isTemporarySaved } = useSaveTemp()
  const { mutateAsync: fetchQrCode, data: inventoryQr } = useGetTempInventoryQr()

  /* Hooks */
  const {
    control,
    watch,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors }
  } = useFormContext<IPropsRegisterTransferInFormInputWithAdjustableExpiredDate>()

  const { fields, append, remove } = useFieldArray({
    control,
    name: `receiving.${parentIndex}.documents`,
    rules: { required: true, minLength: 1 }
  })

  const [isSubmitted, transferInInventoryTempId] = watch([
    `receiving.${parentIndex}.isSubmitted`,
    `receiving.${parentIndex}.transferInInventoryTempId`
  ])

  const subUseFormMethods = useForm<TSubFormValues>({
    defaultValues: {
      documents: [],
      qtyReceived: '',
      qtyBucket: '',
      expiredDate: null
    }
  })

  const documentsField = useController({
    control: subUseFormMethods.control,
    name: 'documents',
    rules: {
      required: true,
      validate: val => !!val.length
    }
  })
  const qtyReceivedField = useController({
    control: subUseFormMethods.control,
    name: 'qtyReceived',
    defaultValue: '',
    rules: {
      required: 'This is required',
      validate: val => Number(val) > 0
    }
  })
  const qtyBucketField = useController({
    control: subUseFormMethods.control,
    name: 'qtyBucket',
    defaultValue: '',
    rules: {
      required: {
        value: isWarehouse,
        message: 'This is required'
      },
      validate: val => Number(val) > 0
    }
  })
  const expiredDateField = useController({
    control: subUseFormMethods.control,
    name: 'expiredDate',
    defaultValue: null,
    rules: {
      required: {
        value: !!selectedProduct?.isHasExpiredDate,
        message: 'This is required'
      }
    }
  })

  /* Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `TRANSFERIN_${transferInDetail?.data.transferRequestCode}_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    const newValue = { src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null }
    append(newValue)
    documentsField.field.onChange([newValue])
  }

  const onSubmit = async (formValues: TSubFormValues) => {
    let totalSubmittedQtyReceived = 0
    let remainingItemQty = 0

    if (selectedProduct?.reaccept) {
      totalSubmittedQtyReceived = getValues('receiving')?.length
        ? getValues('receiving').reduce((total, tempData) => {
            if (!tempData.isSubmitted || !tempData.isReaccepted) return total
            return total + Number(tempData.qtyReceived)
          }, 0)
        : 0
    } else {
      totalSubmittedQtyReceived = getValues('receiving')?.length
        ? getValues('receiving').reduce((total, tempData) => {
            if (!tempData.isSubmitted) return total
            return total + Number(tempData.qtyReceived)
          }, 0)
        : 0
    }

    if (selectedProduct?.reaccept) {
      remainingItemQty = Number(selectedProduct?.qtyOutstanding) - totalSubmittedQtyReceived
    } else {
      remainingItemQty = Number(selectedProduct?.qtyShipped) - totalSubmittedQtyReceived
    }

    if (Number(formValues.qtyReceived) > remainingItemQty) {
      setError(`receiving.${parentIndex}.qtyReceived`, {
        type: 'max',
        message: `Can not exceed remaining item qty (${remainingItemQty} item left)`
      })
      return
    }

    const result = await Promise.all([
      uploadAll({
        documents: formValues.documents,
        uploadFunc: uploadImage
      })
    ])
    if (!result) return Promise.reject('Error Uploading Files')

    try {
      const response = await saveTemp({
        ...(selectedProduct?.productId ? { productId: selectedProduct.productId } : {}),
        productInventoryId: selectedProduct?.productInventoryId ?? '',
        expiredDate: formValues.expiredDate ? dayjs(formValues.expiredDate).format('YYYY-MM-DD') : '',
        sites: selectedSite?.sitesCode,
        transferInInventoryId: selectedProduct?.transferInInventoryId ?? null,
        transferOutId: transferOutId,
        masterProductId: selectedProduct?.masterProductId as number,
        qtyBucket: isWarehouse ? (formValues.qtyBucket as number) : 0,
        qtyReceived: formValues.qtyReceived as number,
        qtyNotReceived: 0,
        documents: result[0],
        returnList: []
      })
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Successfully Save Temp'
        })
      )
      setValue(`receiving.${parentIndex}.transferInInventoryTempId`, response.transferInInventoryTempId)
      setValue(`receiving.${parentIndex}.isReaccepted`, !!selectedProduct?.reaccept)
      setValue(`receiving.${parentIndex}.isSubmitted`, true)
    } catch (error) {
      // nothing
    }
  }

  const onPrintButtonClick = async () => {
    try {
      setIsPrinting(true)
      await fetchQrCode(transferInInventoryTempId ?? '')
      setTimeout(() => {
        handleBasketPrint()
        setIsPrinting(false)
      }, 1000)
    } catch (err) {
      setIsPrinting(false)
    }
  }

  /* Effects */
  useEffect(() => {
    subUseFormMethods.reset({
      documents: getValues(`receiving.${parentIndex}.documents`),
      qtyReceived: getValues(`receiving.${parentIndex}.qtyReceived`),
      qtyBucket: getValues(`receiving.${parentIndex}.qtyBucket`) ?? '',
      expiredDate: getValues(`receiving.${parentIndex}.expiredDate`) ?? null
    })
  }, [getValues, subUseFormMethods, parentIndex])

  /* Variables */
  const mainFormErrors = errors.receiving?.[parentIndex]
  const subFormErrors = subUseFormMethods.formState.errors

  return (
    <Fragment>
      <TableRow sx={{ '&:last-child > td': { borderBottom: 'unset' } }}>
        <TableCell width={200}>
          <Webcam
            enableMiniSize
            disabled={isSubmitted || isUploadingImage || isSaving || isTemporarySaved}
            imageSrcs={fields.length ? fields.map(field => ({ src: field.src })) : []}
            onCapture={handlePhotoCapture}
            onDelete={idx => {
              remove(idx)
              documentsField.field.onChange([])
            }}
            multiple={false}
          />
          {mainFormErrors?.documents || subFormErrors.documents ? (
            <Typography fontSize='small' color='error'>
              Please upload an image
            </Typography>
          ) : null}
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            name={`receiving.${parentIndex}.qtyReceived`}
            defaultValue=''
            rules={{
              required: 'This is required',
              validate: val => Number(val) > 0
            }}
            render={({ field: { onChange, ...rest } }) => (
              <NumericFormat
                {...rest}
                fullWidth
                size='small'
                placeholder='Enter Receive Qty'
                customInput={TextField}
                thousandSeparator=','
                allowNegative={false}
                decimalScale={2}
                disabled={isSubmitted || isUploadingImage || isSaving || isTemporarySaved}
                onValueChange={({ floatValue }) => {
                  const newValue = floatValue ?? ''
                  onChange(newValue)
                  qtyReceivedField.field.onChange(newValue)
                  clearErrors(`receiving.${parentIndex}.qtyReceived`)
                }}
                error={!!mainFormErrors?.qtyReceived || !!subFormErrors.qtyReceived}
                helperText={
                  mainFormErrors?.qtyReceived?.type === 'validate' || subFormErrors.qtyReceived?.type === 'validate'
                    ? 'Value must be greater than zero'
                    : mainFormErrors?.qtyReceived?.message || subFormErrors.qtyReceived?.message
                }
              />
            )}
          />
        </TableCell>
        <TableCell>
          {isSubmitted ? (
            <TextField
              fullWidth
              disabled
              size='small'
              label='Expired Date'
              helperText={selectedProduct?.isHasExpiredDate ? undefined : "This item doesn't need expired date"}
              value={
                getValues(`receiving.${parentIndex}.expiredDate`)
                  ? dayjs(getValues(`receiving.${parentIndex}.expiredDate`)).format('DD MMM YYYY')
                  : '-'
              }
            />
          ) : (
            <Controller
              control={control}
              name={`receiving.${parentIndex}.expiredDate`}
              rules={{
                required: {
                  value: !!selectedProduct?.isHasExpiredDate,
                  message: 'This is required'
                }
              }}
              render={({ field: { onChange, ...rest } }) => (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    {...rest}
                    onChange={value => {
                      onChange(value)
                      expiredDateField.field.onChange(value)
                    }}
                    open={selectedProduct?.isHasExpiredDate ? isOpenDatePicker : false}
                    onOpen={() => setOpenDatePicker(true)}
                    onClose={() => setOpenDatePicker(false)}
                    label='Expired Date'
                    inputFormat='DD MMM YYYY'
                    disableMaskedInput
                    disablePast
                    disabled={
                      isSubmitted ||
                      isUploadingImage ||
                      isSaving ||
                      isTemporarySaved ||
                      !selectedProduct?.isHasExpiredDate
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        fullWidth
                        size='small'
                        onMouseDown={e => {
                          setOpenDatePicker(true)
                          e.preventDefault()
                        }}
                        error={!!mainFormErrors?.expiredDate || !!subFormErrors.expiredDate}
                        helperText={
                          !selectedProduct?.isHasExpiredDate
                            ? "This item doesn't need expired date"
                            : mainFormErrors?.expiredDate?.message || subFormErrors.expiredDate?.message
                        }
                        onKeyDown={event => {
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
          )}
        </TableCell>
        {isWarehouse ? (
          <TableCell>
            <Controller
              control={control}
              name={`receiving.${parentIndex}.qtyBucket`}
              defaultValue=''
              rules={{
                required: {
                  value: isWarehouse,
                  message: 'This is required'
                },
                validate: val => Number(val) > 0
              }}
              render={({ field: { onChange, ...rest } }) => (
                <NumericFormat
                  {...rest}
                  fullWidth
                  size='small'
                  placeholder='Enter Basket Qty'
                  customInput={TextField}
                  thousandSeparator=','
                  allowNegative={false}
                  decimalScale={2}
                  disabled={isSubmitted || isUploadingImage || isSaving || isTemporarySaved}
                  onValueChange={({ floatValue }) => {
                    const newValue = floatValue ?? ''
                    onChange(newValue)
                    qtyBucketField.field.onChange(newValue)
                  }}
                  error={!!mainFormErrors?.qtyBucket || !!subFormErrors.qtyBucket}
                  helperText={
                    mainFormErrors?.qtyBucket?.type === 'validate' || subFormErrors.qtyBucket?.type === 'validate'
                      ? 'Value must be greater than zero'
                      : mainFormErrors?.qtyBucket?.message || subFormErrors.qtyBucket?.message
                  }
                />
              )}
            />
          </TableCell>
        ) : null}
        <TableCell>
          {selectedProduct?.unitPrice == null ? '-' : `Rp. ${formatNumber(selectedProduct.unitPrice)}`}
        </TableCell>
        <TableCell>
          {isSubmitted && !isWarehouse ? (
            <Typography>{'-'}</Typography>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <LoadingButton
                fullWidth
                loading={isUploadingImage || isSaving || isPrinting}
                variant='outlined'
                startIcon={isWarehouse ? <PrintOutlined /> : <SaveOutlined />}
                sx={theme => ({
                  color:
                    isUploadingImage || isSaving || isPrinting ? undefined : `${theme.palette.primary.main} !important`
                })}
                onClick={isSubmitted ? onPrintButtonClick : subUseFormMethods.handleSubmit(onSubmit)}
              >
                {isSubmitted ? 'Print' : `Save${isWarehouse ? ' & Print' : ''}`}
              </LoadingButton>
              {showClearButton && !isSubmitted && !isUploadingImage && !isSaving ? (
                <Button
                  variant='outlined'
                  color='error'
                  sx={theme => ({
                    color: `${theme.palette.error.main} !important`
                  })}
                  onClick={() => onClearButtonClick?.(parentIndex)}
                >
                  <Clear />
                </Button>
              ) : null}
            </Box>
          )}
        </TableCell>
      </TableRow>
      <TempInventoryBasketComponentToPrint
        ref={basketComponentRef}
        transferRequestCode={transferInDetail?.data.transferRequestCode ?? ''}
        qtyBasket={getValues(`receiving.${parentIndex}.qtyBucket`) || 0}
        basketQrCode={inventoryQr?.data.qrCode ?? ''}
        basketCode={inventoryQr?.data.basketCode ?? ''}
        expiredDate={
          getValues(`receiving.${parentIndex}.expiredDate`)
            ? dayjs(getValues(`receiving.${parentIndex}.expiredDate`)).format('YYYY-MM-DD')
            : ''
        }
        productCode={selectedProduct?.productCode ?? ''}
        productName={selectedProduct?.productName ?? ''}
        unitOfMeasure={selectedProduct?.unitOfMeasure ?? ''}
      />
    </Fragment>
  )
}

export default ReceiveForm
