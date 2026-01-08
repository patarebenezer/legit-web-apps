/* React Imports */
import React, { FC, useCallback, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  createFilterOptions,
  Breadcrumbs,
  Stack,
  Typography
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Next Imports */
import { useRouter } from 'next/router'
import Link from 'next/link'
import { NumericFormat } from 'react-number-format'

/* Third Party Imports */
import { useForm, Controller } from 'react-hook-form'
import { get, debounce } from 'lodash'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { useAddItemWarehouse, useGetListProduct, useGetListWarehouseMaster } from 'src/hooks'

/* Types Imports */
interface IFormInput {
  masterWarehouse: {
    masterWarehouseAddress: string
    masterWarehouseCode: string
    masterWarehouseId: number
    masterWarehouseName: string
  } | null
  product: {
    masterProductId: number
    productName: string
    productCode: string
    baseUOM: string | null
  } | null
  qtyUnit: string | null
  masterWarehouseName: string | null
  masterWarehouseCode: string
  productName: string | null
  productCode: string | null
  priceUnit: number
  parStock: number
}

type IProps = {
  dynamicRoute: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Item Warehouse
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add New Item Warehouse
  </Typography>
]

const AddProductCode: FC<IProps> = props => {
  /* Params */
  const { dynamicRoute } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [productListQuery, setProductListQuery] = useState('')
  const [searchWarehouse, setSearchWarehouse] = useState<string>('')

  /* Queries */
  const { data: optionsProduct } = useGetListProduct({ search: productListQuery })
  const { data: optionsWarehouseMaster } = useGetListWarehouseMaster(searchWarehouse)

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddItemWarehouse()

  /* Stores */
  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
    setValue,
    trigger,
    control
  } = useForm<IFormInput>({
    defaultValues: {
      masterWarehouse: null,
      product: null,
      qtyUnit: '',
      masterWarehouseName: '',
      masterWarehouseCode: '',
      productName: '',
      productCode: '',
      priceUnit: 0
    }
  })

  /* Side Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  /* Functions */
  const onChangeSelect = (key: string, value: any) => {
    if (value && key === 'masterWarehouse') {
      setValue('masterWarehouse', value)
      setValue('masterWarehouseCode', value.masterWarehouseCode)
      setValue('masterWarehouseName', value.masterWarehouseName)
      // trigger('masterWarehouse')
      trigger('masterWarehouseCode')
      trigger('masterWarehouseName')
    } else if (value && key === 'product') {
      // setValueForm({ ...valueForm, product: value })
      setValue('productCode', value.productCode)
      setValue('productName', value.productName)
      setValue('qtyUnit', value.baseUOM)
      setValue('product', value)
      trigger('productCode')
      trigger('productName')
      trigger('product')
      // setValue('qtyUnit', value.baseUOM)
    } else {
      if (key === 'masterWarehouse') {
        setValue('masterWarehouseCode', '')
        setValue('masterWarehouseName', '')
        setValue('masterWarehouse', null)
        // trigger('masterWarehouse')
        trigger('masterWarehouseCode')
        trigger('masterWarehouseName')
      } else {
        setValue('productCode', '')
        setValue('productName', '')
        setValue('qtyUnit', '')
        setValue('product', null)
        trigger('productCode')
        trigger('productName')
        // trigger('product')
      }
    }
  }

  const onSubmit = useCallback(
    (_: IFormInput, e: any) => {
      e?.preventDefault()
      const payload = {
        masterWarehouseId: getValues().masterWarehouse?.masterWarehouseId,
        masterProductId: getValues()?.product?.masterProductId,
        parStock: !getValues()?.parStock ? 0 : Number(getValues()?.parStock)
      }

      try {
        mutation(
          {
            ...payload
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/wms/item-warehouse`)
                // set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Item Successfully Added'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, getValues, mutation, router]
  )

  const handleProductSearch = debounce((value: string) => {
    setProductListQuery(value)
  }, 1000)

  const handleWarehouseSearch = debounce((value: string) => {
    setSearchWarehouse(value)
  }, 1000)

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add Item Warehouse' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={4}>
                <Autocomplete
                  disablePortal
                  id='warehouse-list-stock-location'
                  options={optionsProduct?.data?.data || []}
                  value={getValues().product}
                  onChange={(_, value) => {
                    onChangeSelect('product', value)
                  }}
                  isOptionEqualToValue={(option, value) => {
                    return option.masterProductId === value.masterProductId
                  }}
                  getOptionLabel={(options: any) => options.productCode || ''}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      className='form-control'
                      label='Item Code'
                      fullWidth
                      id='outlined-search'
                      placeholder='Choose Item Code'
                      {...register('productCode', {
                        required: 'This is required'
                      })}
                      onChange={e => handleProductSearch(e.target.value)}
                      error={Boolean(get(errors, 'productCode.message', ''))}
                      helperText={get(errors, 'productCode.message', undefined)}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Autocomplete
                  disablePortal
                  id='product-name'
                  options={optionsProduct?.data?.data || []}
                  value={getValues().product}
                  isOptionEqualToValue={(option, value) => option.masterProductId === value.masterProductId}
                  onChange={(_, value) => {
                    onChangeSelect('product', value)
                  }}
                  filterOptions={createFilterOptions()}
                  getOptionLabel={(options: any) => options.productName || ''}
                  fullWidth
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.masterProductId}>
                        {option.productName}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      size='small'
                      className='form-control'
                      label='Item Name'
                      fullWidth
                      id='outlined-search'
                      placeholder='Choose Item Name'
                      {...register('productName', {
                        required: 'This is required'
                      })}
                      onChange={e => handleProductSearch(e.target.value)}
                      error={Boolean(get(errors, 'productName.message', ''))}
                      helperText={get(errors, 'productName.message', undefined)}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size='small'
                  className='form-control'
                  label='UOM'
                  fullWidth
                  id='outlined-search'
                  InputLabelProps={{ shrink: true }}
                  placeholder='Enter Product Code'
                  {...register('qtyUnit')}
                  disabled
                />
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Price Unit'
                  fullWidth
                  id='outlined-search'
                  InputLabelProps={{ shrink: true }}
                  placeholder='Enter Price Unit'
                  {...register('priceUnit', {
                    required: 'This is required'
                  })}
                  error={Boolean(get(errors, 'priceUnit.message', ''))}
                  helperText={get(errors, 'priceUnit.message', undefined)}
                  disabled
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name={'parStock'}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      customInput={TextField}
                      type='text'
                      size='small'
                      placeholder='Enter Parstock'
                      onChange={e => {
                        let value = e.target.value
                        if (value) value = value.replace(/^0*(?=[0-9])/g, '')
                        onChange(value)
                      }}
                      fullWidth
                      error={Boolean(get(errors, 'parStock'))}
                      helperText={Boolean(get(errors, 'parStock')) ? 'value must grather than 0' : ''}
                      inputProps={{ min: 0 }}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  disablePortal
                  id='master-warehouse-list-code'
                  options={optionsWarehouseMaster?.data?.data || []}
                  onChange={(e, value) => onChangeSelect('masterWarehouse', value)}
                  // filterOptions={options => options}
                  value={getValues().masterWarehouse}
                  filterOptions={createFilterOptions()}
                  getOptionLabel={(options: any) => options.masterWarehouseCode || ''}
                  fullWidth
                  isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.masterWarehouseId}>
                        {option.masterWarehouseCode}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      size='small'
                      className='form-control'
                      label='Warehouse Code'
                      fullWidth
                      {...register('masterWarehouseCode', {
                        required: 'This is required'
                      })}
                      onChange={e => handleWarehouseSearch(e.target.value)}
                      onBlur={() => handleWarehouseSearch('')}
                      id='outlined-search'
                      placeholder='Enter Product Code'
                      error={Boolean(get(errors, 'masterWarehouseCode.message', ''))}
                      helperText={get(errors, 'masterWarehouseCode.message', undefined)}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  disablePortal
                  id='controllable-states-demo'
                  onChange={(e, value) => onChangeSelect('masterWarehouse', value)}
                  options={optionsWarehouseMaster?.data?.data || []}
                  // filterOptions={options => options}
                  value={getValues().masterWarehouse}
                  filterOptions={createFilterOptions()}
                  getOptionLabel={(options: any) => options.masterWarehouseName || ''}
                  isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                  fullWidth
                  renderOption={(props, option) => {
                    return (
                      <li {...props} key={option.masterWarehouseId}>
                        {option.masterWarehouseName}
                      </li>
                    )
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      size='small'
                      className='form-control'
                      label='Warehouse Name'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Description'
                      {...register('masterWarehouseName', {
                        required: 'This is required'
                      })}
                      onChange={e => handleWarehouseSearch(e.target.value)}
                      onBlur={() => handleWarehouseSearch('')}
                      error={Boolean(get(errors, 'masterWarehouseName.message', ''))}
                      helperText={get(errors, 'masterWarehouseName.message', undefined)}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3}>
              <Grid item>
                <LoadingButton
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                  disabled={loadingSubmit}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton type='submit' variant='contained' loading={loadingSubmit}>
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddProductCode
