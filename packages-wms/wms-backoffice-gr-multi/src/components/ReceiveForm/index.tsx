/** React Imports */
import React, { useState } from 'react'

/** Mui Imports */
import { TableCell, TableRow, TextField, Typography, FormHelperText, Box, Autocomplete } from '@mui/material'
import { PrintOutlined, CloseOutlined, SaveOutlined } from '@mui/icons-material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'

/** Third Imports */
import get from 'lodash/get'
import dayjs from 'dayjs'
import { Controller, useFormContext, useFieldArray, FieldErrors, useForm, useController } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

/** Custom Componentes Imports */
import { Webcam, ModalInformation } from 'src/components'
import { srcToFile } from 'src/utils'

/** Types Imports */
import { IForm, TListTransferUom, TSubFormValues } from 'src/types'

interface IProps {
  key: string
  persona?: string
  parentIndex: number
  childIndex: number
  removeParent: (_index: number) => void
  onSubmit: (_data: IForm) => void
  totalDataFields: number
  isHasExpired: boolean
  showModal: () => void
  openModal: boolean
  onToggleModal: () => void
  isLoading: boolean
  availableOptionReceive: TListTransferUom[]
  statusForDisabled: boolean
  isMaintainExpiredDate: boolean
  onPrint: () => void
}

const ReceiveForm = (props: IProps) => {
  /** Params */
  const {
    key,
    persona,
    parentIndex,
    childIndex,
    removeParent,
    onSubmit,
    totalDataFields,
    isHasExpired,
    onToggleModal,
    openModal,
    showModal,
    isLoading,
    availableOptionReceive,
    statusForDisabled,
    isMaintainExpiredDate,
    onPrint
  } = props

  /** Vars */
  const isWarehouseAccount = persona === 'WAREHOUSE'

  /** States */
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)

  /** Stores */
  const {
    control,
    formState: { errors },
    watch,
    getValues,
    clearErrors
  } = useFormContext<IForm>()

  const { fields, append, remove } = useFieldArray({
    control,
    name: `productList.${parentIndex}.savedProducts.${childIndex}.documents`,
    rules: { required: true }
  })

  const [isSubmitted, productType, unitOfMeasure] = watch([
    `productList.${parentIndex}.savedProducts.${childIndex}.isSubmitted`,
    `productList.${parentIndex}.productType`,
    `productList.${parentIndex}.savedProducts.${childIndex}.receiveUom.unitOfMeasure`
  ])

  const subUseFormMethods = useForm<TSubFormValues>({
    defaultValues: {
      qtyReceive: null,
      basket: null,
      expiredDate: null,
      receiveUom: null,
      documents: []
    }
  })

  const subFormErrors = subUseFormMethods.formState.errors

  const documentsField = useController({
    control: subUseFormMethods.control,
    name: 'documents',
    rules: {
      required: true,
      validate: val => !!val.length
    }
  })
  const qtyReceiveField = useController({
    control: subUseFormMethods.control,
    name: 'qtyReceive',
    defaultValue: null,
    rules: {
      required: 'This is required',
      validate: val => Number(val) > 0
    }
  })
  const qtyBasketField = useController({
    control: subUseFormMethods.control,
    name: 'basket',
    defaultValue: null,
    rules: {
      required: {
        value: isWarehouseAccount && productType.toLocaleUpperCase() === 'INVENTORY',
        message: 'This Is Required'
      }
    }
  })
  const expiredDateField = useController({
    control: subUseFormMethods.control,
    name: 'expiredDate',
    defaultValue: null,
    rules: { required: isHasExpired }
  })
  const receiveUomField = useController({
    control: subUseFormMethods.control,
    name: 'receiveUom',
    defaultValue: null,
    rules: { required: { value: !isSubmitted, message: 'This Field is Required' } }
  })

  /* Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `GoodsReceive_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
    documentsField.field.onChange([{ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null }])
  }

  const renderErrorMessage = (errors: FieldErrors<IForm>) => {
    if (
      errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.qtyReceive?.type === 'validate' ||
      subFormErrors.qtyReceive?.type === 'validate'
    )
      return 'Value must be greater than zero'
    return (
      errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.qtyReceive?.message ||
      subFormErrors.qtyReceive?.message
    )
  }

  const renderErrorMessageBasket = (errors: FieldErrors<IForm>) => {
    if (
      errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.basket?.type === 'validate' ||
      subFormErrors.basket?.type === 'validate'
    )
      return 'Value must be greater than zero'
    return (
      errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.basket?.message ||
      subFormErrors.qtyReceive?.message
    )
  }

  return (
    <React.Fragment>
      <TableRow key={key}>
        <TableCell width={200}>
          <Webcam
            imageSrcs={fields.length ? fields.map(field => field.src) : []}
            onCapture={handlePhotoCapture}
            onDelete={idx => {
              remove(idx)
              documentsField.field.onChange([])
            }}
            multiple={false}
            disabled={isSubmitted || statusForDisabled}
          />
          {errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.documents || subFormErrors.documents ? (
            <Typography fontSize='small' color='error'>
              Please upload an image
            </Typography>
          ) : null}
        </TableCell>
        <TableCell>
          <Controller
            control={control}
            name={`productList.${parentIndex}.savedProducts.${childIndex}.qtyReceive`}
            defaultValue={null}
            rules={{
              required: {
                value: true,
                message: 'This Is Required'
              },
              validate: val => Number(val) > 0
            }}
            render={({ field: { onChange, ...rest } }) => (
              <NumericFormat
                {...rest}
                fullWidth
                disabled={isSubmitted || statusForDisabled}
                size='small'
                className='form-control'
                customInput={TextField}
                thousandSeparator=','
                allowNegative={false}
                decimalScale={4}
                onValueChange={({ floatValue }) => {
                  onChange(floatValue)
                  qtyReceiveField.field.onChange(floatValue)
                  clearErrors(`productList.${parentIndex}.savedProducts.${childIndex}.qtyReceive`)
                }}
                error={Boolean(
                  errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.qtyReceive ||
                    !!subFormErrors.qtyReceive
                )}
                helperText={renderErrorMessage(errors)}
              />
            )}
          />
        </TableCell>
        {isMaintainExpiredDate ? (
          <TableCell>
            {isHasExpired ? (
              <Controller
                name={`productList.${parentIndex}.savedProducts.${childIndex}.expiredDate`}
                control={control}
                rules={{ required: isHasExpired }}
                render={({ field: { value, onChange } }) => (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      open={isOpenDatePicker}
                      onOpen={() => setOpenDatePicker(true)}
                      onClose={() => setOpenDatePicker(false)}
                      label='Expired Date'
                      value={value ?? ''}
                      onChange={value => {
                        onChange(value)
                        expiredDateField.field.onChange(value)
                      }}
                      disabled={isSubmitted || statusForDisabled}
                      inputFormat='DD MMM YYYY'
                      disableMaskedInput
                      disablePast
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          disabled={isSubmitted || statusForDisabled}
                          onMouseDown={e => {
                            setOpenDatePicker(true)
                            e.preventDefault()
                          }}
                          error={Boolean(
                            get(errors, `productList.${parentIndex}.savedProducts.${childIndex}.expiredDate`, null) ||
                              !!subFormErrors.expiredDate
                          )}
                          helperText={
                            get(errors, `productList.${parentIndex}.savedProducts.${childIndex}.expiredDate`, null) ||
                            subFormErrors.expiredDate
                              ? 'This Field is required.'
                              : ''
                          }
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
            ) : (
              <FormHelperText>-</FormHelperText>
            )}
          </TableCell>
        ) : null}

        <TableCell width={280}>
          {!isSubmitted ? (
            <Controller
              control={control}
              name={`productList.${parentIndex}.savedProducts.${childIndex}.receiveUom`}
              rules={{ required: { message: 'This Field is required', value: true } }}
              render={({ field: { onChange, ...rest } }) => (
                <Autocomplete
                  {...rest}
                  options={availableOptionReceive}
                  getOptionLabel={(option: TListTransferUom) => option.unitOfMeasure || ''}
                  isOptionEqualToValue={(option, value) => option.productId === value.productId}
                  onChange={(_, value) => {
                    onChange(value)
                    receiveUomField.field.onChange(value)
                  }}
                  disabled={statusForDisabled}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      fullWidth
                      className='form-control'
                      error={
                        Boolean(
                          get(errors, `productList.${parentIndex}.savedProducts.${childIndex}.receiveUom`, null)
                        ) || Boolean(subFormErrors.receiveUom)
                      }
                      helperText={
                        get(errors, `productList.${parentIndex}.savedProducts.${childIndex}.receiveUom`, null) ||
                        subFormErrors.receiveUom
                          ? 'This Field is required.'
                          : ''
                      }
                    />
                  )}
                />
              )}
            />
          ) : (
            <>
              <TextField size='small' fullWidth value={unitOfMeasure} disabled />
            </>
          )}
        </TableCell>
        {isWarehouseAccount && productType.toLocaleUpperCase() === 'INVENTORY' ? (
          <TableCell>
            <Controller
              control={control}
              name={`productList.${parentIndex}.savedProducts.${childIndex}.basket`}
              defaultValue={null}
              rules={{
                required: {
                  value: isWarehouseAccount && productType.toLocaleUpperCase() === 'INVENTORY',
                  message: 'This Is Required'
                },
                validate: val => Number(val) > 0
              }}
              render={({ field: { onChange, ...rest } }) => (
                <NumericFormat
                  {...rest}
                  fullWidth
                  size='small'
                  disabled={isSubmitted || statusForDisabled}
                  className='form-control'
                  customInput={TextField}
                  thousandSeparator=','
                  allowNegative={false}
                  decimalScale={4}
                  onValueChange={({ floatValue }) => {
                    onChange(floatValue)
                    qtyBasketField.field.onChange(floatValue)
                  }}
                  error={
                    Boolean(errors.productList?.[parentIndex]?.savedProducts?.[childIndex]?.basket) ||
                    !!subFormErrors.basket
                  }
                  helperText={renderErrorMessageBasket(errors)}
                />
              )}
            />
          </TableCell>
        ) : null}
        <TableCell>
          <Box
            {...(totalDataFields > 1
              ? { sx: { display: 'flex', flexDirection: 'row', gap: 3, alignItems: 'center', justifyItems: 'center' } }
              : {})}
          >
            {isWarehouseAccount ? (
              <LoadingButton
                variant='outlined'
                fullWidth
                color='secondary'
                onClick={isSubmitted ? onPrint : subUseFormMethods.handleSubmit(showModal)}
                sx={{ alignSelf: 'center' }}
                disabled={isSubmitted && productType.toLocaleUpperCase() !== 'INVENTORY'}
              >
                <PrintOutlined
                  color={isSubmitted && productType.toLocaleUpperCase() !== 'INVENTORY' ? 'secondary' : 'primary'}
                />
              </LoadingButton>
            ) : (
              <LoadingButton
                variant='outlined'
                fullWidth
                color='secondary'
                onClick={subUseFormMethods.handleSubmit(showModal)}
                sx={{ alignSelf: 'center' }}
                disabled={isSubmitted}
              >
                <SaveOutlined color={isSubmitted ? 'secondary' : 'primary'} />
              </LoadingButton>
            )}
            {totalDataFields > 1 && !isSubmitted && (
              <LoadingButton variant='outlined' fullWidth color='secondary' onClick={() => removeParent(childIndex)}>
                <CloseOutlined color='error' />
              </LoadingButton>
            )}
          </Box>
        </TableCell>
      </TableRow>
      <ModalInformation
        onClickOk={() => onSubmit(getValues())}
        toggle={onToggleModal}
        openModal={openModal}
        isLoading={isLoading}
        isWarehouseAccount={isWarehouseAccount}
      />
    </React.Fragment>
  )
}

export default ReceiveForm
