import React, { useMemo, useState, useCallback } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  Typography,
  InputAdornment,
  createFilterOptions
} from '@mui/material'
import { styled } from '@mui/material/styles'
import * as Utils from '@backoffice/utils'
import { useForm } from 'react-hook-form'
import {
  useGetlistCategory,
  useGetlistBrand,
  useGetlistProduct,
  useAddProgram,
  useGetListOutlet,
  useGetListCustomerGroup,
  useGetListTier,
  useGetListCategoryOutlet,
  useGetListMenuCategory
} from '../hook/index'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { NumericFormat } from 'react-number-format'
import { IFormInput } from 'src/types'
import moment from 'moment'

const coinsTypeOptions: { label: string; value: string }[] = [
  { label: 'First Transaction', value: 'first_transaction' },
  { label: 'Transaction', value: 'transaction' },
  { label: 'Referral', value: 'referral' },
  { label: 'Membership', value: 'membership' },
  { label: 'Mission', value: 'mission' },
  { label: 'AR Reward', value: 'ar_reward' },
  { label: 'Deduction', value: 'deduction' },
  { label: 'Addition', value: 'addition' },
  { label: 'Compliment', value: 'compliment' },
  { label: 'Reward', value: 'reward' },
  { label: 'Gift', value: 'gift' }
]
const accumulationCoinsOptions: { label: string; value: string }[] = [
  { label: 'Total Transaction', value: 'total_transaction' },
  { label: 'Product Item', value: 'gross_provit' }
]
const rewardBasedOnOptions: { label: string; value: string }[] = [
  { label: 'Amount', value: 'amount' },
  { label: 'Percent (%)', value: 'percentage' }
]

const typeTransactionOptions: { label: string; value: string }[] = [
  { label: 'Dine In', value: 'DINE_IN' },
  { label: 'Delivery', value: 'DELIVERY' },
  { label: 'Pickup', value: 'TAKE_AWAY' },
  { label: 'Dine In & Pickup', value: 'DINE_IN_TAKE_AWAY' },
  { label: 'Dine In & Delivery', value: 'DINE_IN_DELIVERY' },
  { label: 'Delivery & Pickup', value: 'DELIVERY_TAKE_AWAY' },
  { label: 'Dine In, Delivery & Pickup', value: 'DINE_IN_DELIVERY_TAKE_AWAY' }
]

const ImgStyled = styled('img')(({}) => ({
  width: 24,
  height: 24,
  borderRadius: 12
}))

export function AddProgram() {
  //QUERY
  const router = useRouter()
  const mutation = useAddProgram()
  const dispatch = useAppDispatch()
  const filter = createFilterOptions()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>()

  const [paramsBrand, setParamsBrand] = useState<any>([])
  const [paramsOutlet, setParamsOutlet] = useState<any>([])
  const [paramsCategoryOutlet, setParamsCategoryOutlet] = useState<any>([])
  const [paramsMenuCategory, setParamsMenuCategory] = useState<any>([])

  const { data: listBrands } = useGetlistBrand()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand })
  const { data: listCategoryOutlets } = useGetListCategoryOutlet({
    outletIds: paramsOutlet,
    parentCategoryMenus: paramsMenuCategory
  })
  const { data: listMenuCategory } = useGetListMenuCategory({ outletIds: paramsOutlet })
  const { data: listProducts } = useGetlistProduct({ categoryOutletIds: paramsCategoryOutlet })
  const { data: listCategoryGeneral } = useGetlistCategory()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listTier } = useGetListTier()

  //STATE
  const [isRefferal, setIsRefferal] = useState<boolean>(false)
  const [isMembership, setIsMembership] = useState<boolean>(false)
  const [isTransaction, setIsTransaction] = useState<boolean>(false)
  const [rewardBasedOption, setRewardBasedOption] = useState<string | undefined | null>()
  const [fields, setFields] = useState<{ tierId?: string | undefined; value?: number | undefined }[]>([
    { tierId: '', value: 0 }
  ])

  const [rewardValue, setRewardValue] = useState<number>(0)
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [categoryOutletValue, setCategoryOutletValue] = useState<any>([])
  const [prodcutValue, setProductValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [customerTierValue, setCustomerTierValue] = useState<any>([])
  const [menuCategoryValue, setMenuCategoryValue] = useState<any>([])

  //FUNCTIONS
  const addField = useCallback(() => {
    setFields([...fields, { tierId: '', value: 0 }])
  }, [fields])

  const removeField = useCallback(
    (index: any) => {
      const values = [...fields]
      values.splice(index, 1)
      setFields(values)
    },
    [fields]
  )

  const onChangeCoinsType = useCallback(
    (values: any) => {
      setValue('type', values)
      if (values?.label === 'Referral') {
        setIsRefferal(true)
        setIsTransaction(false)
        setIsMembership(false)
        setValue('typeTransaction', null)
        setValue('maxTransaction', 0)
        setFields([])
      } else if (values?.label === 'Membership') {
        setFields([{ tierId: '', value: 0 }])
        setIsMembership(true)
        setIsRefferal(false)
        setIsTransaction(false)
        setValue('sourceAccumulation', null)
        setValue('referrer', null)
        setValue('referee', null)
        setValue('typeTransaction', null)
        setValue('rewardType', null)
        setValue('rewardValue', 0)
        setRewardValue(0)
        setValue('maxCashback', 0)
        setValue('kuota', 0)
        setValue('minTransaction', 0)
        setValue('maxTransaction', 0)
        setValue('brands', [])
        setBrandValue([])
        setValue('outlets', [])
        setOutletValue([])
        setValue('categoryOutlets', [])
        setCategoryOutletValue([])
        setValue('categories', [])
        setCategoryGeneralValue([])
        setValue('products', [])
        setProductValue([])
        setValue('customerGroups', [])
        setCustomerGroupValue([])
        setValue('customerTiers', [])
        setCustomerTierValue([])
        setValue('excludeCustomerGroup', [])
      } else if (values?.label === 'Transaction') {
        setIsTransaction(true)
        setIsRefferal(false)
        setIsMembership(false)
        setValue('referrer', null)
        setValue('referee', null)
        setFields([])
      } else {
        setIsRefferal(false)
        setIsMembership(false)
        setIsTransaction(false)
        setValue('referrer', null)
        setValue('referee', null)
        setValue('typeTransaction', null)
        setValue('maxTransaction', 0)
        setFields([])
      }
    },
    [setValue]
  )

  const onChangeTier = useCallback(
    (val: any, index: number) => {
      const dataTier = fields
      dataTier[index].tierId = val?.id
      setFields(dataTier)
    },
    [fields]
  )

  const onChangeCoin = useCallback(
    (val: any, index: number) => {
      const dataCoin = fields
      dataCoin[index].value = Number(val)
      setFields(dataCoin)
    },
    [fields]
  )

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setBrandValue(['Select All'])
        setValue('brands', [])
        setParamsBrand(listBrands?.data?.map((e: any) => e?.brandId))
      } else {
        setBrandValue(values?.map((e: any) => e))
        setValue(
          'brands',
          values?.map((e: any) => e)
        )
        setParamsBrand(values?.map((e: any) => e?.brandId))
      }
      setParamsOutlet([])
      setValue('outlets', [])
      setOutletValue([])
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setMenuCategoryValue([])
      setParamsMenuCategory([])
      setValue('parentCategoryMenu', [])
      setValue('products', [])
      setProductValue([])
    },
    [setValue, listBrands?.data]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.outletName === 'Select All')) {
        setOutletValue([{ outletName: 'Select All', id: 0 }])
        setValue('outlets', [])
        setParamsOutlet(listOutlets?.data?.map((e: any) => e?.id))
      } else {
        setOutletValue(
          values?.length === listOutlets?.data?.length
            ? [{ outletName: 'Select All', id: 0 }]
            : values?.map((e: any) => e)
        )
        setValue(
          'outlets',
          values?.map((e: any) => e)
        )
        setParamsOutlet(values?.map((e: any) => e?.id))
      }
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setValue('products', [])
      setValue('parentCategoryMenu', [])
      setMenuCategoryValue([])
      setParamsMenuCategory([])
      setProductValue([])
    },
    [listOutlets?.data, setValue]
  )

  const onChangeMenuCategory = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setValue('parentCategoryMenu', [])
        setMenuCategoryValue(['Select All'])
        setParamsMenuCategory([])
      } else {
        setValue(
          'parentCategoryMenu',
          values?.map((e: any) => e)
        )
        setMenuCategoryValue(values?.map((e: any) => e))
        setParamsMenuCategory(values?.map((e: any) => e))
      }
    },
    [setValue]
  )

  const onChangeCategoryOutlets = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.label === 'Select All')) {
        setCategoryOutletValue([{ label: 'Select All', id: 0 }])
        setValue('categoryOutlets', [])
        setParamsCategoryOutlet(listCategoryOutlets?.data?.map((e: any) => e?.id))
      } else {
        setCategoryOutletValue(
          values?.length === listCategoryOutlets?.data?.length
            ? [{ label: 'Select All', id: 0 }]
            : values?.map((e: any) => e)
        )
        setValue(
          'categoryOutlets',
          values?.map((e: any) => e)
        )
        setParamsCategoryOutlet(values?.map((e: any) => e?.id))
      }
      setValue('products', [])
      setProductValue([])
    },
    [listCategoryOutlets?.data, setValue]
  )

  const onChangeProduct = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.productName === 'Select All')) {
        setProductValue([{ productName: 'Select All', id: 0 }])
        setValue('products', [])
      } else {
        setProductValue(
          values?.length === listProducts?.data?.length
            ? [{ productName: 'Select All', id: 0 }]
            : values?.map((e: any) => e)
        )
        setValue(
          'products',
          values?.map((e: any) => e)
        )
      }
    },
    [listProducts?.data, setValue]
  )

  const onChangeCategoryGeneral = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.categoryGeneral === 'Select All')) {
        setCategoryGeneralValue([{ categoryGeneral: 'Select All', categoryId: 0 }])
        setValue('categories', [])
      } else {
        setCategoryGeneralValue(
          values?.length === listCategoryGeneral?.data?.length
            ? [{ categoryGeneral: 'Select All', categoryId: 0 }]
            : values?.map((e: any) => e)
        )
        setValue(
          'categories',
          values?.map((e: any) => e)
        )
      }
    },
    [listCategoryGeneral?.data, setValue]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.groupName === 'Select All')) {
        setCustomerGroupValue([{ groupName: 'Select All' }])
        setValue('customerGroups', [])
      } else {
        setCustomerGroupValue(
          values?.length === listCustomerGroup?.data?.length
            ? [{ groupName: 'Select All' }]
            : values?.map((e: any) => e)
        )
        setValue(
          'customerGroups',
          values?.map((e: any) => e)
        )
      }
    },
    [listCustomerGroup?.data, setValue]
  )

  const onChangeCustomerTier = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerTierValue(['Select All'])
        setValue('customerTiers', [])
      } else {
        setCustomerTierValue(values?.length === listTier?.data?.length ? ['Select All'] : values?.map((e: any) => e))
        setValue(
          'customerTiers',
          values?.map((e: any) => e)
        )
      }
    },
    [listTier?.data, setValue]
  )

  const onSubmit = useCallback(
    (val: IFormInput, status: any) => {
      try {
        if (moment(val?.validTo).format('YYYY-MM-DD') < moment(val?.validFrom).format('YYYY-MM-DD'))
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Valid to cannot be less than the valid from date'
            })
          )
        mutation.mutate(
          {
            ...val,
            type: coinsTypeOptions.find((x: any) => x?.label === val.type)?.value,
            sourceAccumulation:
              accumulationCoinsOptions.find((x: any) => x?.label === val.sourceAccumulation)?.value ?? 'none',
            referrer: val?.referrer ? Number(val?.referrer) : null,
            referee: val?.referee ? Number(val?.referee) : null,
            typeTransaction: typeTransactionOptions.find((x: any) => x?.label === val?.typeTransaction)?.value ?? null,
            rewardType: rewardBasedOnOptions.find((x: any) => x?.label === val?.rewardType)?.value ?? 'none',
            status: status,
            brands:
              val?.brands?.length === listBrands?.data.length ? [] : val?.brands?.map((e: any) => e?.brandId) ?? [],
            outlets: val?.outlets?.length === listOutlets?.data?.length ? [] : val?.outlets?.map((e: any) => e?.id),
            categoryOutlets:
              val?.categoryOutlets?.length === listCategoryOutlets?.data?.length
                ? []
                : val?.categoryOutlets?.map((e: any) => e?.id) ?? [],
            parentCategoryMenu:
              val?.parentCategoryMenu === listMenuCategory?.data?.length
                ? []
                : val?.parentCategoryMenu?.map((e: any) => e) ?? [],
            products:
              val?.products?.length === listProducts?.data?.length ? [] : val?.products?.map((e: any) => e?.id) ?? [],
            categories:
              val?.categories?.length === listCategoryGeneral?.data?.length
                ? []
                : val?.categories?.map((e: any) => e?.categoryId) ?? [],
            customerTiers:
              val?.customerTiers?.length === listTier?.data.length
                ? []
                : val?.customerTiers?.map((e: any) => e?.id) ?? [],
            customerGroups:
              val?.customerGroups?.length === listCustomerGroup?.data.length
                ? []
                : val?.customerGroups?.map((e: any) => e?.id) ?? [],
            excludeCustomerGroup: val?.excludeCustomerGroup?.map((e: any) => e?.id) ?? [],
            tiers: fields?.filter((e: any) => e?.tierId && e?.value) ?? []
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/coins-management`)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Program'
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
    [
      dispatch,
      mutation,
      listBrands?.data.length,
      listOutlets?.data?.length,
      listCategoryOutlets?.data?.length,
      listMenuCategory?.data?.length,
      listProducts?.data?.length,
      listCategoryGeneral?.data?.length,
      listTier?.data.length,
      listCustomerGroup?.data.length,
      fields,
      router
    ]
  )

  const RenderForm = useMemo(() => {
    return (
      <Card>
        <CardHeader title='Add Program' />
        <CardContent>
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Coins Name'
                  fullWidth
                  placeholder='Enter Coins Name'
                  {...register('name', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'name.message', '') === '' ? false : true}
                  helperText={get(errors, 'name.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={isMembership ? 12 : 6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={coinsTypeOptions}
                  sx={{ width: '100%' }}
                  onChange={(e, values) => onChangeCoinsType(values)}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('type', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Coins Type'
                      size='small'
                      color='error'
                      label='Coins Type '
                      error={get(errors, 'type.message', '') === '' ? false : true}
                      helperText={get(errors, 'type.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {!isMembership && (
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={accumulationCoinsOptions}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('sourceAccumulation', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Accumulation Coins'
                        size='small'
                        color='error'
                        label='Accumulation Coins'
                        error={get(errors, 'sourceAccumulation.message', '') === '' ? false : true}
                        helperText={get(errors, 'sourceAccumulation.message', undefined)}
                      />
                    )}
                  />
                </Grid>
              )}
              {isRefferal && (
                <>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Referrer'
                      fullWidth
                      placeholder='Enter Referrer'
                      {...register('referrer', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      color='error'
                      error={get(errors, 'referrer.message', '') === '' ? false : true}
                      helperText={get(errors, 'referrer.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Referee'
                      fullWidth
                      placeholder='Enter Referee'
                      {...register('referee', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      color='error'
                      error={get(errors, 'referee.message', '') === '' ? false : true}
                      helperText={get(errors, 'referee.message', undefined)}
                    />
                  </Grid>
                </>
              )}
              <Grid item xs={12} md={6}>
                <TextField
                  id='date'
                  size='small'
                  label='Periode From'
                  type='date'
                  fullWidth
                  {...register('validFrom', {
                    required: 'This is required.'
                  })}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='error'
                  error={get(errors, 'validFrom.message', '') === '' ? false : true}
                  helperText={get(errors, 'validFrom.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id='date'
                  size='small'
                  label='Periode To'
                  type='date'
                  fullWidth
                  {...register('validTo', {
                    required: 'This is required.'
                  })}
                  InputLabelProps={{
                    shrink: true
                  }}
                  color='error'
                  error={get(errors, 'validTo.message', '') === '' ? false : true}
                  helperText={get(errors, 'validTo.message', undefined)}
                />
              </Grid>
              {isTransaction && (
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={typeTransactionOptions}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('typeTransaction', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Type Transaction'
                        size='small'
                        color='error'
                        label='Type Transaction'
                        error={get(errors, 'typeTransaction.message', '') === '' ? false : true}
                        helperText={get(errors, 'typeTransaction.message', undefined)}
                      />
                    )}
                  />
                </Grid>
              )}
              {!isMembership && (
                <>
                  <Grid item xs={6} md={isTransaction ? 2 : 3}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={rewardBasedOnOptions}
                      onChange={(e, values: any) => {
                        setRewardBasedOption(values?.label)
                        setValue('rewardType', values)
                      }}
                      sx={{ width: '100%' }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardType', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Reward Based On'
                          size='small'
                          color='error'
                          label='Reward Based On'
                          error={get(errors, 'rewardType.message', '') === '' ? false : true}
                          helperText={get(errors, 'rewardType.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={6} md={isTransaction ? 4 : 9}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      label={rewardBasedOption ? rewardBasedOption : 'Choose Reward Based On'}
                      fullWidth
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={(val: any) => setValue('rewardValue', val.floatValue)}
                      customInput={TextField}
                      value={rewardValue}
                      placeholder={rewardBasedOption ? `Enter ${rewardBasedOption}` : ''}
                      disabled={rewardBasedOption ? false : true}
                      {...register('rewardValue', {
                        required: 'This is required',
                        max: {
                          value: rewardBasedOption === 'Percent (%)' ? 100 : 999999999999999999,
                          message: 'Max Limit Percent' // JS only: <p>error message</p> TS only support string
                        }
                      })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Typography
                              sx={{
                                display: `${rewardBasedOption === 'Percent (%)' ? 'block' : 'none'}`,
                                color: '#9ea0ab'
                              }}
                            >
                              %
                            </Typography>
                          </InputAdornment>
                        )
                      }}
                      color='error'
                      error={get(errors, 'rewardValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'rewardValue.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Max. Cashback'
                      placeholder='Enter Max. Cashback'
                      thousandSeparator='.'
                      decimalSeparator=','
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      defaultValue={0}
                      onValueChange={val => setValue('maxCashback', val.floatValue)}
                      {...register('maxCashback', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'maxCashback.message', '') === '' ? false : true}
                      helperText={get(errors, 'maxCashback.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Kuota Program'
                      placeholder='Enter Kuota Program'
                      thousandSeparator='.'
                      decimalSeparator=','
                      defaultValue={0}
                      onValueChange={val => setValue('kuota', val.floatValue)}
                      {...register('kuota', {
                        required: 'This is required'
                      })}
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      color='error'
                      error={get(errors, 'kuota.message', '') === '' ? false : true}
                      helperText={get(errors, 'kuota.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Min. Transaction'
                      placeholder='Enter Min. Transaction'
                      thousandSeparator='.'
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      decimalSeparator=','
                      defaultValue={0}
                      onValueChange={val => setValue('minTransaction', val.floatValue)}
                      {...register('minTransaction', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'minTransaction.message', '') === '' ? false : true}
                      helperText={get(errors, 'minTransaction.message', undefined)}
                    />
                  </Grid>
                  {isTransaction && (
                    <Grid item xs={12} md={6}>
                      <NumericFormat
                        size='small'
                        className='form-control'
                        fullWidth
                        customInput={TextField}
                        label='Max. Transaction'
                        placeholder='Enter Max. Transaction'
                        thousandSeparator='.'
                        InputProps={{
                          startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                        }}
                        decimalSeparator=','
                        defaultValue={0}
                        onValueChange={val => setValue('maxTransaction', val.floatValue)}
                        {...register('maxTransaction', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'maxTransaction.message', '') === '' ? false : true}
                        helperText={get(errors, 'maxTransaction.message', undefined)}
                      />
                    </Grid>
                  )}
                </>
              )}

              <Grid item xs={12} md={isMembership ? 12 : 6}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Expired Days'
                  placeholder='Enter Expired Days'
                  thousandSeparator='.'
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <Typography
                          sx={{
                            color: '#9ea0ab'
                          }}
                        >
                          Days
                        </Typography>
                      </InputAdornment>
                    )
                  }}
                  decimalSeparator=','
                  onValueChange={val => setValue('expiredCoin', val.floatValue)}
                  {...register('expiredCoin', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'expiredCoin.message', '') === '' ? false : true}
                  helperText={get(errors, 'expiredCoin.message', undefined)}
                />
              </Grid>
              {!isMembership && (
                <>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listBrands?.data || []}
                      value={brandValue}
                      onChange={(_, values) => onChangeBrands(values)}
                      getOptionLabel={(options: any) => options.brandName || options}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Brands'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Brands'
                          color='error'
                          error={get(errors, 'brands.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listOutlets?.data || []}
                      onChange={(e, values) => onChangeOutlets(values)}
                      getOptionLabel={(options: any) => options.outletName}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.outletName}
                          </li>
                        )
                      }}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return listOutlets?.data?.length ? [{ outletName: 'Select All' }, ...filtered] : [...filtered]
                      }}
                      fullWidth
                      value={outletValue}
                      disabled={paramsBrand.length === 0 ? true : false}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Outlet'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Outlet'
                          color='error'
                          error={get(errors, 'outlets.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listMenuCategory?.data || []}
                      onChange={(e, values) => onChangeMenuCategory(values)}
                      getOptionLabel={(options: any) => options}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return listMenuCategory?.data?.length ? ['Select All', ...filtered] : [...filtered]
                      }}
                      disabled={paramsOutlet.length === 0 ? true : false}
                      value={menuCategoryValue}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Parent Menu Category'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Parent Menu Category'
                          color='error'
                          error={get(errors, 'parentCategoryMenu.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={
                        listCategoryOutlets?.data?.map((e: any) => ({
                          ...e,
                          label: `${e?.descCategoryOutlet} - ${e?.nameCategoryOutlet}`
                        })) || []
                      }
                      value={categoryOutletValue}
                      onChange={(e, values) => onChangeCategoryOutlets(values)}
                      getOptionLabel={(options: any) => options.label}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.label}
                          </li>
                        )
                      }}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return listCategoryOutlets?.data?.length
                          ? [{ label: 'Select All' }, ...filtered]
                          : [...filtered]
                      }}
                      disabled={paramsOutlet.length === 0 ? true : false}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Category (Outlet)'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Category (Outlet)'
                          color='error'
                          error={get(errors, 'categoryOutlets.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={
                        listProducts?.data?.map((e: any, i: number) => ({
                          no: i,
                          productName: e?.productName,
                          id: e?.id
                        })) || []
                      }
                      value={prodcutValue}
                      onChange={(e, values) => onChangeProduct(values)}
                      getOptionLabel={(options: any) => options.productName}
                      fullWidth
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return listProducts?.data?.length
                          ? [{ productName: 'Select All', id: 0 }, ...filtered]
                          : [...filtered]
                      }}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.no}>
                            {option.productName}
                          </li>
                        )
                      }}
                      disabled={paramsCategoryOutlet.length === 0 ? true : false}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Product Item'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Product Item'
                          color='error'
                          error={get(errors, 'products.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listCategoryGeneral?.data || []}
                      onChange={(e, values) => onChangeCategoryGeneral(values)}
                      getOptionLabel={(options: any) => options.categoryGeneral}
                      value={categoryGeneralValue}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.categoryId}>
                            {option.categoryGeneral}
                          </li>
                        )
                      }}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return [{ categoryGeneral: 'Select All' }, ...filtered]
                      }}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Category (General)'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Category (General)'
                          color='error'
                          error={get(errors, 'categories.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listCustomerGroup?.data || []}
                      onChange={(e, values) => onChangeCustomerGroup(values)}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return [{ groupName: 'Select All' }, ...filtered]
                      }}
                      getOptionLabel={(options: any) => options.groupName || options}
                      fullWidth
                      value={customerGroupValue}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.groupName}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Customer Group'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Customer Group'
                          color='error'
                          error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listCustomerGroup?.data || []}
                      onChange={(_, values) => setValue('excludeCustomerGroup', values)}
                      getOptionLabel={(options: any) => options.groupName}
                      fullWidth
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.categoryId}>
                            {option.groupName}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Exclude Customer Group'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Exclude Customer Group'
                          color='error'
                          error={get(errors, 'excludeCustomerGroup.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={listTier?.data || []}
                      onChange={(e, values) => onChangeCustomerTier(values)}
                      getOptionLabel={(options: any) => options.tierName || options}
                      value={customerTierValue}
                      fullWidth
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      defaultValue={[]}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Membership Tier'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Membership Tier'
                          color='error'
                          error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </>
              )}
              {isMembership &&
                fields.map((_, index) => {
                  return (
                    <>
                      <Grid item xs={12} md={5}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listTier?.data || []}
                          fullWidth
                          getOptionLabel={(options: any) => options?.tierName}
                          onChange={(e, values) => onChangeTier(values, index)}
                          renderInput={(params: any) => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Choose Membership Tiers'
                              size='small'
                              label='Membership Tiers'
                              id='outlined-search'
                              color='error'
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} md={5}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Coins'
                          id='outlined-search'
                          fullWidth
                          onKeyPress={event => {
                            if (!/[0-9]/.test(event.key)) {
                              event.preventDefault()
                            }
                          }}
                          onChange={(e: any) => onChangeCoin(e.target.value, index)}
                          placeholder='Enter Coins'
                          color='error'
                          error={get(errors, 'coin1.message', '') === '' ? false : true}
                        />
                      </Grid>
                      <Grid item xs={12} sm={2}>
                        <Box className='demo-space-x' sx={{ mt: 1 }}>
                          {fields?.length > 1 && (
                            <ImgStyled
                              sx={{ mr: 1 }}
                              src={'/images/icon/icon-remove-group.png'}
                              alt='Icon Remove'
                              onClick={() => removeField(index)}
                            />
                          )}
                          {fields?.length - 1 === index && fields?.length !== listTier?.total && (
                            <ImgStyled
                              src={'/images/icon/icon-add-group.png'}
                              alt='Icon Add'
                              onClick={() => addField()}
                            />
                          )}
                        </Box>
                      </Grid>
                    </>
                  )
                })}

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    pl: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val, 'active'))}
                  >
                    Publish
                  </Button>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      router.push(`/coins-management`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'draft'))}
                >
                  Save As Draft
                </Button>
              </Box>
            </Grid>
          </form>
        </CardContent>
      </Card>
    )
  }, [
    register,
    errors,
    isMembership,
    isRefferal,
    isTransaction,
    rewardBasedOption,
    rewardValue,
    listBrands?.data,
    brandValue,
    listOutlets?.data,
    outletValue,
    paramsBrand.length,
    listMenuCategory?.data,
    paramsOutlet.length,
    menuCategoryValue,
    listCategoryOutlets?.data,
    categoryOutletValue,
    listProducts?.data,
    prodcutValue,
    paramsCategoryOutlet.length,
    listCategoryGeneral?.data,
    categoryGeneralValue,
    listCustomerGroup?.data,
    customerGroupValue,
    listTier?.data,
    listTier?.total,
    customerTierValue,
    fields,
    mutation?.isLoading,
    handleSubmit,
    onChangeCoinsType,
    setValue,
    onChangeBrands,
    filter,
    onChangeOutlets,
    onChangeMenuCategory,
    onChangeCategoryOutlets,
    onChangeProduct,
    onChangeCategoryGeneral,
    onChangeCustomerGroup,
    onChangeCustomerTier,
    onChangeTier,
    onChangeCoin,
    removeField,
    addField,
    onSubmit,
    router
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddProgram
