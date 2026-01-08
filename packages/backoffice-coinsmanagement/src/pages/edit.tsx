import React, { useMemo, useState, useCallback, useEffect, useContext } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  Autocomplete,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  InputAdornment,
  createFilterOptions
} from '@mui/material'
import { styled } from '@mui/material/styles'
import * as Utils from '@backoffice/utils'
import { useForm } from 'react-hook-form'
import LinearProgress from '@mui/material/LinearProgress'
import {
  useGetlistCategory,
  useGetlistBrand,
  useGetlistProduct,
  useEditProgram,
  useGetListCategoryOutlet,
  useGetListOutlet,
  useGetDetailCoin,
  useGetListTier,
  useGetListCustomerGroup,
  useGetListMenuCategory
} from '../hook/index'
import moment from 'moment'
import { useRouter } from 'next/router'
import { get, isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { NumericFormat } from 'react-number-format'
import { IFormInput } from 'src/types'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  coinID: string
  status: string
}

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

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  }
}

export function EditProgram(props: IProps) {
  const { coinID, status } = props

  //QUERY
  const router = useRouter()
  const mutation = useEditProgram({ coinID: coinID })
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const filter = createFilterOptions()
  const { data: dataDetailCoin, refetch } = useGetDetailCoin({
    coinID
  })
  const {
    register,
    handleSubmit,
    reset,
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
  const { data: listProducts } = useGetlistProduct({ categoryOutletIds: paramsCategoryOutlet })
  const { data: listCategoryGeneral } = useGetlistCategory()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listTier } = useGetListTier()
  const { data: listMenuCategory } = useGetListMenuCategory({ outletIds: paramsOutlet })

  //STATE
  const [defaultValNumeric, setDefaultValNumeric] = useState<any>({
    maxCashback: dataDetailCoin?.data?.maxCashback,
    kuota: dataDetailCoin?.data?.kuota,
    minTransaction: dataDetailCoin?.data?.minTransaction,
    maxTransaction: dataDetailCoin?.data?.maxTransaction,
    rewardValue: dataDetailCoin?.data?.rewardValue
  })

  const [isRefferal, setIsRefferal] = useState<boolean>(false)
  const [isMembership, setIsMembership] = useState<boolean>(false)
  const [isTransaction, setIsTransaction] = useState<boolean>(false)
  const [defaultType, setDefaultType] = useState<any>()
  const [defaultAccCoin, setDefaultAccCoin] = useState<any>()
  const [defaultBasedOn, setDefaultBasedOn] = useState<any>()
  const [defaultTypeTransaction, setDefaultTypeTransaction] = useState<any>()
  const [fields, setFields] = useState<any>([{ tierId: '', tierName: '', value: 0 }])

  const [brandValue, setBrandValue] = useState<any>([])
  const [menuCategoryValue, setMenuCategoryValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [categoryOutletValue, setCategoryOutletValue] = useState<any>([])
  const [productValue, setProductValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [exCustomerGroupValue, setExCustomerGroupValue] = useState<any>([])
  const [customerTierValue, setCustomerTierValue] = useState<any>([])

  //Set Default Value
  useEffect(() => {
    if (
      !isEmpty(dataDetailCoin?.data) &&
      !isEmpty(listTier?.data) &&
      !isEmpty(listCustomerGroup?.data) &&
      !isEmpty(listBrands?.data) &&
      !isEmpty(listCategoryGeneral?.data)
    ) {
      setValue('name', dataDetailCoin?.data?.name)
      setValue('referrer', dataDetailCoin?.data?.referrer)
      setValue('referee', dataDetailCoin?.data?.referee)
      setValue('validFrom', dataDetailCoin?.data?.validFrom)
      setValue('validTo', dataDetailCoin?.data?.validTo)
      setValue('expiredCoin', dataDetailCoin?.data?.expiredCoin)

      //set value coin type
      setValue('type', dataDetailCoin?.data?.type)
      setIsRefferal(dataDetailCoin?.data?.type === 'referral')
      setIsMembership(dataDetailCoin?.data?.type === 'membership')
      setIsTransaction(dataDetailCoin?.data?.type === 'transaction')
      setDefaultType(
        coinsTypeOptions.find(e => e.value === dataDetailCoin?.data?.type) ?? { label: 'Mission', value: 'Mission' }
      )

      //set value accumulation coins
      setValue('sourceAccumulation', dataDetailCoin?.data?.sourceAccumulation)
      setDefaultAccCoin(accumulationCoinsOptions.find(e => e.value === dataDetailCoin?.data?.sourceAccumulation))

      //set value type transaction
      setValue('typeTransaction', dataDetailCoin?.data?.typeTransaction)
      setDefaultTypeTransaction(typeTransactionOptions.find(e => e.value === dataDetailCoin?.data?.typeTransaction))

      //set value reward type
      setValue('rewardType', dataDetailCoin?.data?.rewardType)
      setDefaultBasedOn(
        rewardBasedOnOptions.find(e => e.value === dataDetailCoin?.data?.rewardType) ?? { label: '', value: '' }
      )

      //set multiple value
      setValue('brands', dataDetailCoin?.data?.brands)
      setBrandValue(
        !dataDetailCoin?.data?.brands?.length && dataDetailCoin?.data?.type !== 'membership'
          ? ['Select All']
          : listBrands?.data?.filter((e: any) => dataDetailCoin?.data?.brands?.find((f: any) => e?.brandId === f?.id))
      )

      setValue('outlets', dataDetailCoin?.data?.outlets)
      setOutletValue(
        !dataDetailCoin?.data?.outlets?.length && dataDetailCoin?.data?.type !== 'membership'
          ? [{ outletName: 'Select All' }]
          : dataDetailCoin?.data?.outlets
      )

      setValue('parentCategoryMenu', dataDetailCoin?.data?.parentCategoryMenus)
      setMenuCategoryValue(
        !dataDetailCoin?.data?.parentCategoryMenus?.length ? ['Select All'] : dataDetailCoin?.data?.parentCategoryMenus
      )
      setParamsMenuCategory(dataDetailCoin?.data?.parentCategoryMenus)
      setParamsOutlet(
        !dataDetailCoin?.data?.outlets?.length && dataDetailCoin?.data?.type !== 'membership'
          ? []
          : dataDetailCoin?.data?.outlets?.map((e: any) => e?.id)
      )

      setValue('categoryOutlets', dataDetailCoin?.data?.categoryOutlets)
      setCategoryOutletValue(
        !dataDetailCoin?.data?.categoryOutlets?.length && dataDetailCoin?.data?.type !== 'membership'
          ? [{ label: 'Select All' }]
          : dataDetailCoin?.data?.categoryOutlets?.map((e: any) => ({ label: `${e?.parent} - ${e?.name}` }))
      )

      setValue('products', dataDetailCoin?.data?.products)
      setProductValue(
        !dataDetailCoin?.data?.products?.length && dataDetailCoin?.data?.type !== 'membership'
          ? [{ productName: 'Select All' }]
          : dataDetailCoin?.data?.products
      )

      setValue('categories', dataDetailCoin?.data?.categoryGenerals)
      setCategoryGeneralValue(
        !dataDetailCoin?.data?.categoryGenerals?.length && dataDetailCoin?.data?.type !== 'membership'
          ? [{ categoryGeneral: 'Select All', categoryId: 0 }]
          : listCategoryGeneral?.data?.filter((e: any) =>
              dataDetailCoin?.data?.categoryGenerals?.find((f: any) => e?.categoryId === f?.id)
            )
      )

      setValue('customerGroups', dataDetailCoin?.data?.customerGroups)
      setCustomerGroupValue(
        !dataDetailCoin?.data?.customerGroups?.length && dataDetailCoin?.data?.type !== 'membership'
          ? [{ groupName: 'Select All' }]
          : listCustomerGroup?.data?.filter((e: any) =>
              dataDetailCoin?.data?.customerGroups?.find((f: any) => e?.id === f?.id)
            )
      )

      setValue('excludeCustomerGroup', dataDetailCoin?.data?.excludeCustomerGroup)
      setExCustomerGroupValue(
        listCustomerGroup?.data?.filter((e: any) =>
          dataDetailCoin?.data?.excludeCustomerGroup?.find((f: any) => e?.id === f?.id)
        )
      )

      setValue('customerTiers', dataDetailCoin?.data?.customerTiers)
      setCustomerTierValue(
        !dataDetailCoin?.data?.customerTiers?.length && dataDetailCoin?.data?.type !== 'membership'
          ? ['Select All']
          : listTier?.data?.filter((e: any) =>
              dataDetailCoin?.data?.customerTiers?.find((f: any) => e?.id === f?.tierId)
            )
      )

      //set numeric value
      setValue('maxCashback', dataDetailCoin?.data?.maxCashback)
      setValue('kuota', dataDetailCoin?.data?.kuota)
      setValue('minTransaction', dataDetailCoin?.data?.minTransaction)
      setValue('maxTransaction', dataDetailCoin?.data?.maxTransaction)
      setValue('rewardValue', dataDetailCoin?.data?.rewardValue)
      setDefaultValNumeric({
        maxCashback: dataDetailCoin?.data?.maxCashback,
        kuota: dataDetailCoin?.data?.kuota,
        minTransaction: dataDetailCoin?.data?.minTransaction,
        maxTransaction: dataDetailCoin?.data?.maxTransaction,
        rewardValue: dataDetailCoin?.data?.rewardValue
      })

      //set tiers value
      if (!dataDetailCoin?.data?.tiers?.length) {
        setFields([{ tierId: '', tierName: '', value: 0 }])
      } else {
        setFields(dataDetailCoin?.data?.tiers)
      }
    }
  }, [dataDetailCoin?.data, listBrands?.data, listCategoryGeneral, listCustomerGroup?.data, listTier?.data, setValue])

  //FUNCTIONS
  const addField = useCallback(() => {
    setFields([...fields, { tierId: '', tierName: '', value: 0 }])
  }, [fields])

  const removeField = useCallback(
    (index: any) => {
      const values = [...fields]
      values.splice(index, 1)
      setFields(values)
    },
    [fields]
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
        setParamsBrand(values?.map((e: any) => e?.brandId || e?.id))
      }
      setParamsOutlet([])
      setValue('outlets', [])
      setOutletValue([])
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setValue('products', [])
      setMenuCategoryValue([])
      setParamsMenuCategory([])
      setValue('parentCategoryMenu', [])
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
      setMenuCategoryValue([])
      setParamsMenuCategory([])
      setValue('parentCategoryMenu', [])
      setValue('products', [])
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

  const onChangeCoinsType = useCallback(
    (values: any) => {
      setValue('type', values)
      if (values?.label === 'Referral') {
        setIsRefferal(true)
        setIsMembership(false)
        setIsTransaction(false)
        setDefaultTypeTransaction({ label: '', value: '' })
        setValue('typeTransaction', null)
        setValue('maxTransaction', 0)
        setDefaultValNumeric({
          ...defaultValNumeric,
          maxTransaction: 0
        })
        setFields([])
      } else if (values?.label === 'Membership') {
        setIsMembership(true)
        setIsRefferal(false)
        setIsTransaction(false)
        setFields([{ tierId: '', tierName: '', value: 0 }])
        setValue('sourceAccumulation', null)
        setDefaultAccCoin({ label: '', value: '' })
        setValue('referrer', null)
        setValue('referee', null)
        setValue('typeTransaction', null)
        setDefaultTypeTransaction({ label: '', value: '' })
        setValue('rewardType', null)
        setDefaultBasedOn({ label: '', value: '' })
        setValue('rewardValue', 0)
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
        setValue('products', [])
        setProductValue([])
        setValue('categories', [])
        setCategoryGeneralValue([])
        setValue('customerGroups', [])
        setCustomerGroupValue([])
        setValue('customerTiers', [])
        setCustomerTierValue([])
        setValue('excludeCustomerGroup', [])
        setExCustomerGroupValue([])
        setDefaultValNumeric({
          maxCashback: 0,
          kuota: 0,
          minTransaction: 0,
          maxTransaction: 0,
          rewardValue: 0
        })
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
        setDefaultTypeTransaction({ label: '', value: '' })
        setValue('maxTransaction', 0)
        setDefaultValNumeric({
          ...defaultValNumeric,
          maxTransaction: 0
        })
        setFields([])
      }
    },
    [defaultValNumeric, setValue]
  )

  const onSubmit = useCallback(
    (val: IFormInput, status: string) => {
      if (moment(val?.validTo).format('YYYY-MM-DD') < moment(val?.validFrom).format('YYYY-MM-DD')) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Valid to cannot be less than the valid from date'
          })
        )
      } else {
        try {
          mutation.mutate(
            {
              ...val,
              type: coinsTypeOptions.find((x: any) => x?.label === val.type || x?.value === val.type)?.value,
              sourceAccumulation:
                accumulationCoinsOptions.find(
                  (x: any) => x?.label === val.sourceAccumulation || x?.value === val.sourceAccumulation
                )?.value ?? 'none',
              referrer: val?.referrer ? Number(val?.referrer) : null,
              referee: val?.referee ? Number(val?.referee) : null,
              rewardType:
                rewardBasedOnOptions.find((x: any) => x?.label === val?.rewardType || x?.value === val?.rewardType)
                  ?.value ?? 'none',
              typeTransaction:
                typeTransactionOptions.find(
                  (x: any) => x?.label === val?.typeTransaction || x?.value === val?.typeTransaction
                )?.value ?? null,
              status: status ? status : val.status ? val.status : 'active',
              brands:
                val?.brands?.length === listBrands?.data?.length
                  ? []
                  : val?.brands?.map((e: any) => e?.brandId || e?.id) ?? [],
              outlets: val?.outlets?.length === listOutlets?.data?.length ? [] : val?.outlets?.map((e: any) => e?.id),
              categoryOutlets:
                val?.categoryOutlets?.length === listCategoryOutlets?.data?.length
                  ? []
                  : val?.categoryOutlets?.map((e: any) => e?.id) ?? [],
              products:
                val?.products?.length === listProducts?.data?.length ? [] : val?.products?.map((e: any) => e?.id) ?? [],
              categories:
                val?.categories?.length === listCategoryGeneral?.data?.length
                  ? []
                  : val?.categories?.map((e: any) => e?.categoryId || e?.id) ?? [],
              customerTiers:
                val?.customerTiers?.length === listTier?.data?.length
                  ? []
                  : val?.customerTiers?.map((e: any) => e?.id || e?.tierId) ?? [],
              parentCategoryMenu:
                val?.parentCategoryMenu === listMenuCategory?.data?.length
                  ? []
                  : val?.parentCategoryMenu?.map((e: any) => e) ?? [],
              customerGroups:
                val?.customerGroups?.length === listCustomerGroup?.data?.length
                  ? []
                  : val?.customerGroups?.map((e: any) => e?.id) ?? [],
              excludeCustomerGroup: val?.excludeCustomerGroup?.map((e: any) => e?.id) ?? [],
              tiers: fields?.filter((e: any) => e?.tierId && e?.value) ?? []
            },
            {
              onSuccess(data: any) {
                if (data) {
                  router.push(`/coins-management`)
                  refetch()
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Edit Program'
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
      }
    },
    [
      dispatch,
      mutation,
      listBrands?.data?.length,
      listOutlets?.data?.length,
      listCategoryOutlets?.data?.length,
      listProducts?.data?.length,
      listCategoryGeneral?.data?.length,
      listTier?.data?.length,
      listMenuCategory?.data?.length,
      listCustomerGroup?.data?.length,
      fields,
      router,
      refetch
    ]
  )

  const RenderForm = useMemo(() => {
    if (!defaultType?.label) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <Card>
        <CardHeader title='View Detail Program' />
        <CardContent>
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Coins Name'
                  fullWidth
                  disabled={
                    defaultType.label === 'Mission' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  placeholder='Enter Coins Name'
                  defaultValue={dataDetailCoin?.data?.name}
                  {...register('name', {
                    required: 'This is required'
                  })}
                  sx={style}
                  color='error'
                  InputLabelProps={{ shrink: true }}
                  error={get(errors, 'name.message', '') === '' ? false : true}
                  helperText={get(errors, 'name.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={isMembership ? 12 : 6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={coinsTypeOptions}
                  defaultValue={defaultType}
                  fullWidth
                  onChange={(e, values) => onChangeCoinsType(values)}
                  disabled={
                    dataDetailCoin?.data?.status !== 'draft' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('type', {
                        required: 'This is required.'
                      })}
                      defaultValue={defaultType?.label}
                      className='form-control'
                      placeholder='Choose Coins Type'
                      sx={style}
                      size='small'
                      color='error'
                      label='Coins Type '
                      InputLabelProps={{ shrink: true }}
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
                    defaultValue={defaultAccCoin}
                    fullWidth
                    disabled={
                      dataDetailCoin?.data?.status !== 'draft' ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('sourceAccumulation', {
                          required: 'This is required.'
                        })}
                        defaultValue={defaultAccCoin?.label}
                        className='form-control'
                        placeholder='Choose Accumulation Coins'
                        size='small'
                        sx={style}
                        color='error'
                        label='Accumulation Coins'
                        InputLabelProps={{ shrink: true }}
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
                      sx={style}
                      placeholder='Enter Referrer'
                      {...register('referrer', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailCoin?.data?.referrer}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                      sx={style}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      defaultValue={dataDetailCoin?.data?.referee}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      InputLabelProps={{ shrink: true }}
                      color='error'
                      error={get(errors, 'referee.message', '') === '' ? false : true}
                      helperText={get(errors, 'referrer.message', undefined)}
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
                  sx={style}
                  {...register('validFrom', {
                    required: 'This is required.'
                  })}
                  defaultValue={dataDetailCoin?.data?.validFrom}
                  color='error'
                  InputLabelProps={{ shrink: true }}
                  disabled={
                    dataDetailCoin?.data?.status !== 'draft' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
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
                  sx={style}
                  disabled={
                    dataDetailCoin?.data?.status !== 'draft' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  fullWidth
                  {...register('validTo', {
                    required: 'This is required.'
                  })}
                  InputLabelProps={{ shrink: true }}
                  defaultValue={dataDetailCoin?.data?.validTo}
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
                    defaultValue={defaultTypeTransaction}
                    fullWidth
                    disabled={
                      dataDetailCoin?.data?.status !== 'draft' ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('typeTransaction', {
                          required: 'This is required.'
                        })}
                        defaultValue={defaultTypeTransaction?.label}
                        className='form-control'
                        sx={style}
                        placeholder='Type Transaction'
                        size='small'
                        color='error'
                        label='Type Transaction Coins'
                        InputLabelProps={{ shrink: true }}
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
                      defaultValue={defaultBasedOn}
                      onChange={(e, values: any) => {
                        setDefaultBasedOn({ label: values?.label, value: values?.label })
                        setValue('rewardType', values)
                      }}
                      fullWidth
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardType', {
                            required: 'This is required.'
                          })}
                          defaultValue={defaultBasedOn.label}
                          className='form-control'
                          sx={style}
                          placeholder='Choose Reward Based On'
                          size='small'
                          color='error'
                          label='Reward Based On'
                          InputLabelProps={{ shrink: true }}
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
                      label={defaultBasedOn?.label ? defaultBasedOn?.label : 'Choose Reward Based On'}
                      fullWidth
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={(val: any) => setValue('rewardValue', val.floatValue)}
                      sx={style}
                      customInput={TextField}
                      placeholder={defaultBasedOn?.label ? `Enter ${defaultBasedOn?.label}` : ''}
                      {...register('rewardValue', {
                        required: 'This is required',
                        max: {
                          value: defaultBasedOn?.label === 'Percent (%)' ? 100 : 999999999999999999,
                          message: 'Max Limit Percent' // JS only: <p>error message</p> TS only support string
                        }
                      })}
                      value={defaultValNumeric?.rewardValue}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Typography
                              sx={{
                                display: `${defaultBasedOn?.label === 'Percent (%)' ? 'block' : 'none'}`,
                                color: '#9ea0ab'
                              }}
                            >
                              %
                            </Typography>
                          </InputAdornment>
                        )
                      }}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      disabled={!defaultBasedOn?.label || dataDetailCoin?.data?.status !== 'draft'}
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
                      sx={style}
                      placeholder='Enter Max. Cashback'
                      thousandSeparator='.'
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      decimalSeparator=','
                      value={defaultValNumeric?.maxCashback}
                      onValueChange={val => setValue('maxCashback', val.floatValue)}
                      {...register('maxCashback', {
                        required: 'This is required'
                      })}
                      color='error'
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                      sx={style}
                      value={defaultValNumeric?.kuota}
                      onValueChange={val => setValue('kuota', val.floatValue)}
                      {...register('kuota', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      error={get(errors, 'kuota.message', '') === '' ? false : true}
                      helperText={get(errors, 'kuota.message', undefined)}
                    />
                    {errors?.kuota && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.kuota?.message}</>
                      </FormHelperText>
                    )}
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
                      sx={style}
                      decimalSeparator=','
                      value={defaultValNumeric?.minTransaction}
                      onValueChange={val => setValue('minTransaction', val.floatValue)}
                      {...register('minTransaction', {
                        required: 'This is required'
                      })}
                      color='error'
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                        sx={style}
                        customInput={TextField}
                        label='Max. Transaction'
                        placeholder='Enter Max. Transaction'
                        thousandSeparator='.'
                        InputProps={{
                          startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                        }}
                        decimalSeparator=','
                        value={defaultValNumeric.maxTransaction}
                        onValueChange={val => setValue('maxTransaction', val.floatValue)}
                        {...register('maxTransaction', {
                          required: 'This is required'
                        })}
                        color='error'
                        disabled={
                          dataDetailCoin?.data?.status !== 'draft' ||
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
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
                  sx={style}
                  customInput={TextField}
                  label='Expired Days'
                  placeholder='Enter Expired Days'
                  InputLabelProps={{ shrink: true }}
                  defaultValue={dataDetailCoin?.data?.expiredCoin}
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
                  disabled={
                    dataDetailCoin?.data?.status !== 'draft' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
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
                      id='combo-box-demo'
                      options={listBrands?.data || []}
                      value={brandValue}
                      onChange={(e, values) => onChangeBrands(values)}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      getOptionLabel={(options: any) => options.name || options.brandName || options}
                      fullWidth
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Brands'
                          sx={style}
                          size='small'
                          label='Brands'
                          color='error'
                          error={get(errors, 'brands.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      options={listOutlets?.data || []}
                      onChange={(e, values) => onChangeOutlets(values)}
                      value={outletValue}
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
                      getOptionLabel={(options: any) => options.name || options.outletName || options}
                      fullWidth
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' || paramsBrand?.length === 0
                          ? true
                          : false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Outlet'
                          sx={style}
                          size='small'
                          label='Outlet'
                          color='error'
                          error={get(errors, 'outlets.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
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
                      value={menuCategoryValue}
                      disabled={dataDetailCoin?.data?.status !== 'draft' || paramsOutlet?.length === 0 ? true : false}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          sx={style}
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
                      id='combo-box-demo'
                      options={
                        listCategoryOutlets?.data?.map((e: any) => ({
                          ...e,
                          label: `${e?.descCategoryOutlet} - ${e?.nameCategoryOutlet}`
                        })) || []
                      }
                      value={categoryOutletValue}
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
                      onChange={(e, values) => onChangeCategoryOutlets(values)}
                      getOptionLabel={(options: any) => options.label || options.name || options}
                      fullWidth
                      disabled={dataDetailCoin?.data?.status !== 'draft' || paramsOutlet?.length === 0 ? true : false}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Category (Outlet)'
                          sx={style}
                          size='small'
                          label='Category (Outlet)'
                          color='error'
                          error={get(errors, 'categoryOutlets.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      options={
                        listProducts?.data?.map((e: any, i: number) => ({
                          no: i,
                          productName: e?.productName,
                          id: e?.id
                        })) || []
                      }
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
                      onChange={(e, values) => onChangeProduct(values)}
                      getOptionLabel={(options: any) => options.name || options.productName}
                      fullWidth
                      value={productValue}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' || paramsCategoryOutlet?.length === 0 ? true : false
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Product Item'
                          size='small'
                          sx={style}
                          label='Product Item'
                          color='error'
                          error={get(errors, 'products.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      options={listCategoryGeneral?.data || []}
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
                      onChange={(e, values) => onChangeCategoryGeneral(values)}
                      getOptionLabel={(options: any) => options.name || options.categoryGeneral}
                      fullWidth
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Category (General)'
                          size='small'
                          sx={style}
                          defaultValue={dataDetailCoin?.data?.categoryGenerals}
                          label='Category (General)'
                          color='error'
                          error={get(errors, 'categories.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      fullWidth
                      id='combo-box-demo'
                      value={customerGroupValue}
                      options={listCustomerGroup?.data || []}
                      onChange={(e, values) => onChangeCustomerGroup(values)}
                      getOptionLabel={(options: any) => options.name || options.groupName || options}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return [{ groupName: 'Select All' }, ...filtered]
                      }}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                          sx={style}
                          label='Customer Group'
                          color='error'
                          error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      fullWidth
                      disablePortal
                      id='combo-box-demo'
                      defaultValue={exCustomerGroupValue}
                      options={listCustomerGroup?.data || []}
                      getOptionLabel={(options: any) => options.groupName || options.name}
                      onChange={(e, values) => setValue('excludeCustomerGroup', values)}
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                          sx={style}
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
                      id='combo-box-demo'
                      disabled={
                        dataDetailCoin?.data?.status !== 'draft' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
                      options={listTier?.data || []}
                      onChange={(e, values) => onChangeCustomerTier(values)}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      getOptionLabel={(options: any) => options.tierName || options}
                      value={customerTierValue}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Membership Tier'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Membership Tier'
                          color='error'
                          sx={style}
                          error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </>
              )}

              {isMembership && fields
                ? fields.map((field: any, index: number) => {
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
                            defaultValue={field}
                            disabled={
                              dataDetailCoin?.data?.status !== 'draft' ||
                              !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                            }
                            renderInput={(params: any) => (
                              <TextField
                                {...params}
                                defaultValue={field.tierName}
                                className='form-control'
                                placeholder='Choose Membership Tiers'
                                size='small'
                                sx={style}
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
                            defaultValue={field.value}
                            disabled={
                              dataDetailCoin?.data?.status !== 'draft' ||
                              !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                            }
                            sx={style}
                            onChange={(e: any) => onChangeCoin(e.target.value, index)}
                            placeholder='Enter Coins'
                            color='error'
                            error={get(errors, 'coin1.message', '') === '' ? false : true}
                          />
                        </Grid>
                        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && status === 'draft' && (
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
                        )}
                      </>
                    )
                  })
                : null}
              {dataDetailCoin?.data?.status !== 'draft' && (
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl
                    disabled={
                      defaultType?.label === 'Mission' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    fullWidth
                  >
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={dataDetailCoin?.data?.status}
                    >
                      <FormControlLabel
                        value={'active'}
                        control={
                          <Radio
                            size='small'
                            {...register('status', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={'inActive'}
                        control={
                          <Radio
                            size='small'
                            {...register('status', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                    {errors?.status && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.status?.message}</>
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              )}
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
                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button
                      size='medium'
                      variant='contained'
                      sx={{ display: defaultType?.label === 'Mission' ? 'none' : 'blcok' }}
                      disabled={mutation?.isLoading}
                      onClick={handleSubmit(val => onSubmit(val, ''))}
                    >
                      {dataDetailCoin?.data?.status === 'draft' ? 'Publish' : 'Save Changes'}
                    </Button>
                  )}
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      reset({
                        name: '',
                        type: '',
                        sourceAccumulation: '',
                        referrer: 0,
                        referee: 0,
                        validFrom: '',
                        validTo: '',
                        rewardType: '',
                        rewardValue: 0,
                        maxCashback: 0,
                        kuota: 0,
                        minTransaction: 0,
                        maxTransaction: 0,
                        expiredCoin: 0,
                        status: '',
                        brands: [],
                        categories: [],
                        products: [],
                        customerGroups: [],
                        tiers: []
                      })
                      router.push(`/coins-management`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    sx={{
                      display: `${dataDetailCoin?.data?.status === 'draft' ? 'block' : 'none'}`
                    }}
                    disabled={mutation?.isLoading}
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={handleSubmit(val => onSubmit(val, 'draft'))}
                  >
                    Save As Draft
                  </Button>
                )}
              </Box>
            </Grid>
          </form>
        </CardContent>
      </Card>
    )
  }, [
    defaultType,
    ability,
    router,
    dataDetailCoin?.data?.name,
    dataDetailCoin?.data?.status,
    dataDetailCoin?.data?.referrer,
    dataDetailCoin?.data?.referee,
    dataDetailCoin?.data?.validFrom,
    dataDetailCoin?.data?.validTo,
    dataDetailCoin?.data?.expiredCoin,
    dataDetailCoin?.data?.categoryGenerals,
    register,
    errors,
    isMembership,
    defaultAccCoin,
    isRefferal,
    isTransaction,
    defaultTypeTransaction,
    defaultBasedOn,
    defaultValNumeric?.rewardValue,
    defaultValNumeric?.maxCashback,
    defaultValNumeric?.kuota,
    defaultValNumeric?.minTransaction,
    defaultValNumeric.maxTransaction,
    listBrands?.data,
    brandValue,
    listOutlets?.data,
    outletValue,
    paramsBrand?.length,
    listMenuCategory?.data,
    menuCategoryValue,
    listCategoryOutlets?.data,
    categoryOutletValue,
    paramsOutlet?.length,
    listProducts?.data,
    productValue,
    paramsCategoryOutlet?.length,
    listCategoryGeneral?.data,
    categoryGeneralValue,
    customerGroupValue,
    listCustomerGroup?.data,
    exCustomerGroupValue,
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
    status,
    onChangeTier,
    onChangeCoin,
    removeField,
    addField,
    onSubmit,
    reset
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditProgram
