// import
import React, { useMemo, useState, useCallback } from 'react'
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
  Breadcrumbs,
  Typography,
  Stack
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

// Custom Hook
import { useAddNonInventoryItem, useGetProductCodeList, useGetMeasureList } from 'src/hooks'

//etc
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IFormInput, IMeasureOption, IProductCodeOption } from 'src/types'
import { debounce } from 'lodash'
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
    Add Non-Inventory Item
  </Typography>
]

function AddSites() {
  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      name: '',
      code: ''
    }
  })
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Hooks
  const [isSubmitDone, setIsSubmitDone] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [searchProductCode, setSearchProductCode] = useState<string>('')
  const [searchMeasure, setSearchMeasure] = useState<string>('')
  const { mutate: mutation, isLoading: loadingSubmit } = useAddNonInventoryItem()
  const { data: productCodeOptions } = useGetProductCodeList(searchProductCode)
  const { data: measureOptions } = useGetMeasureList(searchMeasure)

  /* Functions */
  const onSubmit = useCallback(
    (data: IFormInput) => {
      const payload = {
        code: data.code,
        name: data.name,
        productCode: data.productCode.code,
        unitOfMeasureId: data.unitOfMeasureId.unitOfMeasureId
      }

      mutation(
        {
          ...payload
        },
        {
          onSuccess(data) {
            if (data) {
              setIsSubmitDone(true)
              router.push(`/wms/non-inventory-item`)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Items Successfully Added'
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
  const handleProductCodeSearch = debounce((value: string) => {
    setSearchProductCode(value)
  }, 1000)

  const handleMeasureSearch = debounce((value: string) => {
    setSearchMeasure(value)
  }, 1000)

  const Render = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Add New Non-Inventory Item' titleTypographyProps={{ variant: 'h6' }} />

          {/* Input Form */}
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item xs={12} md={4}>
                  <Controller
                    rules={{
                      required: { value: true, message: 'Item code is required' },
                      pattern: { value: /^[a-zA-Z0-9]*$/, message: 'Input not valid' }
                    }}
                    name='code'
                    control={control}
                    render={({ field: { value, onChange, ...rest } }) => (
                      <>
                        <TextField
                          {...rest}
                          className='form-control'
                          label='Item Code'
                          placeholder='Enter Item Code'
                          onChange={e => {
                            e.target.value = e.target.value.toUpperCase()
                            onChange(e.target.value)
                          }}
                          inputProps={{ maxLength: 20 }}
                          value={value ?? ''}
                          fullWidth
                          error={Boolean(errors?.code)}
                          helperText={get(errors, 'code', null) ? errors.code?.message : ''}
                        />
                        <Typography align='right' marginTop={1}>
                          {getValues('code').length} / 20
                        </Typography>
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    name='name'
                    control={control}
                    rules={{
                      required: { value: true, message: 'Item Name is required' },
                      pattern: { value: /^[ a-zA-Z0-9]+$/, message: 'Input not valid' }
                    }}
                    render={({ field: { value, onChange } }) => (
                      <>
                        <TextField
                          className='form-control'
                          placeholder='Enter Item Name'
                          label='Item Name'
                          onChange={onChange}
                          value={value ?? ''}
                          fullWidth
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
                    defaultValue={undefined}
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
                    rules={{ required: true, pattern: /[A-Za-z0-9_]/ }}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={productCodeOptions?.data?.data ?? []}
                        getOptionLabel={(option: IProductCodeOption) => option.code || ''}
                        isOptionEqualToValue={(option, value) => option.code == value.code}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Product Code'
                            placeholder='Enter Product Code'
                            onChange={e => handleProductCodeSearch(e.target.value)}
                            onBlur={() => handleProductCodeSearch('')}
                            error={Boolean(errors?.productCode)}
                            helperText={errors?.productCode ? 'Product code is required' : ''}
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
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={measureOptions?.data?.data ?? []}
                        getOptionLabel={(option: IMeasureOption) => option.unitOfMeasureName || ''}
                        isOptionEqualToValue={(option, value) => option.unitOfMeasureId == value.unitOfMeasureId}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='UOM'
                            placeholder='Enter UOM'
                            onChange={e => handleMeasureSearch(e.target.value)}
                            onBlur={() => handleMeasureSearch('')}
                            error={Boolean(errors?.unitOfMeasureId)}
                            helperText={errors?.unitOfMeasureId ? ' UOM is required' : ''}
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
                      disabled={isSubmitDone}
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
  }, [
    handleSubmit,
    onSubmit,
    control,
    isNavigatingBack,
    loadingSubmit,
    isSubmitDone,
    errors,
    getValues,
    productCodeOptions?.data?.data,
    handleProductCodeSearch,
    measureOptions?.data?.data,
    handleMeasureSearch,
    router
  ])

  return Render
}

export default AddSites
