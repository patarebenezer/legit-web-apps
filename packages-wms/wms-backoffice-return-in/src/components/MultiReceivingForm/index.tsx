/* React Imports */
import React, { useRef, useState, useEffect } from 'react'

/* MUI Imports */
import { Autocomplete, Box, Grid, IconButton, InputAdornment, TextField, Typography } from '@mui/material'

/* Icon Imports */
import { Delete, PrintOutlined, SaveOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { LoadingButton } from '@mui/lab'
import { NumericFormat } from 'react-number-format'
import { useReactToPrint } from 'react-to-print'
import { srcToFile, uploadAll } from 'src/utils'
import { BasketComponentToPrintTempInventory, Webcam } from 'src/components'
import { Controller, useController, useFieldArray, useForm, useFormContext } from 'react-hook-form'
import { useGetTempInventoryQr, useImageUploader, useReturnInContext, useSaveTemp } from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'
import type { TRegisterReturnInFormInputWithAdjustableExpiredDate } from 'src/types'

const MultiReceivingForm: React.FC<IProps> = props => {
  const { parentIndex, options, disabled: disabledProps = false, showDeleteButton, onDeleteButtonClick } = props

  /* Refs */
  const basketComponentRef = useRef(null)

  /* States */
  const [isPrinting, setIsPrinting] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  /* Mutations */
  const { mutateAsync: uploadImage } = useImageUploader()
  const { mutateAsync: saveTemp } = useSaveTemp()
  const { mutateAsync: fetchQrCode, data: inventoryQr } = useGetTempInventoryQr()

  /* Hooks */
  const { returnInDetail, selectedProduct } = useReturnInContext()
  const isWarehouse = returnInDetail?.persona === 'WAREHOUSE'

  const {
    control,
    setValue,
    getValues,
    setError,
    watch,
    formState: { errors }
  } = useFormContext<TRegisterReturnInFormInputWithAdjustableExpiredDate>()

  const [transferReturnInventoryTempId, expiredDate] = watch([
    `receiving.${parentIndex}.transferReturnInventoryTempId`,
    `receiving.${parentIndex}.expiredDate`
  ])

  const { fields, append, remove } = useFieldArray({
    control,
    name: `receiving.${parentIndex}.documents`,
    rules: { required: true, minLength: 1 },
    shouldUnregister: true
  })

  const subFormMethods = useForm<TRegisterReturnInFormInputWithAdjustableExpiredDate['receiving'][number]>({
    defaultValues: {
      qtyReceived: '',
      qtyBasket: '',
      expiredDate: null,
      documents: []
    }
  })

  const documentsSubFormField = useController({
    control: subFormMethods.control,
    name: 'documents',
    rules: {
      required: true,
      validate: val => val?.length > 0
    }
  })

  const qtyReceivedSubFormField = useController({
    control: subFormMethods.control,
    name: 'qtyReceived',
    rules: {
      required: 'This is required',
      max: {
        value:
          expiredDate && (expiredDate.qty ?? 0) < (selectedProduct?.qtyReturn ?? 0)
            ? expiredDate.qty ?? 0
            : selectedProduct?.qtyReturn ?? 0,
        message:
          expiredDate && (expiredDate.qty ?? 0) < (selectedProduct?.qtyReturn ?? 0)
            ? `Cannot exceed return qty for this expired date (${expiredDate.qty} items)`
            : 'Cannot exceed return qty'
      },
      validate: (val?: string | number) => (val ? Number(val) > 0 : false)
    }
  })

  const expiredDateSubFormField = useController({
    control: subFormMethods.control,
    name: 'expiredDate',
    rules: {
      required: {
        value: !!selectedProduct?.isHasExpiredDate,
        message: 'This is required'
      }
    }
  })

  const qtyBasketSubFormField = useController({
    control: subFormMethods.control,
    name: 'qtyBasket',
    rules: {
      required: {
        value: isWarehouse,
        message: 'This is required'
      },
      validate: (val?: string | number) => (val ? Number(val) > 0 : false)
    }
  })

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `RETURNIN_${returnInDetail?.data.transferReturnCode}_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
    documentsSubFormField.field.onChange([{ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null }])
  }

  const onSubmit = async (formValues: TRegisterReturnInFormInputWithAdjustableExpiredDate['receiving'][number]) => {
    try {
      const totalSubmittedQtyReceived = getValues('receiving').reduce((total, receivingData) => {
        if (!receivingData.transferReturnInventoryTempId) return total

        return total + Number(receivingData.qtyReceived)
      }, 0)
      const remainingItemQty = (selectedProduct?.qtyReturn ?? 0) - totalSubmittedQtyReceived

      if (Number(formValues.qtyReceived) > remainingItemQty) {
        setError(`receiving.${parentIndex}.qtyReceived`, {
          type: 'max',
          message: `Can not exceed remaining item qty (${remainingItemQty} item left)`
        })
        return
      }

      setIsSaving(true)
      const documents = await uploadAll({ documents: formValues.documents, uploadFunc: uploadImage })

      const response = await saveTemp({
        tempList: [
          {
            transferInInventoryId: selectedProduct?.transferInInventoryId ?? '',
            transferReturnId: returnInDetail?.data.transferReturnId ?? '',
            productInventoryId: selectedProduct?.isHasExpiredDate
              ? formValues.expiredDate?.productInventoryId ?? ''
              : selectedProduct?.productInventoryId ?? '',
            masterProductId: Number(selectedProduct?.masterProductId),
            qtyBucket: Number(formValues.qtyBasket),
            qtyReceived: Number(formValues.qtyReceived),
            qtyNotReceived: 0,
            documents
          }
        ]
      })
      setValue(`receiving.${parentIndex}.transferReturnInventoryTempId`, response.data[0].transferReturnInventoryTempId)
    } catch (error) {
      // nothing
    } finally {
      setIsSaving(false)
    }
  }

  const onPrintButtonClick = async () => {
    try {
      setIsPrinting(true)
      await fetchQrCode(transferReturnInventoryTempId ?? '')
      setTimeout(() => {
        handleBasketPrint()
        setIsPrinting(false)
      }, 1000)
    } catch (err) {
      setIsPrinting(false)
    }
  }

  /* Variables */
  const disabled = disabledProps || !!transferReturnInventoryTempId || isSaving
  const mainFormErrors = errors.receiving?.[parentIndex]
  const subFormErrors = subFormMethods.formState.errors

  /* Effects */
  useEffect(() => {
    subFormMethods.reset({
      transferReturnInventoryTempId: getValues(`receiving.${parentIndex}.transferReturnInventoryTempId`),
      documents: getValues(`receiving.${parentIndex}.documents`),
      qtyReceived: getValues(`receiving.${parentIndex}.qtyReceived`),
      qtyBasket: getValues(`receiving.${parentIndex}.qtyBasket`) ?? '',
      expiredDate: getValues(`receiving.${parentIndex}.expiredDate`) ?? null
    })
  }, [getValues, subFormMethods, parentIndex])

  return (
    <Box sx={{ p: 5, borderWidth: '2px', borderStyle: 'solid', borderColor: 'divider', borderRadius: '10px' }}>
      <Grid container spacing={5} sx={{ alignItems: 'center' }}>
        <Grid item xs>
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            <Grid item xs={12}>
              <Webcam
                imageSrcs={fields.map(field => field.src)}
                onCapture={handlePhotoCapture}
                onDelete={idx => {
                  remove(idx)
                  documentsSubFormField.field.onChange([])
                }}
                multiple={false}
                disabled={disabled}
              />
              {!!mainFormErrors?.documents || !!subFormErrors.documents ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </Grid>
            <Grid item xs={12} md>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Controller
                  control={control}
                  name={`receiving.${parentIndex}.qtyReceived`}
                  defaultValue=''
                  rules={{
                    required: 'This is required',
                    max: {
                      value:
                        expiredDate && (expiredDate.qty ?? 0) < (selectedProduct?.qtyReturn ?? 0)
                          ? expiredDate.qty ?? 0
                          : selectedProduct?.qtyReturn ?? 0,
                      message:
                        expiredDate && (expiredDate.qty ?? 0) < (selectedProduct?.qtyReturn ?? 0)
                          ? `Cannot exceed return qty for this expired date (${expiredDate.qty} items)`
                          : 'Cannot exceed return qty'
                    },
                    validate: (val?: string | number) => (val ? Number(val) > 0 : false)
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Receive Qty'
                      fullWidth
                      customInput={TextField}
                      thousandSeparator=','
                      allowNegative={false}
                      decimalScale={2}
                      disabled={disabled}
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue ?? '')
                        qtyReceivedSubFormField.field.onChange(floatValue ?? '')
                      }}
                      error={!!mainFormErrors?.qtyReceived || !!subFormErrors.qtyReceived}
                      helperText={
                        mainFormErrors?.qtyReceived?.type === 'validate' ||
                        subFormErrors.qtyReceived?.type === 'validate'
                          ? 'Value must be greater than zero'
                          : mainFormErrors?.qtyReceived?.message || subFormErrors.qtyReceived?.message
                      }
                      {...(selectedProduct
                        ? {
                            InputProps: {
                              endAdornment: (
                                <InputAdornment position='end'>{selectedProduct.unitOfMeasure || '-'}</InputAdornment>
                              )
                            }
                          }
                        : {})}
                    />
                  )}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md>
              <Controller
                control={control}
                name={`receiving.${parentIndex}.expiredDate`}
                defaultValue={null}
                rules={{
                  required: {
                    value: !!selectedProduct?.isHasExpiredDate,
                    message: 'This is required'
                  }
                }}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    fullWidth
                    autoHighlight
                    options={options}
                    disabled={disabled}
                    getOptionLabel={option => {
                      return option.expiredDate ? dayjs(option.expiredDate).format('DD MMM YYYY') : ''
                    }}
                    isOptionEqualToValue={(option, value) => option.productInventoryId === value.productInventoryId}
                    onChange={(_, value) => {
                      onChange(value)
                      expiredDateSubFormField.field.onChange(value)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Expired Date'
                        placeholder='Enter Expired Date'
                        error={!!mainFormErrors?.expiredDate || !!subFormErrors.expiredDate}
                        helperText={
                          selectedProduct?.isHasExpiredDate
                            ? mainFormErrors?.expiredDate?.message || subFormErrors.expiredDate?.message
                            : "This item doesn't need expired date"
                        }
                      />
                    )}
                  />
                )}
              />
            </Grid>
            {isWarehouse ? (
              <>
                <Grid item xs={12} md>
                  <Controller
                    control={control}
                    name={`receiving.${parentIndex}.qtyBasket`}
                    defaultValue=''
                    rules={{
                      required: {
                        value: isWarehouse,
                        message: 'This is required'
                      },
                      validate: (val?: string | number) => (val ? Number(val) > 0 : false)
                    }}
                    render={({ field: { onChange, ...rest } }) => (
                      <NumericFormat
                        {...rest}
                        label='Basket Qty'
                        fullWidth
                        customInput={TextField}
                        thousandSeparator=','
                        allowNegative={false}
                        decimalScale={0}
                        disabled={disabled}
                        onValueChange={({ floatValue }) => {
                          onChange(floatValue ?? '')
                          qtyBasketSubFormField.field.onChange(floatValue ?? '')
                        }}
                        error={!!mainFormErrors?.qtyBasket || !!subFormErrors.qtyBasket}
                        helperText={
                          mainFormErrors?.qtyBasket?.type === 'validate' || subFormErrors.qtyBasket?.type === 'validate'
                            ? 'Value must be greater than zero'
                            : mainFormErrors?.qtyBasket?.message || subFormErrors.qtyBasket?.message
                        }
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md>
                  <LoadingButton
                    fullWidth
                    variant='outlined'
                    size='large'
                    loading={isSaving || isPrinting}
                    startIcon={disabled ? <PrintOutlined /> : <SaveOutlined />}
                    onClick={disabled ? onPrintButtonClick : subFormMethods.handleSubmit(onSubmit)}
                  >
                    {disabled ? 'Print' : 'Save and print'}
                  </LoadingButton>
                </Grid>
              </>
            ) : null}
          </Grid>
        </Grid>
        {showDeleteButton && !disabled ? (
          <Grid item xs={12} md='auto'>
            <IconButton onClick={() => onDeleteButtonClick(parentIndex)}>
              <Delete />
            </IconButton>
          </Grid>
        ) : (
          false
        )}
      </Grid>
      <BasketComponentToPrintTempInventory
        ref={basketComponentRef}
        transferReturnCode={returnInDetail?.data.transferReturnCode ?? ''}
        qtyBasket={getValues(`receiving.${parentIndex}.qtyBasket`) || 0}
        qrCode={inventoryQr?.data.qrCode ?? ''}
        basketCode={inventoryQr?.data.basketCode ?? ''}
        expiredDate={getValues(`receiving.${parentIndex}.expiredDate`)?.expiredDate ?? ''}
        productCode={selectedProduct?.productCode ?? ''}
        productName={selectedProduct?.productName ?? ''}
        unitOfMeasure={selectedProduct?.unitOfMeasure ?? ''}
      />
    </Box>
  )
}

export default MultiReceivingForm
