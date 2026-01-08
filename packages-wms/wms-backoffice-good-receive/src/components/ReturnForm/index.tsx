/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Box, Grid, Stack, Autocomplete, IconButton, TextField, InputAdornment } from '@mui/material'

/* Icon Imports */
import { Delete } from '@mui/icons-material'

/* Third Party Imports */
import { useFormContext, Controller } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { useProductContext } from 'src/hooks'

/* Type Imports */
import type { FieldErrors } from 'react-hook-form'
import type { IProps } from './types'
import type { IListReason, IPropsReturnGoodsReceiveFormInput } from 'src/types'

const ReturnForm: React.FC<IProps> = props => {
  const {
    field,
    canManage,
    disabled = false,
    parentIndex,
    options,
    initialSelectedOptions,
    onSelectOption,
    onUnselectOption,
    removeParent
  } = props

  /* Hooks */
  const { selectedProduct } = useProductContext()
  const {
    control,
    watch,
    clearErrors,
    formState: { errors }
  } = useFormContext<IPropsReturnGoodsReceiveFormInput>()

  const reason = watch(`returnList.${parentIndex}.reason`)

  /* Render Functions */
  const renderErrorMessage = (errors: FieldErrors<IPropsReturnGoodsReceiveFormInput>, parentIndex: number) => {
    if (errors.returnList?.message) return errors.returnList.message
    if (errors.returnList?.[parentIndex]?.qtyReturn?.type === 'validate') return 'Value must be greater than zero'
    return errors.returnList?.[parentIndex]?.qtyReturn?.message || ''
  }

  /* Effects */
  useEffect(() => {
    return () => {
      if (reason) onUnselectOption(reason.name)
    }
  }, [reason, onUnselectOption])

  return (
    <Box sx={{ border: '2px solid rgba(76, 78, 100, 0.22)', borderRadius: '10px', p: 5, mb: 6 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Controller
            control={control}
            name={`returnList.${parentIndex}.qtyReturn`}
            defaultValue=''
            rules={{
              required: 'This is required',
              validate: val => Number(val) > 0,
              ...(field.qtyReturn == null
                ? {}
                : {
                    min: {
                      value: field.qtyReturn,
                      message: "Can't less than existing return"
                    }
                  })
            }}
            render={({ field: { onChange, ...rest } }) => (
              <NumericFormat
                {...rest}
                label='Return'
                fullWidth
                customInput={TextField}
                thousandSeparator=','
                allowNegative={false}
                decimalScale={2}
                disabled={!canManage || disabled}
                onValueChange={({ floatValue }) => {
                  onChange(floatValue ?? '')
                  clearErrors('returnList')
                }}
                error={Boolean(errors.returnList?.[parentIndex]?.qtyReturn || errors.returnList)}
                helperText={renderErrorMessage(errors, parentIndex)}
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
        <Grid item xs={12} md={6}>
          <Stack direction='row' alignItems='center' spacing={2}>
            <Controller
              control={control}
              name={`returnList.${parentIndex}.reason`}
              defaultValue={null}
              rules={{ required: true }}
              render={({ field: { onChange, value: currentValue, ...rest } }) => (
                <>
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
                      !canManage ||
                      disabled ||
                      Boolean(currentValue ? initialSelectedOptions?.includes(currentValue.name) : false)
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Reason'
                        error={Boolean(errors.returnList?.[parentIndex]?.reason)}
                        helperText={errors.returnList?.[parentIndex]?.reason ? 'This is required' : ''}
                      />
                    )}
                  />
                  {canManage && !disabled ? (
                    <IconButton
                      size='large'
                      color='error'
                      disabled={currentValue ? Boolean(initialSelectedOptions?.includes(currentValue.name)) : false}
                      onClick={() => {
                        currentValue && onUnselectOption(currentValue.name)
                        removeParent(parentIndex)
                      }}
                    >
                      <Delete />
                    </IconButton>
                  ) : null}
                </>
              )}
            />
          </Stack>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ReturnForm
