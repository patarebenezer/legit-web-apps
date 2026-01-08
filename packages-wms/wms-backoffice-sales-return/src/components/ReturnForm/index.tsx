/* React Imports */
import React from 'react'

/* MUI Imports */
import { Box, Grid, Stack, Autocomplete, IconButton, TextField, Typography } from '@mui/material'

/* Icon Imports */
import { Delete } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { useFormContext, useFieldArray, Controller, FieldErrors } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { Webcam } from 'src/components'
import { srcToFile } from 'src/utils'

/* Type Imports */
import type { IProps } from './types'
import type { IListReason, IForm } from 'src/types'

const ReturnForm: React.FC<IProps> = props => {
  const { parentIndex, options, onSelectOption, onUnselectOption, removeParent } = props

  /* Hooks */
  const {
    control,
    formState: { errors },
    getValues
  } = useFormContext<IForm>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: `returnList.${parentIndex}.documents`,
    rules: { required: true, minLength: 1 }
  })

  /* Functions */
  const handlePhotoCapture = async (imageSrc: string) => {
    const fileName = `SalesOrderReturn_${dayjs()
      .format()
      .replace(/[^0-9]/gi, '')}.jpg`
    const fileObj = await srcToFile(imageSrc, fileName)
    append({ src: imageSrc, file: fileObj, isAlreadyUploaded: false, imageId: null })
  }

  const renderErrorMessage = (errors: FieldErrors<IForm>, parentIndex: number) => {
    if (errors.returnList?.message) return errors.returnList.message
    if (errors.returnList?.[parentIndex]?.qty?.type === 'validate') return 'Value must be greater than zero'
    return errors.returnList?.[parentIndex]?.qty?.message || ''
  }

  return (
    <Box
      sx={{ border: '2px solid rgba(76, 78, 100, 0.22)', borderRadius: '10px', p: 5, mb: 6, backgroundColor: 'white' }}
    >
      <Webcam
        imageSrcs={fields.length ? fields.map(field => field.src) : []}
        onCapture={handlePhotoCapture}
        onDelete={idx => remove(idx)}
        multiple={false}
      />
      {errors.returnList?.[parentIndex]?.documents ? (
        <Typography fontSize='small' color='error'>
          Please upload an image
        </Typography>
      ) : null}
      <Grid container spacing={4} mt={4}>
        <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Controller
            control={control}
            name={`returnList.${parentIndex}.qty`}
            defaultValue={undefined}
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
                label='Return'
                fullWidth
                className='form-control'
                customInput={TextField}
                thousandSeparator=','
                allowNegative={false}
                decimalScale={2}
                onValueChange={({ floatValue }) => {
                  onChange(floatValue)
                }}
                error={Boolean(errors.returnList?.[parentIndex]?.qty)}
                helperText={renderErrorMessage(errors, parentIndex)}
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
                      currentValue && onUnselectOption(currentValue.name.toUpperCase().replace(/\s/gi, '_'))
                      newValue && onSelectOption(newValue.name.toUpperCase().replace(/\s/gi, '_'))
                    }}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Reason'
                        error={Boolean(errors.returnList?.[parentIndex]?.reason)}
                        helperText={errors.returnList?.[parentIndex]?.reason ? 'This is required' : ''}
                      />
                    )}
                  />
                  <IconButton
                    size='large'
                    color='error'
                    disabled={getValues().returnList[parentIndex].isDoneSubmit}
                    onClick={() => {
                      currentValue && onUnselectOption(currentValue.name.toUpperCase().replace(/\s/gi, '_'))
                      removeParent(parentIndex)
                    }}
                  >
                    <Delete />
                  </IconButton>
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
