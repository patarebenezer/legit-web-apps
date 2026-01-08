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
  createFilterOptions,
  Switch,
  FormControlLabel
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import {
  useGetListCategoryGroup,
  useGetListCategoryGeneral,
  useGetlistBrand,
  useAddVoucher,
  useGetListCustomerGroup,
  useGetListOutlet,
  useGetListCategoryOutlet,
  useGetlistProduct,
  useGetTierList
} from '../hook/index'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { Dropzone, ModalAddAutomatic } from 'src/components'
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IPropsVoucher } from 'src/types'

//Options Dropdown
const voucherTypeOptions = [
  { label: 'First Transaction', value: 'FIRST_TRANSACTION' },
  { label: 'Transaction', value: 'TRANSACTION' },
  { label: 'Bundle', value: 'BUNDLE' }
]

const rewardBaseOnOptions: { label: string; value: string }[] = [
  { label: 'Amount', value: 'AMOUNT' },
  { label: 'Percent (%)', value: 'PERCENTAGE' },
  { label: 'Free Item', value: 'FREE_ITEM' }
]
const transactionTypeOptions: { label: string; value: string }[] = [
  { label: 'Dine In', value: 'DINE_IN' },
  { label: 'Delivery', value: 'DELIVERY' },
  { label: 'Pickup', value: 'TAKE_AWAY' },
  { label: 'Ongkir', value: 'ONGKIR' },
  { label: 'Dine In & Pickup', value: 'DINE_IN_TAKE_AWAY' },
  { label: 'Dine In & Delivery', value: 'DINE_IN_DELIVERY' },
  { label: 'Delivery & Pickup', value: 'DELIVERY_TAKE_AWAY' },
  { label: 'Dine In, Delivery & Pickup', value: 'DINE_IN_DELIVERY_TAKE_AWAY' }
]
const usedOptions: { label: string; value: string }[] = [
  { label: 'Once', value: 'ONCE' },
  { label: 'Once Birthday', value: 'ONCE_BIRTHDAY' },
  { label: 'Infinite', value: 'INFINITE' },
  { label: 'Daily', value: 'DAILY' },
  { label: 'Multiple', value: 'MULTIPLE' }
]

const hiddenVoucherOptions: { label: string; value: string }[] = [
  { label: 'Unique', value: 'UNIQUE' },
  { label: 'General', value: 'GENERAL' },
  { label: 'Not Set', value: 'NOT_SET' }
]

// text field style will more contrast when disabled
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

const DEFAULT_VALUE = {
  voucherId: '',
  voucherName: '',
  rewardBaseOn: '',
  amount: null,
  voucherType: '',
  voucherQuota: null,
  maxDiscount: 0,
  transactionType: '',
  minTransaction: null,
  pinPosition: null,
  used: '',
  details: '',
  termsAndConditions: '',
  brands: [],
  outlets: [],
  categoryOutlets: [],
  products: [],
  categoryGenerals: [],
  customerGroups: [],
  eVoucher: false,
  howToUse: '',
  autoApply: false,
  isGetCoin: true,
  categoryGroups: [],
  tiers: []
}

export function AddVoucher() {
  //QUERY
  const router = useRouter()
  const mutation = useAddVoucher()
  const dispatch = useAppDispatch()
  const filter = createFilterOptions()
  const {
    register,
    unregister,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsVoucher>({
    defaultValues: DEFAULT_VALUE
  })

  const watchValueMaxDiscount = watch('maxDiscount')

  //STATE & QUERY FOR HIERARCHY API
  const [paramsBrand, setParamsBrand] = useState<any>([])
  const [paramsOutlet, setParamsOutlet] = useState<any>([])
  const [paramsCategoryOutlet, setParamsCategoryOutlet] = useState<any>([])
  const [paramsCategoryGeneral, setParamsCategoryGeneral] = useState<any>([])
  const [paramsCategoryGroup, setParamsCategoryGroup] = useState<any>([])

  const { data: listBrands } = useGetlistBrand()
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand })
  const { data: listCategoryOutlets } = useGetListCategoryOutlet({ outletIds: paramsOutlet })
  const { data: listCategoryGroup } = useGetListCategoryGroup()
  const { data: listCategoryGeneral } = useGetListCategoryGeneral(paramsCategoryGroup)
  const { data: listProducts } = useGetlistProduct({
    categoryOutletIds: paramsCategoryOutlet,
    categoryGeneralIds: paramsCategoryGeneral
  })
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listTier } = useGetTierList()

  //LOCAL STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [rewardBasedOption, setRewardBasedOption] = useState<any>()
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [categoryOutletValue, setCategoryOutletValue] = useState<any>([])
  const [categoryGroupValue, setCategoryGroupValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [productValue, setProductValue] = useState<any>([])
  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const [maxDiscountValue, setMaxDiscountValue] = useState<any>()
  const [isEVoucher, setIsEVoucher] = useState(false)
  const [isAutoApply, setIsAutoApply] = useState(false)
  const [isReedemItem, setIsReedemItem] = useState(false)
  const [isBundle, setIsBundle] = useState<boolean>(false)
  const [isGetCoin, setIsGetCoin] = useState<boolean>(true)
  const [isSlashPrice, setIsSlashPrice] = useState<boolean>(false)
  const [isDaily, setIsDaily] = useState<boolean>(false)
  const [isMultiple, setIsMultiple] = useState<boolean>(false)
  const [isImageInfo, setIsImageInfo] = useState<boolean>(false)
  const [isHidden, setIsHidden] = useState<boolean>(false)
  const [isMission, setIsMission] = useState<boolean>(false)
  const [isAr, setIsAr] = useState<boolean>(false)
  const [isSurvey, setIsSurvey] = useState<boolean>(false)
  const [isDelivery, setIsDelivery] = useState<boolean>(false)
  const [isVoucherGeneral, setIsVoucherGeneral] = useState<boolean>(false)
  const [openModalAutomatic, setOpenModalAutomatic] = useState<boolean>(false)
  const [automaticValue, setAutomaticValue] = useState<any>(() => [])

  //FUNCTIONS
  const toggleModalAutomatic = useCallback(() => {
    setOpenModalAutomatic(!openModalAutomatic)
  }, [openModalAutomatic])

  const handleAddAutomatic = useCallback(() => {
    toggleModalAutomatic()
  }, [toggleModalAutomatic])

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values.some((e: any) => e === 'Select All')) {
        setParamsBrand(listBrands?.data.map((e: any) => e?.brandId))
        setBrandValue(['Select All'])
        setValue('brands', listBrands?.data.map((e: any) => e?.brandId))
      } else {
        setParamsBrand(values.map((e: any) => e?.brandId))
        setBrandValue(values.map((e: any) => e))
        setValue('brands', values.length === listBrands?.data ? [] : values.map((e: any) => e?.brandId))
      }
      setParamsOutlet([])
      setValue('outlets', [])
      setOutletValue([])
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setParamsCategoryGroup([])
      setCategoryGroupValue([])
      setValue('categoryGroups', [])
      setParamsCategoryGeneral([])
      setCategoryGeneralValue([])
      setValue('categoryGenerals', [])
      setValue('products', [])
      setProductValue([])
    },
    [setValue, listBrands]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values.some((e: any) => e.id === 0)) {
        setOutletValue([{ outletName: 'Select All', id: 0 }])
        setValue('outlets', [])
        setParamsOutlet(listOutlets?.data?.map((e: any) => e?.id))
      } else {
        setOutletValue(
          values?.length === listOutlets?.data?.length
            ? [{ outletName: 'Select All', id: 0 }]
            : values?.map((e: any) => ({ outletName: e?.outletName, id: e?.id }))
        )
        setValue('outlets', values?.length === listOutlets?.data?.length ? [] : values?.map((e: any) => e?.id))
        setParamsOutlet(values?.map((e: any) => e?.id))
      }
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setValue('products', [])
      setProductValue([])
    },
    [listOutlets?.data, setValue]
  )

  const onChangeCategoryOutlets = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setParamsCategoryOutlet(listCategoryOutlets?.data?.map((e: any) => e?.id))
        setCategoryOutletValue([{ nameCategoryOutlet: 'Select All', id: 0 }])
        setValue('categoryOutlets', [])
      } else {
        setParamsCategoryOutlet(values?.map((e: any) => e?.id))
        setCategoryOutletValue(
          values?.length === listCategoryOutlets?.data?.length
            ? [{ nameCategoryOutlet: 'Select All', id: 0 }]
            : values?.map((e: any) => ({ nameCategoryOutlet: e?.nameCategoryOutlet, id: e?.id }))
        )
        setValue(
          'categoryOutlets',
          values?.length === listCategoryOutlets?.data?.length ? [] : values?.map((e: any) => e?.id)
        )
      }
      setValue('products', [])
      setProductValue([])
    },
    [listCategoryOutlets?.data, setValue]
  )

  const onChangeCategoryGroups = useCallback(
    (values: any) => {
      if (values.some((e: any) => e === 'Select All')) {
        setParamsCategoryGroup(listCategoryGroup)
        setValue('categoryGroups', [])
        setCategoryGroupValue(['Select All'])
      } else {
        setParamsCategoryGroup(values)
        setValue('categoryGroups', values)
        setCategoryGroupValue(values)
      }
      setParamsCategoryGeneral([])
      setCategoryGeneralValue([])
      setValue('categoryGenerals', [])
      setValue('products', [])
      setProductValue([])
    },
    [setValue, listCategoryGroup]
  )

  const onChangeCategoryGeneral = useCallback(
    (values: any) => {
      if (values.some((e: any) => e.id === 0)) {
        setCategoryGeneralValue([{ categoryGeneral: 'Select All', id: 0 }])
        setParamsCategoryGeneral(listCategoryGeneral?.map((e: any) => e?.id))
        setValue('categoryGenerals', [])
      } else {
        setCategoryGeneralValue(
          values?.length === listCategoryGeneral?.length
            ? [{ categoryGeneral: 'Select All', id: 0 }]
            : values?.map((e: any) => ({ categoryGeneral: e?.categoryGeneral, id: e?.id }))
        )
        setParamsCategoryGeneral(values?.map((e: any) => e?.id))
        setValue(
          'categoryGenerals',
          values?.length === listCategoryGeneral?.length ? [] : values?.map((e: any) => e?.id)
        )
      }
      setValue('products', [])
      setProductValue([])
    },
    [listCategoryGeneral, setValue]
  )

  const onChangeProduct = useCallback(
    (values: any) => {
      if (!values.length) {
        setProductValue([])
        setValue('products', [])
      } else if (isReedemItem || rewardBasedOption === 'Free Item') {
        setProductValue([{ productName: values?.at(-1)?.productName, id: values?.at(-1)?.id }])
        setValue('products', [values.at(-1)?.id])
      } else {
        if (values.some((e: any) => e.id === 0)) {
          setProductValue([{ productName: 'Select All', id: 0 }])
          setValue('products', [])
        } else {
          setProductValue(
            values?.length === listProducts?.data?.length
              ? [{ productName: 'Select All', id: 0 }]
              : values?.map((e: any) => ({ productName: e?.productName, id: e?.id }))
          )
          setValue('products', values?.length === listProducts?.data?.length ? [] : values?.map((e: any) => e?.id))
        }
      }
    },
    [isReedemItem, rewardBasedOption, setValue, listProducts?.data]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.groupName === 'Select All')) {
        setGroupValue([{ groupName: 'Select All' }])
        setValue('customerGroups', listCustomerGroup?.data?.map((e: any) => e?.id))
      } else {
        setGroupValue(values?.map((e: any) => e))
        setValue('customerGroups', values.length ? values?.map((e: any) => e?.id) : [])
      }
    },
    [listCustomerGroup?.data, setValue]
  )

  const onChangeTiers = useCallback(
    (_: any, values: any) => {
      if (values.some((e: any) => e?.tierName === 'Select All')) {
        setTierValue([{ tierName: 'Select All' }])
        setValue('tiers', listTier?.data?.map((e: any) => e?.id))
      } else {
        setTierValue(values?.map((e: any) => e))
        setValue('tiers', values.length ? values?.map((e: any) => e?.id) : [])
      }
    },
    [listTier?.data, setValue]
  )

  const onSubmitAddAutomatic = useCallback(
    (val: any) => {
      setAutomaticValue(val?.additionalDatas)
      toggleModalAutomatic()
    },
    [toggleModalAutomatic]
  )

  const onSubmitError = useCallback(() => {
    window.scrollTo({
      top: 0
    })
  }, [])

  const onSubmit = useCallback(
    (val: IPropsVoucher, status: string) => {
      const newValidFrom = moment(val.validFrom).add(val.expiredDays, 'days').format('YYYY-MM-DDTHH:mm')
      try {
        if (!linkImage)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Images Required'
            })
          )
        if (val?.voucherId && val?.voucherId.indexOf(' ') !== -1)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher ID Is Not Allowed To Have Spaces'
            })
          )
        if (isReedemItem && val.products < 1)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Product Required'
            })
          )
        if (isBundle && usedOptions.find((x: any) => x?.label === val.used)?.value !== 'ONCE')
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher Bundle Must Be Used Once'
            })
          )
        if (isVoucherGeneral && usedOptions.find((x: any) => x?.label === val.used)?.value !== 'ONCE')
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher Hidden General Must Be Used Once'
            })
          )
        if (moment(newValidFrom).format('YYYY-MM-DDTHH:mm') > moment(val?.validTo).format('YYYY-MM-DDTHH:mm')) {
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Total Days Expired And Valid From Exceeds Valid To'
            })
          )
        }
        //Validation Create Voucher Free Item
        if (rewardBasedOption === 'Free Item') {
          if (val.used !== 'Once' && val.used !== 'Daily')
            return dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Voucher Free Item Must Be Used Once Or Daily'
              })
            )
          if (!isEVoucher)
            return dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Voucher Free Item Must E-Voucher'
              })
            )
          if (val.products < 1)
            return dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Product Required'
              })
            )
        }
        mutation.mutate(
          {
            ...val,
            expiredDays: val?.expiredDays ? val?.expiredDays : null,
            pinPosition: val?.pinPosition ? Number(val?.pinPosition) : null,
            amount: rewardBasedOption === 'Free Item' ? 1 : val.amount,
            maxDiscount: rewardBasedOption === 'Amount' ? val.amount : val.maxDiscount ? val.maxDiscount : null,
            maxUsedValue: isDaily || isMultiple ? val?.maxUsedValue : null,
            maxQuotaUsedValue: isDaily ? val?.maxQuotaUsedValue : null,
            imageUrl: linkImage?.data?.data?.link ?? null,
            howToUse: isEVoucher ? val.howToUse : '',
            status: status,
            //ENUM
            rewardBaseOn: rewardBaseOnOptions.find((x: any) => x?.label === val?.rewardBaseOn)?.value,
            voucherType: voucherTypeOptions.find((x: any) => x?.label === val.voucherType)?.value,
            transactionType: transactionTypeOptions.find((x: any) => x?.label === val.transactionType)?.value,
            used: usedOptions.find((x: any) => x?.label === val.used)?.value,
            valueHidden:
              isHidden && !isMission && !isAr && !isSurvey
                ? hiddenVoucherOptions.find((x: any) => x?.label === val?.valueHidden)?.value
                : null,
            //BOOLEAN
            isHidden: !isMission && !isAr && !isSurvey ? isHidden : false,
            isImageInfo,
            isForSlashedPrice: isSlashPrice,
            isGetCoin,
            isMission: !isReedemItem && !isHidden && !isAr && !isSurvey ? isMission : false,
            isRedeemItem: isEVoucher && !isMission && !isAr && !isSurvey ? isReedemItem : false,
            isAr: !isReedemItem && !isHidden && !isMission && !isSurvey ? isAr : false,
            isSurvey: !isReedemItem && !isHidden && !isMission && !isAr ? isSurvey : false,
            autoApply: isEVoucher ? false : isAutoApply,
            eVoucher: !isDelivery ? isEVoucher : false,
            //MULTIPLE VALUE
            brands: val?.brands.length === listBrands?.data?.length ? [] : val?.brands,
            outlets: val?.outlets.length === listOutlets?.data?.length ? [] : val?.outlets,
            categoryOutlets:
              val?.categoryOutlets?.length === listCategoryOutlets?.data?.length ? [] : val?.categoryOutlets,
            categoryGroups: val.categoryGroups.length === listCategoryGroup?.length ? [] : val.categoryGroups,
            categoryGenerals: val?.categoryGenerals.length === listCategoryGeneral?.length ? [] : val?.categoryGenerals,
            products:
              isReedemItem || rewardBasedOption === 'Free Item'
                ? val?.products
                : val?.products?.length === listProducts?.data?.length
                ? []
                : val?.products,
            customerGroups: val?.customerGroups.length === listCustomerGroup?.data?.length ? [] : val?.customerGroups,
            excludeCustomerGroups: val?.excludeCustomerGroups?.map((e: any) => e?.id) ?? [],
            tiers: val?.tiers,
            notifications: automaticValue
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/voucher`)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Voucher'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err add submit', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Add Voucher'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error add submit', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Add Voucher'
          })
        )
      }
    },
    [
      linkImage,
      dispatch,
      isReedemItem,
      isBundle,
      isVoucherGeneral,
      rewardBasedOption,
      mutation,
      isDaily,
      isMultiple,
      isEVoucher,
      isHidden,
      isMission,
      isAr,
      isSurvey,
      isImageInfo,
      isSlashPrice,
      isGetCoin,
      isAutoApply,
      isDelivery,
      listBrands?.data?.length,
      listOutlets?.data?.length,
      listCategoryOutlets?.data?.length,
      listCategoryGroup?.length,
      listCategoryGeneral?.length,
      listProducts?.data?.length,
      listCustomerGroup?.data?.length,
      automaticValue,
      router
    ]
  )

  const RenderForm = useMemo(() => {
    return (
      <Card>
        <CardHeader title='Add Voucher' />
        <CardContent>
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Voucher ID'
                  fullWidth
                  placeholder='Enter Voucher ID'
                  {...register('voucherId', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'voucherId.message', '') === '' ? false : true}
                  helperText={get(errors, 'voucherId.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Voucher Name'
                  fullWidth
                  placeholder='Enter Voucher Name'
                  {...register('voucherName', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'voucherName.message', '') === '' ? false : true}
                  helperText={get(errors, 'voucherName.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={
                    voucherTypeOptions?.filter((option: any) => !isSurvey || option.value !== 'FIRST_TRANSACTION') || []
                  }
                  onChange={(e, values: any) => {
                    setValue('voucherType', values)
                    setIsBundle(values?.value === 'BUNDLE')
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('voucherType', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Voucher Type'
                      size='small'
                      color='error'
                      label='Voucher Type'
                      error={get(errors, 'voucherType.message', '') === '' ? false : true}
                      helperText={get(errors, 'voucherType.message', undefined)}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Qty Claim'
                  placeholder='Enter Qty Claim'
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('qty', val.floatValue)}
                  {...register('qty', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'qty.message', '') === '' ? false : true}
                  helperText={get(errors, 'qty.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Qty Reedem'
                  placeholder='Enter Qty Reedem'
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('qtyRedeem', val.floatValue)}
                  {...register('qtyRedeem', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'qtyRedeem.message', '') === '' ? false : true}
                  helperText={get(errors, 'qtyRedeem.message', undefined)}
                />
              </Grid>
              <Grid item xs={6} md={rewardBasedOption === 'Free Item' ? 6 : 3}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={rewardBaseOnOptions}
                  onChange={(e, values: any) => {
                    setRewardBasedOption(values?.label ?? '')
                    setValue('rewardBaseOn', values)
                    setValue('products', values?.label === 'Free Item' && [])
                    setProductValue(values?.label === 'Free Item' && [])
                    setIsReedemItem(prev => (values?.value === 'FREE_ITEM' ? false : prev))
                    if (values?.value === 'FREE_ITEM') return unregister('amount')
                  }}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('rewardBaseOn', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Reward Based On'
                      size='small'
                      color='error'
                      label='Reward Based On'
                      error={get(errors, 'rewardBaseOn.message', '') === '' ? false : true}
                      helperText={get(errors, 'rewardBaseOn.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {rewardBasedOption !== 'Free Item' && (
                <Grid item xs={6} md={3}>
                  <NumericFormat
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label={rewardBasedOption ? rewardBasedOption : 'Choose Reward Based On'}
                    placeholder={rewardBasedOption ? `Enter ${rewardBasedOption}` : ''}
                    thousandSeparator='.'
                    decimalSeparator=','
                    onValueChange={(val: any) => {
                      setValue('amount', val.floatValue)
                      setMaxDiscountValue((prev: any) => (rewardBasedOption === 'Amount' ? val.floatValue : prev))
                      setValue('maxDiscount', rewardBasedOption === 'Amount' ? val.floatValue : watchValueMaxDiscount)
                    }}
                    {...register('amount', {
                      required: 'This is required.',
                      max: {
                        value: rewardBasedOption === 'Percent (%)' ? 100 : 999999999999999999,
                        message: 'Max Limit Percent'
                      }
                    })}
                    color='error'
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
                    disabled={rewardBasedOption ? false : true}
                    error={get(errors, 'amount.message', '') === '' ? false : true}
                    helperText={get(errors, 'amount.message', undefined)}
                  />
                </Grid>
              )}
              <Grid item xs={12} md={6}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Kuota Program'
                  placeholder='Enter Kuota Program'
                  InputProps={{
                    startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                  }}
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('voucherQuota', val.floatValue)}
                  {...register('voucherQuota', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'voucherQuota.message', '') === '' ? false : true}
                  helperText={get(errors, 'voucherQuota.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Max. Discount'
                  placeholder='Enter Max. Discount'
                  InputProps={{
                    startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                  }}
                  disabled={rewardBasedOption === 'Amount'}
                  value={maxDiscountValue ?? 0}
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('maxDiscount', val.floatValue)}
                  {...register('maxDiscount', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'maxDiscount.message', '') === '' ? false : true}
                  helperText={get(errors, 'maxDiscount.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={transactionTypeOptions}
                  onChange={(e, values: any) => {
                    setValue('transactionType', values)
                    setIsDelivery(values?.value === 'DELIVERY')
                    setIsEVoucher(prev => (values?.value === 'DELIVERY' ? false : prev))
                    setIsReedemItem(prev => (values?.value === 'DELIVERY' ? false : prev))
                  }}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('transactionType', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Transaction Type'
                      size='small'
                      color='error'
                      label='Transaction Type'
                      error={get(errors, 'transactionType.message', '') === '' ? false : true}
                      helperText={get(errors, 'transactionType.message', undefined)}
                    />
                  )}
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
                  InputProps={{
                    startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                  }}
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('minTransaction', val.floatValue)}
                  {...register('minTransaction', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'minTransaction.message', '') === '' ? false : true}
                  helperText={get(errors, 'minTransaction.message', undefined)}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
                  fullWidth
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('pinPosition', {})}
                      className='form-control'
                      placeholder='Choose Position'
                      size='small'
                      color='error'
                      label='Position'
                      error={get(errors, 'pinPosition.message', '') === '' ? false : true}
                      helperText={get(errors, 'pinPosition.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {!isMission && !isAr && !isSurvey && (
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isHidden}
                        onChange={(_, val) => {
                          setIsHidden(val)
                          setIsVoucherGeneral(prev => (!val ? false : prev))
                        }}
                      />
                    }
                    label='Set As Hidden Voucher'
                  />
                </Grid>
              )}
              {isHidden && !isMission && !isAr && !isSurvey && (
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={hiddenVoucherOptions}
                    onChange={(e, values: any) => {
                      setValue('valueHidden', values?.value)
                      setIsVoucherGeneral(values?.value === 'GENERAL')
                    }}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('valueHidden', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Set Hidden Voucher As'
                        size='small'
                        color='error'
                        label='Set Hidden Voucher As'
                        error={get(errors, 'valueHidden.message', '') === '' ? false : true}
                        helperText={get(errors, 'valueHidden.message', undefined)}
                      />
                    )}
                  />
                </Grid>
              )}
              <Grid item xs={12} md={isDaily ? 4 : 6}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={
                    isBundle || isVoucherGeneral || isSurvey
                      ? [usedOptions[0]]
                      : rewardBasedOption === 'Free Item'
                      ? [usedOptions[0], usedOptions[3]]
                      : usedOptions
                  }
                  onChange={(e, values: any) => {
                    setValue('used', values)
                    setIsDaily(values?.value === 'DAILY')
                    setIsMultiple(values?.value === 'MULTIPLE')
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      {...register('used', {
                        required: 'This is required.'
                      })}
                      className='form-control'
                      placeholder='Choose Used'
                      size='small'
                      color='error'
                      label='Used'
                      error={get(errors, 'used.message', '') === '' ? false : true}
                      helperText={get(errors, 'used.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {isDaily && (
                <>
                  <Grid item xs={12} md={4}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Daily Use'
                      placeholder='Enter Daily Use'
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={val => setValue('maxUsedValue', val.floatValue)}
                      {...register('maxUsedValue', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'maxUsedValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'maxUsedValue.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Max. Quota'
                      placeholder='Enter Max. Quota'
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={val => setValue('maxQuotaUsedValue', val.floatValue)}
                      {...register('maxQuotaUsedValue', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'maxQuotaUsedValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'maxQuotaUsedValue.message', undefined)}
                    />
                  </Grid>
                </>
              )}
              {isMultiple && (
                <>
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      className='form-control'
                      fullWidth
                      customInput={TextField}
                      label='Multiple Use'
                      placeholder='Enter Multiple Use'
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={val => setValue('maxUsedValue', val.floatValue)}
                      {...register('maxUsedValue', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'maxUsedValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'maxUsedValue.message', undefined)}
                    />
                  </Grid>
                </>
              )}
              <Grid item xs={12} md={isDaily || isMultiple ? 12 : 6}>
                <NumericFormat
                  size='small'
                  className='form-control'
                  fullWidth
                  customInput={TextField}
                  label='Voucher Expired Days'
                  placeholder='Enter Voucher Expired Days'
                  thousandSeparator='.'
                  decimalSeparator=','
                  onValueChange={val => setValue('expiredDays', val.floatValue)}
                  {...register('expiredDays', {})}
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
                  color='error'
                  error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                  helperText={get(errors, 'expiredDays.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('validFrom', {
                    required: 'This is required.'
                  })}
                  id='date'
                  label='Valid From'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  inputProps={{ min: moment().format('YYYY-MM-DDThh:mm') }}
                  color='error'
                  error={get(errors, 'validFrom.message', '') === '' ? false : true}
                  helperText={get(errors, 'validFrom.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('validTo', {
                    required: 'This is required.'
                  })}
                  id='date'
                  label='Valid To'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  InputLabelProps={{
                    shrink: true
                  }}
                  inputProps={{ min: moment().format('YYYY-MM-DDThh:mm') }}
                  color='error'
                  error={get(errors, 'validTo.message', '') === '' ? false : true}
                  helperText={get(errors, 'validTo.message', undefined)}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Image</Typography>
                <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isImageInfo}
                      onChange={(_, val) => {
                        setIsImageInfo(val)
                      }}
                    />
                  }
                  label='Hide Information'
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  rows={4}
                  multiline
                  fullWidth
                  label='Details'
                  placeholder='Enter Details'
                  id='textarea-outlined-static'
                  {...register('details', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'details.message', '') === '' ? false : true}
                  helperText={get(errors, 'details.message', undefined)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  rows={4}
                  multiline
                  fullWidth
                  label='Terms and Conditions'
                  placeholder='Enter Terms and Conditions'
                  id='textarea-outlined-static'
                  {...register('termsAndConditions', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'termsAndConditions.message', '') === '' ? false : true}
                  helperText={get(errors, 'termsAndConditions.message', undefined)}
                />
              </Grid>
              {!isHidden && (
                <Grid xs={12} item>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isMission}
                        onChange={(_, val) => {
                          setIsMission(val)
                          setIsReedemItem(val && false)
                          setIsAr(val && false)
                          setIsSurvey(val && false)
                        }}
                      />
                    }
                    label='Set to Reward Mission'
                  />
                </Grid>
              )}
              {!isHidden && (
                <Grid xs={12} item>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isAr}
                        onChange={(_, val) => {
                          setIsAr(val)
                          setIsSurvey(val && false)
                          setIsMission(val && false)
                          setIsReedemItem(val && false)
                        }}
                      />
                    }
                    label='Set to Reward AR'
                  />
                </Grid>
              )}
              {!isHidden && (
                <Grid xs={12} item>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isSurvey}
                        onChange={(_, val) => {
                          setIsSurvey(val)
                          setIsAr(val && false)
                          setIsMission(val && false)
                          setIsReedemItem(val && false)
                        }}
                      />
                    }
                    label='Set to Reward Survey'
                  />
                </Grid>
              )}
              {!isDelivery && (
                <Grid xs={12} item>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isEVoucher}
                        onChange={(_, val) => {
                          setIsEVoucher(val)
                          setIsReedemItem(!val && false)
                        }}
                      />
                    }
                    label='Set to E-Voucher'
                  />
                </Grid>
              )}
              {isEVoucher && rewardBasedOption !== 'Free Item' && !isMultiple && (
                <>
                  <Grid xs={12} item>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={isReedemItem}
                          onChange={(_, val) => {
                            setIsReedemItem(val)
                            setValue('products', [])
                            setProductValue([])
                            setIsMission(val && false)
                            setIsAr(val && false)
                            setIsSurvey(val && false)
                          }}
                        />
                      }
                      label='Set to Reedem Item'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      rows={4}
                      multiline
                      fullWidth
                      label='How to use'
                      placeholder='Enter How to use'
                      {...register('howToUse', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'howToUse.message', '') !== ''}
                      helperText={get(errors, 'howToUse.message', undefined)}
                    />
                  </Grid>
                </>
              )}
              <Grid item xs={12} md={6}>
                <Autocomplete
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={listBrands?.data || []}
                  value={brandValue}
                  onChange={(e, values) => onChangeBrands(values)}
                  getOptionLabel={(options: any) => options.brandName || options}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listBrands?.data?.length ? ['Select All', ...filtered] : [...filtered]
                  }}
                  fullWidth
                  sx={style}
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
                  getOptionLabel={(options: any) => options.outletName || options}
                  fullWidth
                  sx={style}
                  value={outletValue}
                  disabled={!paramsBrand.length}
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.outletName}
                      </li>
                    )
                  }}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listOutlets?.data?.length
                      ? [{ outletName: 'Select All', id: 0 }, ...filtered]
                      : [...filtered]
                  }}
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
                  options={listCategoryOutlets?.data || []}
                  onChange={(e, values) => onChangeCategoryOutlets(values)}
                  getOptionLabel={(options: any) => options.nameCategoryOutlet || options}
                  value={categoryOutletValue}
                  disabled={!paramsOutlet.length}
                  fullWidth
                  sx={style}
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.nameCategoryOutlet}
                      </li>
                    )
                  }}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listCategoryOutlets?.data?.length
                      ? [{ nameCategoryOutlet: 'Select All', id: 0 }, ...filtered]
                      : [...filtered]
                  }}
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
                  options={listCategoryGroup || []}
                  value={categoryGroupValue}
                  onChange={(e, values) => onChangeCategoryGroups(values)}
                  getOptionLabel={(opt: any) => opt}
                  fullWidth
                  sx={style}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listCategoryGroup?.length ? ['Select All', ...filtered] : [...filtered]
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Category Group'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Category Group'
                      color='error'
                      error={false}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  multiple
                  disablePortal
                  limitTags={2}
                  disabled={!paramsCategoryGroup.length}
                  options={listCategoryGeneral || []}
                  value={categoryGeneralValue}
                  onChange={(e, values) => onChangeCategoryGeneral(values)}
                  getOptionLabel={(options: any) => options.categoryGeneral}
                  fullWidth
                  sx={style}
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.id}>
                        {option.categoryGeneral}
                      </li>
                    )
                  }}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listCategoryGeneral?.length
                      ? [{ categoryGeneral: 'Select All', id: 0 }, ...filtered]
                      : [...filtered]
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Category (General)'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Category (General)'
                      color='error'
                      error={get(errors, 'categoryGenerals.message', '') === '' ? false : true}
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
                  onChange={(e, values) => onChangeProduct(values)}
                  getOptionLabel={(options: any) => options.productName}
                  fullWidth
                  sx={style}
                  value={productValue}
                  disabled={!paramsCategoryOutlet.length}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return isReedemItem || !listProducts?.data?.length || rewardBasedOption === 'Free Item'
                      ? [...filtered]
                      : [{ productName: 'Select All', id: 0 }, ...filtered]
                  }}
                  renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                    return (
                      <li {...props} key={option.no}>
                        {option.productName}
                      </li>
                    )
                  }}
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
                  options={listCustomerGroup?.data || []}
                  onChange={(e, values) => onChangeCustomerGroup(values)}
                  getOptionLabel={(options: any) => options.groupName}
                  fullWidth
                  sx={style}
                  value={groupValue}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return [{ groupName: 'Select All', id: 0 }, ...filtered]
                  }}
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
                  options={listTier?.data || []}
                  onChange={onChangeTiers}
                  getOptionLabel={(option: any) => option.tierName}
                  fullWidth
                  sx={style}
                  value={tierValue}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return [{ tierName: 'Select All', id: 0 }, ...filtered]
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Customer Tier'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Customer Tier'
                      color='error'
                      error={get(errors, 'tiers.message', '') !== ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  multiple
                  disablePortal
                  limitTags={2}
                  id='combo-box-demo'
                  options={listCustomerGroup?.data || []}
                  onChange={(_, values) => setValue('excludeCustomerGroups', values)}
                  getOptionLabel={(options: any) => options.groupName}
                  fullWidth
                  sx={style}
                  renderInput={params => (
                    <TextField
                      {...params}
                      className='form-control'
                      placeholder='Enter Exclude Customer Group'
                      size='small'
                      InputLabelProps={{ shrink: true }}
                      label='Exclude Customer Group'
                      color='error'
                      error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              {!isEVoucher && (
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isAutoApply}
                        onChange={(_, val) => {
                          setIsAutoApply(val)
                        }}
                      />
                    }
                    label='Auto Apply Voucher'
                  />
                </Grid>
              )}
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isGetCoin}
                      onChange={(_, val) => {
                        setIsGetCoin(val)
                      }}
                    />
                  }
                  label='Eligible To Get Coin'
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isSlashPrice}
                      onChange={(_, val) => {
                        setIsSlashPrice(val)
                      }}
                    />
                  }
                  label='Eligible To Slash Price'
                />
              </Grid>
              <Grid item xs={12}>
                <Button size='medium' variant='contained' onClick={handleAddAutomatic}>
                  add automatic push notification
                </Button>
              </Grid>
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
                    onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'), onSubmitError)}
                  >
                    Publish
                  </Button>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      router.push(`/voucher`)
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
                  onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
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
    rewardBasedOption,
    maxDiscountValue,
    isMission,
    isAr,
    isSurvey,
    isHidden,
    isDaily,
    isBundle,
    isVoucherGeneral,
    isMultiple,
    linkImage,
    isImageInfo,
    isDelivery,
    isEVoucher,
    isReedemItem,
    listBrands?.data,
    brandValue,
    listOutlets?.data,
    outletValue,
    paramsBrand.length,
    listCategoryOutlets?.data,
    categoryOutletValue,
    paramsOutlet.length,
    listCategoryGroup,
    categoryGroupValue,
    paramsCategoryGroup.length,
    listCategoryGeneral,
    categoryGeneralValue,
    listProducts?.data,
    productValue,
    paramsCategoryOutlet.length,
    listCustomerGroup?.data,
    groupValue,
    listTier?.data,
    onChangeTiers,
    tierValue,
    isAutoApply,
    isGetCoin,
    isSlashPrice,
    handleAddAutomatic,
    mutation?.isLoading,
    handleSubmit,
    onSubmitError,
    setValue,
    unregister,
    watchValueMaxDiscount,
    onChangeBrands,
    filter,
    onChangeOutlets,
    onChangeCategoryOutlets,
    onChangeCategoryGroups,
    onChangeCategoryGeneral,
    onChangeProduct,
    onChangeCustomerGroup,
    onSubmit,
    router
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm}
        <ModalAddAutomatic
          openModal={openModalAutomatic}
          toggle={toggleModalAutomatic}
          automaticValue={automaticValue}
          from={'Add'}
          onSubmitAddAutomatic={(val: any) => onSubmitAddAutomatic(val)}
        />
      </>
    )
  }, [RenderForm, openModalAutomatic, toggleModalAutomatic, automaticValue, onSubmitAddAutomatic])
  return RenderMain
}

export default AddVoucher
