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
import type { IListReason, IForm, TListExpDate } from 'src/types'

const ReturnForm: React.FC<IProps> = props => {
  const {
    parentIndex,
    options,
    removeParent,
    indexSelected,
    dataFields,
    availableOptExpDate,
    isHasExp,
    isMaintainExp
  } = props

  /* Hooks */
  const {
    control,
    formState: { errors },
    setValue
  } = useFormContext<IForm>()
  const { fields, append, remove } = useFieldArray({
    control,
    name: `productList.${indexSelected}.returnList.${parentIndex}.documents`,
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
    if (errors.productList?.[indexSelected]?.returnList?.message)
      return errors.productList?.[indexSelected]?.returnList?.message
    if (errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.qty?.type === 'validate')
      return 'Value must be greater than zero'
    return errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.qty?.message || ''
  }

  return (
    <Box
      sx={{ border: '2px solid rgba(76, 78, 100, 0.22)', borderRadius: '10px', p: 5, mb: 6, backgroundColor: 'white' }}
    >
      <>
        <Webcam
          imageSrcs={fields.length ? fields.map(field => field.src) : []}
          onCapture={handlePhotoCapture}
          onDelete={idx => remove(idx)}
          isDoneSubmit={dataFields[parentIndex].isDoneSubmit}
          isNotYetUploaded={fields.some(el => !el.isAlreadyUploaded)}
          multiple={dataFields[parentIndex].isDoneSubmit}
        />
        {errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.documents ? (
          <Typography fontSize='small' color='error'>
            Please upload an image
          </Typography>
        ) : null}
      </>
      <Grid container spacing={4} mt={4}>
        <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Controller
            control={control}
            name={`productList.${indexSelected}.returnList.${parentIndex}.qty`}
            defaultValue={undefined}
            rules={{
              required: {
                value: true,
                message: 'This Is Required'
              },
              validate: val => Number(val) > 0,
              ...(dataFields[parentIndex].isDoneSubmit
                ? {
                    min: {
                      value: dataFields?.[parentIndex]?.qty as number,
                      message: "Can't less than existing return"
                    }
                  }
                : {})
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
                decimalScale={4}
                onValueChange={({ floatValue }) => {
                  onChange(floatValue)
                  if (dataFields[parentIndex].isDoneSubmit) {
                    if (floatValue !== dataFields[parentIndex].qty) {
                      setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, true)
                    } else if (floatValue === dataFields[parentIndex].qty) {
                      setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, false)
                    }
                  }
                }}
                error={Boolean(errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.qty)}
                helperText={renderErrorMessage(errors, parentIndex)}
              />
            )}
          />
        </Grid>
        {isMaintainExp && isHasExp ? (
          <Grid item xs={12} md={6}>
            <Stack direction='row' alignItems='center' spacing={2}>
              <Controller
                control={control}
                name={`productList.${indexSelected}.returnList.${parentIndex}.expDate`}
                defaultValue={null}
                rules={{ required: isMaintainExp && isHasExp }}
                render={({ field: { onChange, value: currentValue, ...rest } }) => (
                  <>
                    <Autocomplete
                      {...rest}
                      value={currentValue}
                      options={availableOptExpDate}
                      getOptionLabel={(option: TListExpDate) => dayjs(option.expiredDate).format('DD MMM YYYY') || ''}
                      isOptionEqualToValue={(option, value) =>
                        option.goodsReceivePurchaseOrderProductId === value.goodsReceivePurchaseOrderProductId
                      }
                      onChange={(_, newValue) => {
                        if (dataFields[parentIndex].isDoneSubmit) {
                          if (
                            newValue?.goodsReceivePurchaseOrderProductId !==
                            (dataFields[parentIndex]?.expDate?.goodsReceivePurchaseOrderProductId ?? '')
                          ) {
                            setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, true)
                          } else if (
                            newValue?.goodsReceivePurchaseOrderProductId ===
                            (dataFields[parentIndex]?.expDate?.goodsReceivePurchaseOrderProductId ?? '')
                          ) {
                            setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, false)
                          }
                        }
                        onChange(newValue)
                      }}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Expired Date'
                          error={Boolean(errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.expDate)}
                          helperText={
                            errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.expDate
                              ? 'This is required'
                              : ''
                          }
                        />
                      )}
                    />
                    <IconButton
                      size='large'
                      color='error'
                      disabled={dataFields[parentIndex].isDoneSubmit}
                      onClick={() => {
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
        ) : null}

        <Grid item xs={12} md={isMaintainExp && isHasExp ? 12 : 6}>
          <Stack direction='row' alignItems='center' spacing={2}>
            <Controller
              control={control}
              name={`productList.${indexSelected}.returnList.${parentIndex}.reason`}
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
                      if (dataFields[parentIndex].isDoneSubmit) {
                        if (newValue?.code !== dataFields[parentIndex]?.reason?.code ?? '') {
                          setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, true)
                        } else if (newValue?.code === dataFields[parentIndex]?.reason?.code ?? '') {
                          setValue(`productList.${indexSelected}.returnList.${parentIndex}.isUpdated`, false)
                        }
                      }
                      onChange(newValue)
                    }}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Reason'
                        error={Boolean(errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.reason)}
                        helperText={
                          errors.productList?.[indexSelected]?.returnList?.[parentIndex]?.reason
                            ? 'This is required'
                            : ''
                        }
                      />
                    )}
                  />
                  {isMaintainExp && isHasExp ? null : (
                    <IconButton
                      size='large'
                      color='error'
                      disabled={dataFields[parentIndex].isDoneSubmit}
                      onClick={() => {
                        removeParent(parentIndex)
                      }}
                    >
                      <Delete />
                    </IconButton>
                  )}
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
