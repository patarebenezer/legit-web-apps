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
  InputAdornment,
  createFilterOptions,
  FormControl,
  RadioGroup,
  Switch,
  FormControlLabel,
  Radio
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import LinearProgress from '@mui/material/LinearProgress'
import moment from 'moment'
import { useForm } from 'react-hook-form'
import {
  useGetListCategoryGroup,
  useGetlistBrand,
  useEditVoucher,
  useGetListCustomerGroup,
  useGetListOutlet,
  useGetListCategoryOutlet,
  useExportReportNotification,
  useGetlistProduct,
  useGetDetailVoucher,
  useGetTierList,
  useGetListCategoryGeneral
} from '../hook/index'
import { useRouter } from 'next/router'
import { Dropzone, ModalAddAutomatic } from 'src/components'
import { NumericFormat } from 'react-number-format'
import { get, isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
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

type IProps = {
  voucherID: string
}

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

const positionOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function EditVoucher(props: IProps) {
  const { voucherID } = props

  //QUERY
  const router = useRouter()
  const filter = createFilterOptions()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutation = useEditVoucher({ voucherID })
  const mutationExport = useExportReportNotification({ voucherId: voucherID })

  const {
    register,
    unregister,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsVoucher>()
  const watchValue = watch()

  //QUERY & STATE HIERARCHY API
  const [paramsBrand, setParamsBrand] = useState<any>([])
  const [paramsOutlet, setParamsOutlet] = useState<any>([])
  const [paramsCategoryOutlet, setParamsCategoryOutlet] = useState<any>([])
  const [paramsCategoryGroup, setParamsCategoryGroup] = useState<any>([])
  const [paramsCategoryGeneral, setParamsCategoryGeneral] = useState<any>([])

  const { data: dataDetailVoucher, refetch: refetchDetail } = useGetDetailVoucher({ voucherID })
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
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [automaticValue, setAutomaticValue] = useState<any>(() => [])
  const [rewardBasedOption, setRewardBasedOption] = useState<any>()
  const [categoryOutletValue, setCategoryOutletValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [categoryGroupValue, setCategoryGroupValue] = useState<any>([])
  const [productValue, setProductValue] = useState<any>([])
  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const [maxDiscountValue, setMaxDiscountValue] = useState<any>()
  const [isEVoucher, setIsEVoucher] = useState<boolean>(false)
  const [isAutoApply, setIsAutoApply] = useState<boolean>(false)
  const [isReedemItem, setIsReedemItem] = useState<boolean>(false)
  const [isBundle, setIsBundle] = useState<boolean>(false)
  const [isGetCoin, setIsGetCoin] = useState<boolean>()
  const [isSlashPrice, setIsSlashPrice] = useState<boolean>(false)
  const [isCategoryGroupDisabled, setIsCategoryGroupDisabled] = useState<boolean>(true)
  const [isDaily, setIsDaiyly] = useState<boolean>(false)
  const [isMultiple, setIsMultiple] = useState<boolean>(false)
  const [isImageInfo, setIsImageInfo] = useState<boolean>(false)
  const [isHidden, setIsHidden] = useState<boolean>(false)
  const [isMission, setIsMission] = useState<boolean>(false)
  const [isAr, setIsAr] = useState<boolean>(false)
  const [isSurvey, setIsSurvey] = useState<boolean>(false)
  const [isDelivery, setIsDelivery] = useState<boolean>(false)
  const [isVoucherGeneral, setIsVoucherGeneral] = useState<boolean>(false)
  const [openModalAutomatic, setOpenModalAutomatic] = useState<boolean>(false)

  //USE EFFECT
  useEffect(() => {
    if (
      !isEmpty(dataDetailVoucher?.data) &&
      !isEmpty(listBrands?.data) &&
      !isEmpty(listCustomerGroup?.data) &&
      !isEmpty(listTier?.data)
    ) {
      setValue('voucherId', dataDetailVoucher?.data?.voucherId)
      setValue('voucherName', dataDetailVoucher?.data?.voucherName)
      setValue('qty', dataDetailVoucher?.data?.qty)
      setValue('qtyRedeem', dataDetailVoucher?.data?.qtyRedeem)
      setValue('rewardBaseOn', dataDetailVoucher?.data?.rewardBaseOn)
      setRewardBasedOption(rewardBaseOnOptions.find(e => e?.value === dataDetailVoucher?.data?.rewardBaseOn)?.label)
      setValue('amount', dataDetailVoucher?.data?.amount)
      setValue('voucherType', dataDetailVoucher?.data?.voucherType)
      setValue('valueHidden', dataDetailVoucher?.data?.valueHidden)
      setIsHidden(dataDetailVoucher?.data?.isHidden)
      setIsVoucherGeneral(dataDetailVoucher?.data?.valueHidden === 'GENERAL')
      setIsBundle(dataDetailVoucher?.data?.voucherType === 'BUNDLE')
      setValue('voucherQuota', dataDetailVoucher?.data?.voucherQuota)
      setValue('maxDiscount', dataDetailVoucher?.data?.maxDiscount ?? 0)
      setMaxDiscountValue(dataDetailVoucher?.data?.maxDiscount)
      setValue('transactionType', dataDetailVoucher?.data?.transactionType)
      setIsDelivery(dataDetailVoucher?.data?.transactionType === 'DELIVERY')
      setValue('minTransaction', dataDetailVoucher?.data?.minTransaction)
      setValue('pinPosition', dataDetailVoucher?.data?.pinPosition)
      setValue('used', dataDetailVoucher?.data?.used)
      setIsDaiyly(dataDetailVoucher?.data?.used === 'DAILY')
      setIsMultiple(dataDetailVoucher?.data?.used === 'MULTIPLE')
      setValue('maxUsedValue', dataDetailVoucher?.data?.maxUsedValue)
      setValue('maxQuotaUsedValue', dataDetailVoucher?.data?.maxQuotaUsedValue)
      setValue('expiredDays', dataDetailVoucher?.data?.expiredDays)
      setValue('details', dataDetailVoucher?.data?.details)
      setValue('termsAndConditions', dataDetailVoucher?.data?.termsAndConditions)
      setValue('eVoucher', dataDetailVoucher?.data?.eVoucher)
      setIsEVoucher(dataDetailVoucher?.data?.eVoucher)
      setIsMission(dataDetailVoucher?.data?.isMission)
      setIsSlashPrice(dataDetailVoucher?.data?.isForSlashedPrice)
      setIsAr(dataDetailVoucher?.data?.isAr ?? false)
      setIsSurvey(dataDetailVoucher?.data?.isSurvey ?? false)
      setIsReedemItem(
        dataDetailVoucher?.data?.rewardBaseOn === 'FREE_ITEM' ? false : dataDetailVoucher?.data?.isRedeemItem
      )
      setValue('howToUse', dataDetailVoucher?.data?.howToUse)
      setValue('autoApply', dataDetailVoucher?.data?.autoApply)
      setIsAutoApply(dataDetailVoucher?.data?.autoApply)
      setIsGetCoin(dataDetailVoucher?.data?.isGetCoin)
      setIsImageInfo(dataDetailVoucher?.data?.isImageInfo)
      setLinkImage(dataDetailVoucher?.data?.imageUrl)
      setValue('brands', dataDetailVoucher?.data?.brands)
      setBrandValue(
        dataDetailVoucher?.data?.brands?.length
          ? listBrands?.data?.filter((e: any) =>
              dataDetailVoucher?.data?.brands?.find((f: any) => e?.brandId === f?.brand)
            )
          : ['Select All']
      )
      setValue('outlets', dataDetailVoucher?.data?.outlets)
      setOutletValue(
        dataDetailVoucher?.data?.outlets.length === 0
          ? [{ outletName: 'Select All' }]
          : dataDetailVoucher?.data?.outlets
      )
      setCategoryOutletValue(
        dataDetailVoucher?.data?.categoryOutlets.length === 0
          ? [{ nameCategoryOutlet: 'Select All' }]
          : dataDetailVoucher?.data?.categoryOutlets
      )
      setValue('categoryOutlets', dataDetailVoucher?.data?.categoryOutlets)
      setCategoryOutletValue(
        dataDetailVoucher?.data?.categoryOutlets.length === 0
          ? [{ nameCategoryOutlet: 'Select All' }]
          : dataDetailVoucher?.data?.categoryOutlets
      )
      setValue('products', dataDetailVoucher?.data?.products)
      setProductValue(
        dataDetailVoucher?.data?.products?.length === 0
          ? [{ productName: 'Select All' }]
          : dataDetailVoucher?.data?.products
      )
      setValue(
        'categoryGroups',
        dataDetailVoucher?.data?.categoryGroups.map((e: any) => e?.categoryGroupName)
      )
      setCategoryGroupValue(
        dataDetailVoucher?.data?.categoryGroups?.length === 0
          ? ['Select All']
          : dataDetailVoucher?.data?.categoryGroups.map((e: any) => e?.categoryGroupName)
      )
      setValue('categoryGenerals', dataDetailVoucher?.data?.categoryGenerals)
      setCategoryGeneralValue(
        dataDetailVoucher?.data?.categoryGenerals?.length === 0
          ? [{ categoryGeneral: 'Select All' }]
          : dataDetailVoucher?.data?.categoryGenerals
      )
      setValue('customerGroups', dataDetailVoucher?.data?.customerGroups)
      setGroupValue(
        dataDetailVoucher?.data?.customerGroups?.length
          ? listCustomerGroup?.data?.filter((e: any) =>
              dataDetailVoucher?.data?.customerGroups?.find((f: any) => e?.id === f?.customerGroup)
            )
          : [{ groupName: 'Select All', id: 0 }]
      )
      setValue('tiers', dataDetailVoucher?.data?.tiers)
      setTierValue(
        dataDetailVoucher?.data?.tiers?.length
          ? listTier?.data?.filter((e: any) => dataDetailVoucher?.data?.tiers.find((f: any) => e?.id === f?.tier?.id))
          : ['Select All']
      )
      setValue('excludeCustomerGroups', dataDetailVoucher?.data?.excludeCustomerGroups)
      setValue('notifications', dataDetailVoucher?.data?.notifications)
      setAutomaticValue(dataDetailVoucher?.data?.notifications)
    }
  }, [dataDetailVoucher?.data, listBrands?.data, listCustomerGroup?.data, listTier?.data, setValue])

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
        setValue(
          'brands',
          listBrands?.data.map((e: any) => e?.brandId)
        )
      } else {
        setParamsBrand(values.length ? values.map((e: any) => e?.brandId || e?.brand) : [])
        setBrandValue(values.length ? values.map((e: any) => e) : [])
        setValue('brands', values.length ? values.map((e: any) => e?.brandId || e?.brand) : [])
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
      setIsCategoryGroupDisabled(false)
    },
    [setValue, listBrands?.data]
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
        setParamsCategoryGroup(listCategoryGroup?.map((e: any) => e))
        setValue(
          'categoryGroups',
          listCategoryGroup?.map((e: any) => e)
        )
        setCategoryGroupValue(['Select All'])
      } else {
        setParamsCategoryGroup(values.map((e: any) => (e.categoryGroupName ? e.categoryGroupName : e)))
        setValue('categoryGroups', values)
        setCategoryGroupValue(values.map((e: any) => e))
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
        setGroupValue([{ groupName: 'Select All', id: 0 }])
        setValue(
          'customerGroups',
          listCustomerGroup?.data?.map((e: any) => e?.id)
        )
      } else {
        setGroupValue(values?.map((e: any) => e))
        setValue('customerGroups', values.length ? values?.map((e: any) => e?.id || e?.cutomerGroup) : [])
      }
    },
    [listCustomerGroup?.data, setValue]
  )

  const onChangeTiers = useCallback(
    (values: any) => {
      if (values.some((e: any) => e === 'Select All')) {
        setTierValue(['Select All'])
        setValue(
          'tiers',
          listTier?.data?.map((e: any) => e?.id)
        )
      } else {
        setTierValue(values?.map((e: any) => e))
        setValue('tiers', values.length ? values?.map((e: any) => e?.tier?.id || e?.id) : [])
      }
    },
    [listTier?.data, setValue]
  )

  const onExportFile = useCallback(() => {
    mutationExport.mutate(
      {
        type: 'CSV'
      },
      {
        onSuccess(response: any) {
          if (response) {
            const fileName = `report_notification_voucher.csv`
            const url = window.URL.createObjectURL(new Blob([response?.data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
          } else {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Error Export'
              })
            )
          }
        }
      }
    )
  }, [mutationExport, dispatch])

  const onSubmitError = useCallback(() => {
    window.scrollTo({
      top: 0
    })
  }, [])

  const onSubmitAddAutomatic = useCallback(
    (val: any) => {
      setAutomaticValue(val?.additionalDatas)
      toggleModalAutomatic()
    },
    [toggleModalAutomatic]
  )

  const onSubmit = useCallback(
    (val: IPropsVoucher, status: string) => {
      const newValidFrom = val?.expiredDays
        ? moment(val.validFrom ?? dataDetailVoucher?.data?.validFrom)
            .add(val?.expiredDays, 'days')
            .format('YYYY-MM-DDTHH:mm')
        : val.validFrom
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
        if (isBundle && usedOptions.find((x: any) => x?.value === val.used || x?.label === val.used)?.value !== 'ONCE')
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher Bundle Must Be Used Once'
            })
          )
        if (
          isVoucherGeneral &&
          usedOptions.find((x: any) => x?.value === val.used || x?.label === val.used)?.value !== 'ONCE'
        )
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Voucher Hidden General Must Be Used Once'
            })
          )
        if (
          moment(newValidFrom).format('YYYY-MM-DDTHH:mm') >
          moment(val?.validTo ?? dataDetailVoucher?.data?.validTo).format('YYYY-MM-DDTHH:mm')
        ) {
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Total Days Expired And Valid From Exceeds Valid To'
            })
          )
        }
        //Validation Create Voucher Free Item
        if (rewardBasedOption === 'Free Item') {
          if (
            usedOptions.find((x: any) => x?.value === val.used || x?.label === val.used)?.value !== 'ONCE' &&
            usedOptions.find((x: any) => x?.value === val.used || x?.label === val.used)?.value !== 'DAILY'
          )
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
            pinPosition: val?.pinPosition ? Number(val?.pinPosition) : null,
            expiredDays: val?.expiredDays ? val?.expiredDays : null,
            amount: rewardBasedOption === 'Free Item' ? 1 : val.amount,
            howToUse: isEVoucher ? val.howToUse : '',
            maxDiscount: rewardBasedOption === 'Amount' ? val.amount : val.maxDiscount ? val.maxDiscount : null,
            validFrom: val?.validFrom
              ? val?.validFrom
              : moment(dataDetailVoucher?.data?.validFrom).format('YYYY-MM-DDTHH:mm'),
            validTo: val?.validTo ? val?.validTo : moment(dataDetailVoucher?.data?.validTo).format('YYYY-MM-DDTHH:mm'),
            imageUrl: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
            maxUsedValue: isDaily || isMultiple ? val?.maxUsedValue : null,
            maxQuotaUsedValue: isDaily ? val?.maxQuotaUsedValue : null,
            status: status ? status : val.status ? val.status : 'ACTIVE',
            //ENUM
            rewardBaseOn: rewardBaseOnOptions.find(
              (x: any) => x?.value === val?.rewardBaseOn || x?.label === val?.rewardBaseOn
            )?.value,
            voucherType: voucherTypeOptions.find(
              (x: any) => x?.value === val.voucherType || x?.label === val.voucherType
            )?.value,
            valueHidden:
              isHidden && !isMission && !isAr && !isSurvey
                ? hiddenVoucherOptions.find((x: any) => x?.value === val?.valueHidden || x?.label === val?.valueHidden)
                    ?.value
                : null,
            transactionType: transactionTypeOptions.find(
              (x: any) => x?.value === val.transactionType || x?.label === val.transactionType
            )?.value,
            used: usedOptions.find((x: any) => x?.value === val.used || x?.label === val.used)?.value,
            //BOOLEAN
            isHidden: !isMission && !isAr && !isSurvey ? isHidden : false,
            isForSlashedPrice: isSlashPrice,
            isGetCoin,
            isImageInfo,
            eVoucher: !isDelivery ? isEVoucher : false,
            isMission: !isReedemItem && !isHidden && !isAr && !isSurvey ? isMission : false,
            autoApply: isEVoucher ? false : isAutoApply,
            isRedeemItem: isEVoucher && !isMission && !isAr && !isSurvey ? isReedemItem : false,
            isAr: !isReedemItem && !isHidden && !isMission && !isSurvey ? isAr : false,
            isSurvey: !isReedemItem && !isHidden && !isMission && !isAr ? isSurvey : false,
            //MULTIPLE VALUES
            brands: val?.brands.length === listBrands?.data?.length ? [] : val?.brands.map((e: any) => e?.brand || e),
            outlets:
              val?.outlets.length === listOutlets?.data?.length ? [] : val?.outlets?.map((e: any) => e?.outlet || e),
            categoryOutlets:
              val?.categoryOutlets?.length === listCategoryOutlets?.data?.length
                ? []
                : val?.categoryOutlets?.map((e: any) => e?.categoryOutlet || e),
            categoryGroups:
              val.categoryGroups.length === listCategoryGroup?.length
                ? []
                : val.categoryGroups?.map((e: any) => e?.categoryGroup || e),
            categoryGenerals:
              val?.categoryGenerals.length === listCategoryGeneral?.length
                ? []
                : val?.categoryGenerals?.map((e: any) => e?.categoryGeneral || e),
            products:
              isReedemItem || rewardBasedOption === 'Free Item'
                ? val?.products?.map((e: any) => e?.product || e)
                : val?.products?.length === listProducts?.data?.length
                ? []
                : val?.products?.map((e: any) => e?.product || e),
            tiers:
              val?.tiers?.length === 0
                ? listTier?.data?.map((e: any) => e?.id || e)
                : val?.tiers.map((e: any) => e?.tier?.id || e),
            customerGroups:
              val?.customerGroups?.length === listCustomerGroup?.data?.length
                ? []
                : val?.customerGroups.map((e: any) => e?.customerGroup || e),
            excludeCustomerGroups: val?.excludeCustomerGroups?.map((e: any) => e?.excludeCustomerGroup || e?.id) ?? [],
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
                    msg: 'Success Edit Voucher'
                  })
                )
                refetchDetail()
              }
            },
            onError(err: any) {
              console.log('<<err edit voucher', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Edit Voucher'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error edit voucher', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Edit Voucher'
          })
        )
      }
    },
    [
      dataDetailVoucher?.data?.validFrom,
      dataDetailVoucher?.data?.validTo,
      linkImage,
      dispatch,
      isReedemItem,
      isBundle,
      isVoucherGeneral,
      rewardBasedOption,
      mutation,
      isEVoucher,
      isDaily,
      isMultiple,
      isHidden,
      isMission,
      isAr,
      isSurvey,
      isSlashPrice,
      isGetCoin,
      isImageInfo,
      isDelivery,
      isAutoApply,
      listBrands?.data?.length,
      listOutlets?.data?.length,
      listCategoryOutlets?.data?.length,
      listCategoryGroup?.length,
      listCategoryGeneral?.length,
      listProducts?.data?.length,
      listTier?.data,
      listCustomerGroup?.data?.length,
      automaticValue,
      router,
      refetchDetail
    ]
  )

  const RenderForm = useMemo(() => {
    if (
      isEmpty(dataDetailVoucher?.data) ||
      isEmpty(listCustomerGroup?.data) ||
      isEmpty(listBrands?.data) ||
      isEmpty(listTier?.data)
    ) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <Card>
        <CardHeader title='Edit Voucher' />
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
                  defaultValue={dataDetailVoucher?.data?.voucherId}
                  color='error'
                  error={get(errors, 'voucherId.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
                  helperText={get(errors, 'voucherId.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Voucher Name'
                  fullWidth
                  defaultValue={dataDetailVoucher?.data?.voucherName}
                  placeholder='Enter Voucher Name'
                  {...register('voucherName', {
                    required: 'This is required'
                  })}
                  color='error'
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  error={get(errors, 'voucherName.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  sx={style}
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
                  defaultValue={
                    voucherTypeOptions[
                      voucherTypeOptions?.findIndex(x => x?.value === dataDetailVoucher?.data?.voucherType) ?? 0
                    ]
                  }
                  getOptionLabel={(option: any) => option.label}
                  onChange={(e, values: any) => {
                    setValue('voucherType', values)
                    setIsBundle(values?.value === 'BUNDLE')
                  }}
                  fullWidth
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                      InputLabelProps={{ shrink: true }}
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
                  defaultValue={dataDetailVoucher?.data?.qty}
                  label='Qty Claim'
                  placeholder='Enter Qty Claim'
                  thousandSeparator='.'
                  decimalSeparator=','
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                  defaultValue={dataDetailVoucher?.data?.qtyRedeem}
                  label='Qty Reedem'
                  placeholder='Enter Qty Reedem'
                  thousandSeparator='.'
                  decimalSeparator=','
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  onValueChange={val => setValue('qtyRedeem', val.floatValue)}
                  {...register('qtyRedeem', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'qtyRedeem.message', '') === '' ? false : true}
                  helperText={get(errors, 'qtyRedeem.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={rewardBasedOption === 'Free Item' ? 6 : 3}>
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
                    setValue('amount', watchValue.amount)
                  }}
                  defaultValue={
                    rewardBaseOnOptions[
                      rewardBaseOnOptions?.findIndex(x => x?.value === dataDetailVoucher?.data?.rewardBaseOn) ?? 0
                    ]
                  }
                  fullWidth
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                      InputLabelProps={{ shrink: true }}
                      helperText={get(errors, 'rewardBaseOn.message', undefined)}
                    />
                  )}
                />
              </Grid>
              {rewardBasedOption !== 'Free Item' && (
                <Grid item xs={12} md={3}>
                  <NumericFormat
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label={rewardBasedOption ? rewardBasedOption : 'Choose Reward Based On'}
                    placeholder={rewardBasedOption ? `Enter ${rewardBasedOption}` : ''}
                    thousandSeparator='.'
                    decimalSeparator=','
                    value={watchValue.amount}
                    onValueChange={(val: any) => {
                      setValue('amount', val.floatValue)
                      setMaxDiscountValue((prev: any) => (rewardBasedOption === 'Amount' ? val.floatValue : prev))
                      setValue('maxDiscount', rewardBasedOption === 'Amount' ? val.floatValue : watchValue.maxDiscount)
                    }}
                    {...register('amount', {
                      required: 'This Is Required',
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
                    disabled={
                      dataDetailVoucher?.data?.status !== 'DRAFT' ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    error={get(errors, 'amount.message', '') === '' ? false : true}
                    InputLabelProps={{ shrink: true }}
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
                  thousandSeparator='.'
                  decimalSeparator=','
                  value={dataDetailVoucher?.data?.voucherQuota}
                  onValueChange={val => setValue('voucherQuota', val.floatValue)}
                  {...register('voucherQuota', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'voucherQuota.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                  disabled={
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || rewardBasedOption === 'Amount'
                  }
                  thousandSeparator='.'
                  decimalSeparator=','
                  value={maxDiscountValue ?? 0}
                  onValueChange={val => setValue('maxDiscount', val.floatValue)}
                  {...register('maxDiscount', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'maxDiscount.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  sx={style}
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
                  defaultValue={
                    transactionTypeOptions[
                      transactionTypeOptions?.findIndex(x => x?.value === dataDetailVoucher?.data?.transactionType) ?? 0
                    ]
                  }
                  fullWidth
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                      InputLabelProps={{ shrink: true }}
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
                  value={dataDetailVoucher?.data?.minTransaction}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  onValueChange={val => setValue('minTransaction', val.floatValue)}
                  {...register('minTransaction', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'minTransaction.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  helperText={get(errors, 'minTransaction.message', undefined)}
                />
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  id='combo-box-demo'
                  options={positionOptions || []}
                  fullWidth
                  defaultValue={
                    positionOptions[positionOptions?.findIndex(x => x === dataDetailVoucher?.data?.pinPosition) ?? 0]
                  }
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
                    disabled={
                      dataDetailVoucher?.data?.status !== 'DRAFT' ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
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
                      setValue('valueHidden', values)
                      setIsVoucherGeneral(values?.value === 'GENERAL')
                    }}
                    defaultValue={
                      hiddenVoucherOptions[
                        hiddenVoucherOptions?.findIndex(x => x?.value === dataDetailVoucher?.data?.valueHidden) ?? 0
                      ]
                    }
                    disabled={
                      dataDetailVoucher?.data?.status !== 'DRAFT' ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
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
                    setIsDaiyly(values?.value === 'DAILY')
                    setIsMultiple(values?.value === 'MULTIPLE')
                  }}
                  defaultValue={
                    usedOptions[usedOptions?.findIndex(x => x?.value === dataDetailVoucher?.data?.used) ?? 0]
                  }
                  fullWidth
                  sx={style}
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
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
                      InputLabelProps={{ shrink: true }}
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
                      defaultValue={dataDetailVoucher?.data?.maxUsedValue}
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={val => setValue('maxUsedValue', val.floatValue)}
                      {...register('maxUsedValue', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      disabled={
                        dataDetailVoucher?.data?.status !== 'DRAFT' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                      defaultValue={dataDetailVoucher?.data?.maxQuotaUsedValue}
                      thousandSeparator='.'
                      decimalSeparator=','
                      onValueChange={val => setValue('maxQuotaUsedValue', val.floatValue)}
                      {...register('maxQuotaUsedValue', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      disabled={
                        dataDetailVoucher?.data?.status !== 'DRAFT' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                      defaultValue={dataDetailVoucher?.data?.maxUsedValue}
                      disabled={
                        dataDetailVoucher?.data?.status !== 'DRAFT' ||
                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      }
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
                  defaultValue={dataDetailVoucher?.data?.expiredDays}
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
                  InputLabelProps={{ shrink: true }}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                  helperText={get(errors, 'expiredDays.message', undefined)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('validFrom')}
                  id='date'
                  label='Valid From'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  defaultValue={dataDetailVoucher?.data?.validFrom}
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                  {...register('validTo')}
                  id='date'
                  label='Valid To'
                  type='datetime-local'
                  size='small'
                  fullWidth
                  defaultValue={dataDetailVoucher?.data?.validTo}
                  disabled={
                    dataDetailVoucher?.data?.status !== 'DRAFT' ||
                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                  }
                  sx={style}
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
                <Dropzone
                  setLinkImage={setLinkImage}
                  linkImage={linkImage}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  error={get(errors, 'details.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  sx={style}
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  error={get(errors, 'termsAndConditions.message', '') === '' ? false : true}
                  InputLabelProps={{ shrink: true }}
                  sx={style}
                  helperText={get(errors, 'termsAndConditions.message', undefined)}
                />
              </Grid>
              {!isHidden && (
                <Grid xs={12} item>
                  <FormControlLabel
                    control={
                      <Switch
                        disabled={
                          dataDetailVoucher?.data?.status !== 'DRAFT' ||
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
                        checked={isMission}
                        onChange={(_, val) => {
                          setIsMission(val)
                          setIsAr(val && false)
                          setIsSurvey(val && false)
                          setIsReedemItem(val && false)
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
                        disabled={
                          dataDetailVoucher?.data?.status !== 'DRAFT' ||
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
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
                        disabled={
                          dataDetailVoucher?.data?.status !== 'DRAFT' ||
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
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
                        disabled={
                          dataDetailVoucher?.data?.status !== 'DRAFT' ||
                          !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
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
                          disabled={
                            dataDetailVoucher?.data?.status !== 'DRAFT' ||
                            !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                          }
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
                      fullWidth
                      sx={style}
                      defaultValue={dataDetailVoucher?.data?.howToUse}
                      rows={4}
                      multiline
                      label='How to use'
                      placeholder='Enter How to use'
                      {...register('howToUse', {
                        required: 'This is required'
                      })}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                  id='combo-box-demo'
                  options={listBrands?.data || []}
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return listBrands?.data?.length ? ['Select All', ...filtered] : [...filtered]
                  }}
                  onChange={(e, values) => onChangeBrands(values)}
                  getOptionLabel={(options: any) => options.brandName || options}
                  value={brandValue}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                  id='combo-box-demo'
                  options={listOutlets?.data || []}
                  onChange={(e, values) => onChangeOutlets(values)}
                  getOptionLabel={(options: any) => options.outletName}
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
                  id='combo-box-demo'
                  options={listCategoryOutlets?.data || []}
                  value={categoryOutletValue}
                  onChange={(e, values) => onChangeCategoryOutlets(values)}
                  getOptionLabel={(options: any) => options.categoryOutletName || options.nameCategoryOutlet || options}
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
                  options={listCategoryGroup || []}
                  value={categoryGroupValue}
                  disabled={isCategoryGroupDisabled}
                  onChange={(e, values) => onChangeCategoryGroups(values)}
                  getOptionLabel={(opt: any) => opt.categoryGroup || opt}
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
                  disabled={!paramsCategoryGroup.length}
                  options={listCategoryGeneral || []}
                  value={categoryGeneralValue}
                  onChange={(e, values) => onChangeCategoryGeneral(values)}
                  getOptionLabel={(options: any) => options.categoryGeneralName || options.categoryGeneral}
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
                  id='combo-box-demo'
                  options={
                    listProducts?.data?.map((e: any, i: number) => ({
                      no: i,
                      productName: e?.productName,
                      id: e?.id
                    })) || []
                  }
                  onChange={(_, values) => onChangeProduct(values)}
                  value={productValue}
                  getOptionLabel={(options: any) => options.productName}
                  fullWidth
                  sx={style}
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
                  id='combo-box-demo'
                  value={groupValue}
                  options={listCustomerGroup?.data || []}
                  onChange={(_, values) => onChangeCustomerGroup(values)}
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  getOptionLabel={(options: any) => options.groupName || options}
                  fullWidth
                  sx={style}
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
                  fullWidth
                  sx={style}
                  multiple
                  disablePortal
                  filterOptions={(options: any, params: any) => {
                    const filtered = filter(options, params)
                    return ['Select All', ...filtered]
                  }}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  options={listTier?.data || []}
                  onChange={(_, values) => onChangeTiers(values)}
                  getOptionLabel={(option: any) => option.tierName || option}
                  value={tierValue}
                  renderInput={params => (
                    <TextField
                      {...params}
                      disabled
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
                  id='combo-box-demo'
                  options={listCustomerGroup?.data || []}
                  onChange={(_, values) => setValue('excludeCustomerGroups', values)}
                  defaultValue={listCustomerGroup?.data.filter((e: any) =>
                    dataDetailVoucher?.data?.excludeCustomerGroups.find((f: any) => f?.excludeCustomerGroup === e?.id)
                  )}
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  getOptionLabel={(options: any) => options.groupName || options.excludeCustomerGroupName}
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
                      error={get(errors, 'excludeCustomerGroups.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              {!isEVoucher && (
                <Grid item xs={12}>
                  <FormControlLabel
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                  disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
              {dataDetailVoucher?.data?.status !== 'DRAFT' && (
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={dataDetailVoucher?.data?.status}
                    >
                      <FormControlLabel
                        value={'ACTIVE'}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        value={'INACTIVE'}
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
              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Grid item xs={12}>
                  <Button size='medium' variant='contained' onClick={handleAddAutomatic}>
                    add automatic push notification
                  </Button>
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
                      disabled={mutation?.isLoading}
                      onClick={handleSubmit(val => onSubmit(val, ''), onSubmitError)}
                    >
                      {dataDetailVoucher?.data?.status === 'DRAFT' ? 'Publish' : 'Save Changes'}
                    </Button>
                  )}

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
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    sx={{
                      display: `${dataDetailVoucher?.data?.status === 'DRAFT' ? 'block' : 'none'}`
                    }}
                    disabled={mutation?.isLoading}
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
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
    dataDetailVoucher?.data,
    listCustomerGroup?.data,
    register,
    errors,
    ability,
    router,
    rewardBasedOption,
    watchValue.amount,
    watchValue.maxDiscount,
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
    isCategoryGroupDisabled,
    paramsCategoryGroup.length,
    listCategoryGeneral,
    categoryGeneralValue,
    listProducts?.data,
    productValue,
    paramsCategoryOutlet.length,
    groupValue,
    listTier?.data,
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
    filter,
    onChangeBrands,
    onChangeOutlets,
    onChangeCategoryOutlets,
    onChangeCategoryGroups,
    onChangeCategoryGeneral,
    onChangeProduct,
    onChangeCustomerGroup,
    onChangeTiers,
    onSubmit
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm}
        <ModalAddAutomatic
          openModal={openModalAutomatic}
          toggle={toggleModalAutomatic}
          automaticValue={automaticValue}
          onExportFile={onExportFile}
          from={dataDetailVoucher?.data?.status === 'DRAFT' ? 'Add' : 'View'}
          onSubmitAddAutomatic={(val: any) => onSubmitAddAutomatic(val)}
        />
      </>
    )
  }, [
    RenderForm,
    onExportFile,
    openModalAutomatic,
    dataDetailVoucher?.data?.status,
    toggleModalAutomatic,
    automaticValue,
    onSubmitAddAutomatic
  ])
  return RenderMain
}

export default EditVoucher
