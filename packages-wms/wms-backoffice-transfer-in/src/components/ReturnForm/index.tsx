/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Box, Grid, Autocomplete, IconButton, TextField, InputAdornment, Typography } from '@mui/material'

/* Icon Imports */
import { Delete } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { Webcam } from 'src/components'
import { srcToFile } from 'src/utils'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { NumericFormat } from 'react-number-format'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { useTransferInContext } from 'src/hooks'
import { useFormContext, useFieldArray, Controller } from 'react-hook-form'

/* Type Imports */
import type { IProps } from './types'
import type {
  IListReason,
  IPropsRegisterTransferInFormInput,
  IPropsRegisterTransferInFormInputWithAdjustableExpiredDate
} from 'src/types'

const ReturnForm: React.FC<IProps> = props => {
  const {
    useExpiredDateDatepicker = false,
    expiredDate,
    showExpiredDate,
    canManage,
    parentIndex,
    options,
    onSelectOption,
    onUnselectOption,
    removeParent,
    isSuccessRegisterTransferIn
  } = props

  /* States */
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)

  /* Hooks */
  const { transferInDetail, selectedProduct } = useTransferInContext()
  const {
    control,
    getValues,
    formState: { errors }
  } = useFormContext<IPropsRegisterTransferInFormInput | IPropsRegisterTransferInFormInputWithAdjustableExpiredDate>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: `returnList.${parentIndex}.documents`,
    rules: { required: !selectedProduct?.reaccept, minLength: 1 }
  })

  /* Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `TRANSFERIN_${transferInDetail?.data.transferRequestCode}_RETURN_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
  }

  return (
    <Box
      sx={{
        border: '2px solid rgba(76, 78, 100, 0.22)',
        borderRadius: '10px',
        p: 5,
        backgroundColor: 'white',
        '&:not(:first-child)': {
          mt: 6
        }
      }}
    >
      <Grid container spacing={5} sx={{ alignItems: 'center' }}>
        <Grid item xs={12} md>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <Webcam
                imageSrcs={fields.length ? fields.map(field => ({ src: field.src })) : []}
                onCapture={handlePhotoCapture}
                onDelete={idx => remove(idx)}
                multiple={false}
                disabled={!canManage || isSuccessRegisterTransferIn || Boolean(selectedProduct?.transferInInventoryId)}
              />
              {errors.returnList?.[parentIndex]?.documents ? (
                <Typography fontSize='small' color='error'>
                  Please upload an image
                </Typography>
              ) : null}
            </Grid>
            <Grid item xs={12} md>
              <Controller
                control={control}
                name={`returnList.${parentIndex}.qty`}
                defaultValue={undefined}
                rules={{ required: true, validate: val => Number(val) > 0 }}
                render={({ field: { onChange, ...rest } }) => (
                  <NumericFormat
                    {...rest}
                    label='Return Qty'
                    fullWidth
                    className='form-control'
                    customInput={TextField}
                    thousandSeparator=','
                    allowNegative={false}
                    decimalScale={2}
                    disabled={
                      !canManage || isSuccessRegisterTransferIn || Boolean(selectedProduct?.transferInInventoryId)
                    }
                    onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                    error={Boolean(errors.returnList?.[parentIndex]?.qty)}
                    helperText={
                      errors.returnList?.[parentIndex]?.qty
                        ? errors.returnList?.[parentIndex]?.qty?.type === 'validate'
                          ? 'Value must be greater than zero'
                          : 'This is required'
                        : ''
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
            </Grid>
            {showExpiredDate ? (
              <Grid item xs={12} md>
                <TextField
                  fullWidth
                  disabled
                  label='Expired Date'
                  value={expiredDate && expiredDate !== '-' ? dayjs(expiredDate).format('DD MMM YYYY') : '-'}
                  helperText={selectedProduct?.isHasExpiredDate ? undefined : "This item doesn't need expired date"}
                />
              </Grid>
            ) : null}
            {useExpiredDateDatepicker ? (
              <Grid item xs={12} md>
                <Controller
                  control={control}
                  name={`returnList.${parentIndex}.expiredDate`}
                  rules={{
                    required: {
                      value: !!selectedProduct?.isHasExpiredDate,
                      message: 'This is required'
                    }
                  }}
                  render={({ field: { onChange, value, ...rest } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        {...rest}
                        value={value ? dayjs(value) : null}
                        onChange={newValue => onChange(dayjs(newValue).format('YYYY-MM-DD'))}
                        open={selectedProduct?.isHasExpiredDate ? isOpenDatePicker : false}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Expired Date'
                        inputFormat='DD MMM YYYY'
                        disableMaskedInput
                        disablePast
                        disabled={
                          !canManage ||
                          isSuccessRegisterTransferIn ||
                          Boolean(selectedProduct?.transferInInventoryId) ||
                          !selectedProduct?.isHasExpiredDate
                        }
                        renderInput={params => (
                          <TextField
                            {...params}
                            fullWidth
                            onMouseDown={e => {
                              setOpenDatePicker(true)
                              e.preventDefault()
                            }}
                            error={!!errors.returnList?.[parentIndex]?.expiredDate}
                            helperText={
                              !selectedProduct?.isHasExpiredDate
                                ? "This item doesn't need expired date"
                                : errors.returnList?.[parentIndex]?.expiredDate?.message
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
              </Grid>
            ) : null}
            <Grid item xs={12} md>
              <Controller
                control={control}
                name={`returnList.${parentIndex}.reason`}
                defaultValue={null}
                rules={{ required: true }}
                render={({ field: { onChange, value: currentValue, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    value={currentValue}
                    options={options}
                    getOptionLabel={(option: IListReason) => option.name || ''}
                    isOptionEqualToValue={(option, value) => option.code === value.code}
                    onChange={(_, newValue) => {
                      onChange(newValue)
                      currentValue && onUnselectOption(currentValue.name)
                      newValue && onSelectOption(newValue.name)
                    }}
                    fullWidth
                    disabled={
                      !canManage || isSuccessRegisterTransferIn || Boolean(selectedProduct?.transferInInventoryId)
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Return Category'
                        error={Boolean(errors.returnList?.[parentIndex]?.reason)}
                        helperText={errors.returnList?.[parentIndex]?.reason ? 'This is required' : ''}
                      />
                    )}
                  />
                )}
              />
            </Grid>
          </Grid>
        </Grid>
        {!canManage || isSuccessRegisterTransferIn || selectedProduct?.transferInInventoryId ? null : (
          <Grid item xs={12} md='auto' sx={{ textAlign: 'center' }}>
            <IconButton
              size='large'
              color='error'
              onClick={() => {
                const reason = getValues(`returnList.${parentIndex}.reason`)
                if (reason) {
                  onUnselectOption(reason.name)
                }
                removeParent(parentIndex)
              }}
            >
              <Delete />
            </IconButton>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}

export default ReturnForm
