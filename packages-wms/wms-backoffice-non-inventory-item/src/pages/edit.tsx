// import
import React, { useState, useMemo, useEffect, useCallback } from 'react'
import { get } from 'lodash'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/router'

// Component
import {
  Grid,
  TextField,
  Card,
  CardHeader,
  CardContent,
  Box,
  Autocomplete,
  Stack,
  Breadcrumbs,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

// Custom Hook
import { useGetDetailNonInventoryItem, usePostEditNonInventoryItem } from 'src/hooks'

//etc
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IEditFormInput } from 'src/types'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/non-inventory-item' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit Non-Inventory Item
  </Typography>
]
interface IProps {
  niiId: string
}

function EditSites(props: IProps) {
  const { niiId } = props

  const {
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors }
  } = useForm<IEditFormInput>({
    defaultValues: {
      name: ''
    }
  })
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Hooks
  const [isSubmit, setIsSubmit] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const { mutate: mutation, isLoading: loadingSubmit } = usePostEditNonInventoryItem({ niiId })
  const { data: nonInventoryItemDetail, isSuccess: isSuccessNonInventoryItemDetail } = useGetDetailNonInventoryItem({
    niiId
  })

  const onSubmit = useCallback(
    (data: IEditFormInput) => {
      mutation(
        {
          name: data.name
        },
        {
          onSuccess(data) {
            if (data) {
              setIsSubmit(true)
              router.push(`/wms/non-inventory-item`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Items Successfully Edited'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [dispatch, mutation, router]
  )

  useEffect(() => {
    if (isSuccessNonInventoryItemDetail) {
      setValue('code', nonInventoryItemDetail.code)
      setValue('name', nonInventoryItemDetail.name)
      setValue('productCode', nonInventoryItemDetail.productCode)
      setValue('unitOfMeasureId', nonInventoryItemDetail.unitOfMeasure.name)
      setValue('unitCost', nonInventoryItemDetail.unitCost)
    }
  }, [isSuccessNonInventoryItemDetail, nonInventoryItemDetail, setValue])

  const Render = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Edit Non-Inventory Item' titleTypographyProps={{ variant: 'h6' }} />
          {/* Input Form */}
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item xs={12} md={4}>
                  <Controller
                    rules={{ required: true }}
                    name='code'
                    control={control}
                    render={({ field: { value } }) => (
                      <>
                        <TextField
                          disabled
                          className='form-control'
                          label='Item Code'
                          placeholder='Enter Item Code'
                          value={value ?? ''}
                          fullWidth
                          error={Boolean(errors?.code)}
                          helperText={get(errors, 'name', null) ? 'Item Code is required.' : ''}
                        />
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='name'
                    rules={{
                      required: { value: true, message: 'Item Name is required' },
                      pattern: { value: /^[ a-zA-Z0-9]+$/, message: 'Input not valid' }
                    }}
                    render={({ field: { value, ...rest } }) => (
                      <>
                        <TextField
                          {...rest}
                          className='form-control'
                          placeholder='Enter Item Name'
                          label='Item Name'
                          value={value ?? ''}
                          fullWidth
                          inputProps={{ maxLength: 120 }}
                          error={Boolean(errors?.name)}
                          helperText={get(errors, 'name', null) ? errors.name?.message : ''}
                        />
                        <Typography align='right' marginTop={1}>
                          {getValues('name').length} / 120
                        </Typography>
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name={'unitCost'}
                    render={({ field: { onChange, ...rest } }) => (
                      <NumericFormat
                        {...rest}
                        fullWidth
                        className='form-control'
                        customInput={TextField}
                        label='Unit Cost'
                        thousandSeparator=','
                        allowNegative={false}
                        decimalScale={2}
                        onValueChange={({ floatValue }) => {
                          onChange(floatValue)
                        }}
                        disabled
                        error={Boolean(errors?.unitCost)}
                        helperText={get(errors, 'unitCost', null) ? errors.unitCost?.message : ''}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='productCode'
                    rules={{ required: true }}
                    render={({ field: { value, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        disabled
                        options={[]}
                        value={value || ''}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Product Code'
                            placeholder='Enter Product Code'
                            error={Boolean(errors?.productCode)}
                            helperText={errors?.productCode ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='unitOfMeasureId'
                    rules={{ required: true }}
                    render={({ field: { value, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        disabled
                        options={[]}
                        value={value || ''}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='UOM'
                            placeholder='Enter UOM'
                            error={Boolean(errors?.unitOfMeasureId)}
                            helperText={errors?.unitOfMeasureId ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>

                {/* Button Submit and Cancel */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                    <LoadingButton
                      size='large'
                      color='secondary'
                      variant='outlined'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.push('/wms/non-inventory-item')
                        setIsNavigatingBack(true)
                      }}
                    >
                      Cancel
                    </LoadingButton>
                    <LoadingButton
                      loading={loadingSubmit}
                      disabled={isSubmit}
                      size='large'
                      type='submit'
                      variant='contained'
                    >
                      Submit
                    </LoadingButton>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Stack>
    )
  }, [handleSubmit, onSubmit, control, isNavigatingBack, loadingSubmit, isSubmit, errors, getValues, router])

  return Render
}

export default EditSites
