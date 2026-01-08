/* React Imports */
import { useEffect, useMemo, useState } from 'react'

/* MUI Imports */
import { NavigateNext } from '@mui/icons-material'
import {
  Breadcrumbs,
  CardContent,
  Stack,
  Typography,
  Card,
  CardHeader,
  Box,
  Grid,
  TextField,
  Autocomplete
} from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { NumericFormat } from 'react-number-format'
import { Controller, useFieldArray, useForm } from 'react-hook-form'

/* Custom Imports */
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useAddListTableMasterPrice, useGetListMasterPriceGroup, useGetListProduct, useGetListUOM } from 'src/hooks'

/* Type Imports */
import type { IListProduct, IListSite, IPropPrice, IPropsAdd, IPropsAddTableMasterPrice } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-pricing'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/item-pricing'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Item Pricing
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add New Item Pricing
  </Typography>
]

const AddItemPricing: React.FC<IPropsAdd> = () => {
  /* Variables */
  const FORM_DEFAULT_VALUES = useMemo(
    () => ({
      itemCode: '',
      itemName: '',
      itemUom: '',
      groupPriceList: [
        {
          active: false,
          masterPriceGroupId: '',
          number: 0,
          price: 0
        }
      ]
    }),
    []
  )

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
    clearErrors
  } = useForm({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const { fields } = useFieldArray({ control, name: 'groupPriceList' })

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: '' as string | undefined
  })
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedUom, setSelectedUom] = useState(null)
  const [dataProductList, setDataProductList] = useState<IListProduct[]>([])

  /* Queries */
  const { data: productList, isSuccess: isSuccessGetListProduct } = useGetListProduct(productListQuery)
  const { data: uomList } = useGetListUOM({ productId: (selectedProduct && selectedProduct['masterProductId']) ?? 0 })
  const { data: masterpriceGroup, isSuccess: isSuccessGetListMasterPriceGroup } = useGetListMasterPriceGroup()

  /* Mutations */
  const { mutate: mutationAddListTableMasterPrice, isLoading: isLoadingAddLIstTableMasterPrice } =
    useAddListTableMasterPrice()

  /* Functions */
  const onSubmit = (data: any) => {
    const submitData: IPropsAddTableMasterPrice = {
      productId: selectedUom !== null && selectedUom['productId'],
      prices: data.groupPriceList
        .filter((itm: IPropPrice) => itm.price !== undefined)
        .map((item: any) => ({
          masterProductPriceGroupId: item.masterPriceGroupId,
          masterPriceGroupId: item.masterPriceGroupId,
          masterPriceGroupNumber: item.number,
          value: item.price
        }))
    }
    mutationAddListTableMasterPrice(submitData, {
      onSuccess(data) {
        if (data) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'New Item Pricing Successfully Added'
            })
          )
          router.back()
        }
      },
      onError() {
        console.log('error')
      }
    })
  }

  const handleProductSearch = debounce((value: string, type: string) => {
    // console.log(value, type)
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const checkKeyDown = (e: any) => {
    if (e.key === 'Enter') e.preventDefault()
  }

  /* Variables */
  const listMasterPriceGroup = useMemo(() => masterpriceGroup?.data ?? [], [masterpriceGroup?.data])
  const dataUomList = uomList?.data ?? []

  /* Effects */
  useEffect(() => {
    if (isSuccessGetListMasterPriceGroup) {
      reset({
        ...FORM_DEFAULT_VALUES,
        groupPriceList: listMasterPriceGroup
      })
    } else {
      reset(FORM_DEFAULT_VALUES)
    }
    setSelectedProduct(null)
    setSelectedUom(null)
    setProductListQuery(prev => ({
      ...prev,
      sites: selectedSite?.sitesCode
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reset, setValue, selectedSite, FORM_DEFAULT_VALUES])

  useEffect(() => {
    if (isSuccessGetListMasterPriceGroup) {
      setValue('groupPriceList', listMasterPriceGroup)
    }

    if (isSuccessGetListProduct) {
      setDataProductList(productList?.data?.map((optProduct: IListProduct) => optProduct as IListProduct) || [])
      // console.log(dataProductList)
    }
  }, [isSuccessGetListMasterPriceGroup, listMasterPriceGroup, setValue, isSuccessGetListProduct])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Item Pricing' />
        <CardContent>
          <Box component='form' onSubmit={handleSubmit(onSubmit)} onKeyDown={e => checkKeyDown(e)}>
            <Grid container>
              <Grid container spacing={4}>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemCode'
                    rules={{ required: true }}
                    defaultValue={''}
                    render={({ field: { onChange } }) => (
                      <Autocomplete
                        options={dataProductList}
                        value={selectedProduct}
                        getOptionLabel={(option: IListProduct) => option.itemCode || ''}
                        isOptionEqualToValue={(option, value) => option.itemCode == value.itemCode}
                        onChange={(_, value: any) => {
                          onChange(value)
                          setValue('itemCode', value?.itemCode)
                          setValue('itemName', value?.productName)
                          setSelectedProduct(value)
                          setSelectedUom(null)
                          clearErrors('itemName')
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            size='small'
                            label='Item Code'
                            placeholder='Enter Item Code'
                            onChange={e => handleProductSearch(e.target.value, 'code')}
                            // onBlur={() => handleProductSearch('', 'code')}
                            error={Boolean(get(errors, `itemCode`, null))}
                            helperText={errors?.itemCode ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemName'
                    rules={{ required: true }}
                    defaultValue={''}
                    render={({ field: { onChange } }) => (
                      <Autocomplete
                        options={dataProductList}
                        value={selectedProduct}
                        getOptionLabel={(option: IListProduct) => option.productName || ''}
                        isOptionEqualToValue={(option, value) => option.productName == value.productName}
                        onChange={(_, value: any) => {
                          onChange(value)
                          setValue('itemCode', value?.itemCode)
                          setValue('itemName', value?.productName)
                          setSelectedUom(null)
                          setSelectedProduct(value)
                          clearErrors('itemCode')
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            size='small'
                            label='Item Name'
                            placeholder='Enter Item Name'
                            onChange={e => handleProductSearch(e.target.value, 'name')}
                            // onBlur={() => handleProductSearch('', 'name')}
                            error={Boolean(get(errors, `itemName`, null))}
                            helperText={errors?.itemName ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Controller
                    control={control}
                    name='itemUom'
                    rules={{ required: true }}
                    defaultValue={''}
                    render={({ field: { onChange } }) => (
                      <Autocomplete
                        options={dataUomList}
                        value={selectedUom}
                        getOptionLabel={(option: any) => option.unitOfMeasureName || ''}
                        isOptionEqualToValue={(option, value) => option.unitOfMeasureName == value.unitOfMeasureName}
                        onChange={(_, value: any) => {
                          onChange(value)
                          setSelectedUom(value)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            size='small'
                            label='Uom'
                            placeholder='Enter Uom'
                            error={Boolean(get(errors, `itemUom`, null))}
                            helperText={errors?.itemUom ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              </Grid>
              <Grid container spacing={4} mt={1}>
                <Grid item xs={12} md={12}>
                  <Typography>Group Pricing</Typography>
                </Grid>
                {fields.map((field, index) => (
                  <Grid item xs={12} md={12} key={field.id}>
                    <Controller
                      control={control}
                      name={`groupPriceList.${index}.price`}
                      defaultValue={field.price}
                      render={({ field: { onChange } }) => (
                        <NumericFormat
                          size='small'
                          label={`Price ${index + 1}`}
                          fullWidth
                          disabled={!field.active}
                          className='form-control'
                          customInput={TextField}
                          thousandSeparator='.'
                          decimalSeparator=','
                          placeholder={`Enter Price ${index + 1}`}
                          onValueChange={e => {
                            if (/^(\+)?[0-9]*$/.test(e.value)) {
                              onChange(e.value)
                            }
                          }}
                        />
                      )}
                    />
                  </Grid>
                ))}
                <Grid item xs={12} md={12} display='flex' justifyContent='flex-end'>
                  <Stack direction='row' spacing={2}>
                    <LoadingButton
                      variant='outlined'
                      loading={isNavigatingBack}
                      onClick={() => {
                        router.back()
                        setIsNavigatingBack(true)
                      }}
                    >
                      CANCEL
                    </LoadingButton>
                    <LoadingButton loading={isLoadingAddLIstTableMasterPrice} variant='contained' type='submit'>
                      SUBMIT
                    </LoadingButton>
                  </Stack>
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddItemPricing
