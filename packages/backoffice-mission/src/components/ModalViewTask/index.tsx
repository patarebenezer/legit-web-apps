import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
import { useRouter } from 'next/router'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box,
  InputAdornment,
  FormControlLabel,
  Switch,
  createFilterOptions,
  FormHelperText
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import { IPropsTask } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { Dropzone } from 'src/components'
import { get, isEmpty } from 'lodash'
import {
  useGetlistBrand,
  useGetListOutlet,
  useGetListCategoryOutlet,
  useGetlistProduct,
  useGetListCategoryGroup,
  useGetlistCategoryGeneral,
  useGetDetailTasks,
  useEditTasks,
  useGetAllVoucherCode
} from 'src/hook'
import LinearProgress from '@mui/material/LinearProgress'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitUpdateTask: (_val: IPropsTask) => void
  tasksId: string | undefined
  isNotDraft: boolean
}

const taskType: { label: string; value: string }[] = [
  { label: 'Frequency Transaction', value: 'FREQUENCY_TRANSACTION' },
  { label: 'Spending Transaction', value: 'SPENDING_TRANSACTION' }
]

const rewardType: { label: string; value: string }[] = [
  { label: 'Cashback Coins', value: 'CASHBACK_COINS' },
  { label: 'No Reward', value: 'NO_REWARD' },
  { label: 'Voucher', value: 'VOUCHER' }
]

const dayType: { label: string; value: string }[] = [
  { label: 'Sunday', value: 'SUNDAY' },
  { label: 'Monday', value: 'MONDAY' },
  { label: 'Tuesday', value: 'TUESDAY' },
  { label: 'Wednesday', value: 'WEDNESDAY' },
  { label: 'Thursday', value: 'THURSDAY' },
  { label: 'Friday', value: 'FRIDAY' },
  { label: 'Saturday', value: 'SATURDAY' }
]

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

export function ModalViewTask(props: IProps) {
  const { openModal, toggle, onSubmitUpdateTask, tasksId, isNotDraft } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useEditTasks({ tasksId })
  const filter = createFilterOptions()
  const ability = useContext(AbilityContext)
  const { data: listVoucherCode } = useGetAllVoucherCode()
  const { data: dataDetailTasks, refetch: refetchDetail } = useGetDetailTasks({ tasksId })
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsTask>()

  //QUERY & STATE HIERARCHY API
  const [paramsBrand, setParamsBrand] = useState<any>([])
  const [paramsOutlet, setParamsOutlet] = useState<any>([])
  const [paramsCategoryOutlet, setParamsCategoryOutlet] = useState<any>([])
  const [paramsCateoryGroup, setParamsCateoryGroup] = useState<any>([])
  const [paramsCategoryGeneral, setParamsCategoryGeneral] = useState<any>([])

  const { data: listBrands } = useGetlistBrand({ openModal })
  const { data: listOutlets } = useGetListOutlet({ brandIds: paramsBrand })
  const { data: listCategoryOutlets } = useGetListCategoryOutlet({ outletIds: paramsOutlet })
  const { data: listCategoryGroup } = useGetListCategoryGroup({ openModal })
  const { data: listCategoryGeneral } = useGetlistCategoryGeneral(paramsCateoryGroup)
  const { data: listProducts } = useGetlistProduct({
    categoryOutletIds: paramsCategoryOutlet,
    categoryGeneralIds: paramsCategoryGeneral
  })

  //LOCAL STATE
  const [isDays, setIsDays] = useState<boolean>(true)
  const [isTime, setIsTime] = useState<boolean>(true)
  const [linkImage, setLinkImage] = useState<any>(null)
  const [brandValue, setBrandValue] = useState<any>([])
  const [outletValue, setOutletValue] = useState<any>([])
  const [categoryOutletValue, setCategoryOutletValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [categoryGroupValue, setCategoryGroupValue] = useState<any>([])
  const [productValue, setProductValue] = useState<any>([])
  const [taskTypeLabel, setTaskTypeLabel] = useState<string>('')
  const [isNoReward, setIsNoReward] = useState<boolean>()
  const [isRewardVoucher, setIsRewardVoucher] = useState<boolean>()
  const [isCategoryGroupDisabled, setIsCategoryGroupDisabled] = useState<boolean>(true)

  //USE EFFECT
  useEffect(() => {
    if (!isEmpty(dataDetailTasks?.data) && !isEmpty(listBrands?.data) && openModal) {
      setIsCategoryGroupDisabled(true)
      setValue('taskName', dataDetailTasks?.data?.taskName)
      setValue('taskType', dataDetailTasks?.data?.taskType)
      setValue('taskTypeValue', dataDetailTasks?.data?.taskTypeValue)
      setValue('minSpending', dataDetailTasks?.data?.minSpending)
      setValue('rewardType', dataDetailTasks?.data?.rewardType)
      setIsNoReward(dataDetailTasks?.data?.rewardType === 'NO_REWARD')
      setIsRewardVoucher(dataDetailTasks?.data?.rewardType === 'VOUCHER')
      setValue('rewardTypeValue', dataDetailTasks?.data?.rewardTypeValue)
      setValue('description', dataDetailTasks?.data?.description)
      setValue('linkUrl', dataDetailTasks?.data?.linkUrl)
      setValue('selectDay', dataDetailTasks?.data?.selectDay)
      setValue('timeFrom', dataDetailTasks?.data?.timeFrom)
      setValue('timeUntil', dataDetailTasks?.data?.timeUntil)
      setValue('imageUrl', dataDetailTasks?.data?.imageUrl)
      setValue('brands', dataDetailTasks?.data?.brands)
      setBrandValue(
        dataDetailTasks?.data?.brands?.length
          ? listBrands?.data?.filter((e: any) => dataDetailTasks?.data?.brands?.find((f: any) => e?.brandId === f?.id))
          : ['Select All']
      )
      setValue('outlets', dataDetailTasks?.data?.outlets)
      setOutletValue(
        dataDetailTasks?.data?.outlets.length === 0 ? [{ outletName: 'Select All' }] : dataDetailTasks?.data?.outlets
      )
      setIsDays(dataDetailTasks?.data?.daysOfTheWeek)
      setIsTime(dataDetailTasks?.data?.time)
      setCategoryOutletValue(
        dataDetailTasks?.data?.categoryOutlets.length === 0
          ? [{ nameCategoryOutlet: 'Select All' }]
          : dataDetailTasks?.data?.categoryOutlets
      )
      setValue('categoryOutlets', dataDetailTasks?.data?.categoryOutlets)
      setCategoryOutletValue(
        dataDetailTasks?.data?.categoryOutlets.length === 0
          ? [{ nameCategoryOutlet: 'Select All' }]
          : dataDetailTasks?.data?.categoryOutlets
      )
      setValue('products', dataDetailTasks?.data?.products)
      setProductValue(
        dataDetailTasks?.data?.products?.length === 0
          ? [{ productName: 'Select All' }]
          : dataDetailTasks?.data?.products
      )
      setValue('categoryGroups', dataDetailTasks?.data?.categoryGroups)
      setCategoryGroupValue(
        dataDetailTasks?.data?.categoryGroups?.length === 0 ? ['Select All'] : dataDetailTasks?.data?.categoryGroups
      )
      setLinkImage(dataDetailTasks?.data?.imageUrl ?? null)
      setValue('categoryGenerals', dataDetailTasks?.data?.categoryGenerals)
      setCategoryGeneralValue(
        dataDetailTasks?.data?.categoryGenerals?.length === 0
          ? [{ categoryGeneral: 'Select All' }]
          : dataDetailTasks?.data?.categoryGenerals
      )
      setParamsBrand([])
      setParamsOutlet([])
      setParamsCategoryOutlet([])
      setParamsCateoryGroup([])
      setParamsCategoryGeneral([])
    }
  }, [dataDetailTasks?.data, listBrands?.data, openModal, setValue])

  //FUNCTIONS
  const onChangeBrands = useCallback(
    (values: any) => {
      if (values.some((e: any) => e === 'Select All')) {
        setValue('brands', [])
        setBrandValue(['Select All'])
        setParamsBrand(listBrands?.data.map((e: any) => e?.brandId))
      } else {
        setValue('brands', values?.map((e: any) => e))
        setBrandValue(values?.map((e: any) => e))
        setParamsBrand(values?.map((e: any) => e?.brandId))
      }
      setParamsOutlet([])
      setValue('outlets', [])
      setOutletValue([])
      setParamsCategoryOutlet([])
      setValue('categoryOutlets', [])
      setCategoryOutletValue([])
      setParamsCateoryGroup([])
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
        setValue('outlets', values?.length === listOutlets?.data?.length ? [] : values?.map((e: any) => e))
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
          values?.length === listCategoryOutlets?.data?.length
            ? []
            : values?.map((e: any) => ({ nameCategoryOutlet: e?.nameCategoryOutlet, id: e?.id }))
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
        setParamsCateoryGroup(listCategoryGroup)
        setValue('categoryGroups', [])
        setCategoryGroupValue(['Select All'])
      } else {
        setParamsCateoryGroup(values)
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
          values?.length === listCategoryGeneral?.length
            ? []
            : values?.map((e: any) => ({ categoryGeneral: e?.categoryGeneral, id: e?.id }))
        )
      }
      setValue('products', [])
      setProductValue([])
    },
    [listCategoryGeneral, setValue]
  )

  const onChangeProduct = useCallback(
    (values: any) => {
      if (values.some((e: any) => e.id === 0)) {
        setProductValue([{ productName: 'Select All', id: 0 }])
        setValue('products', [])
      } else {
        setProductValue(
          values?.length === listProducts?.data?.length
            ? [{ productName: 'Select All', id: 0 }]
            : values?.map((e: any) => ({ productName: e?.productName, id: e?.id }))
        )
        setValue(
          'products',
          values?.length === listProducts?.data?.length
            ? []
            : values?.map((e: any) => ({ productName: e?.productName, id: e?.id }))
        )
      }
    },
    [setValue, listProducts?.data]
  )

  const onSubmit = useCallback(
    (val: IPropsTask) => {
      // list array to string
      const brandString: any =
        val?.brands.length === listBrands?.data.length ? [] : val?.brands.map((e: any) => e?.brandName ?? e?.name)
      const outletString: any =
        val?.outlets.length === listOutlets?.data.length ? [] : val?.outlets.map((e: any) => e?.outletName ?? e?.name)
      const categoryOutletString: any =
        val?.categoryOutlets.length === listCategoryOutlets?.data.length
          ? []
          : val?.categoryOutlets.map((e: any) => e?.nameCategoryOutlet ?? e?.name)
      const categoryGroupString: any =
        val?.categoryGroups.length === listCategoryGroup?.length ? [] : val?.categoryGroups
      const categoryGeneralString: any =
        val?.categoryGenerals.length === listCategoryGeneral?.length
          ? []
          : val?.categoryGenerals.map((e: any) => e?.categoryGeneral ?? e?.name)
      const productString: any =
        val?.products.length === listProducts?.data.length
          ? []
          : val?.products.map((e: any) => e?.productName ?? e?.name)

      try {
        mutation.mutate(
          {
            taskName: val?.taskName,
            taskType: taskType.find(e => e.label === val?.taskType || e.value === val?.taskType)?.value,
            taskTypeValue: val?.taskTypeValue,
            minSpending: val?.minSpending,
            rewardType: rewardType.find(e => e.label === val?.rewardType || e.value === val?.rewardType)?.value,
            rewardTypeValue: !isNoReward ? val?.rewardTypeValue?.toString().split('-')[0].trim() : '',
            description: val?.description ?? '',
            linkUrl: val?.linkUrl ? val?.linkUrl : null,
            daysOfTheWeek: isDays,
            selectDay: isDays
              ? dayType.find(e => e.label === val?.selectDay || e.value === val?.selectDay)?.value
              : 'NONE',
            time: isTime,
            timeFrom: isTime ? val?.timeFrom : null,
            timeUntil: isTime ? val?.timeUntil : null,
            imageUrl: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
            brands:
              val?.brands.length === listBrands?.data.length
                ? []
                : val.brands?.map((e: any) => ({ id: e?.brandId || e?.id, name: e?.brandName || e?.name })) ?? [],
            outlets:
              val?.outlets.length === listOutlets?.data.length
                ? []
                : val?.outlets.map((e: any) => ({
                    id: e?.id,
                    name: e?.outletName || e?.name,
                    outletCode: e?.outletCode
                  })),
            categoryOutlets:
              val?.categoryOutlets.length === listCategoryOutlets?.data.length
                ? []
                : val?.categoryOutlets.map((e: any) => ({ id: e?.id, name: e?.nameCategoryOutlet || e?.name })),
            categoryGroups:
              val?.categoryGroups.length === listCategoryGroup?.length ? [] : [...new Set(val?.categoryGroups)],
            categoryGenerals:
              val?.categoryGenerals.length === listCategoryGeneral?.length
                ? []
                : val?.categoryGenerals.map((e: any) => ({ id: e?.id, name: e?.categoryGeneral || e?.name })),
            products:
              val?.products.length === listProducts?.data.length
                ? []
                : val?.products.map((e: any) => ({ id: e?.id, name: e?.productName || e?.name }))
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                onSubmitUpdateTask({
                  id: tasksId,
                  taskName: val?.taskName,
                  taskType: taskType.find(e => e.label === val?.taskType || e.value === val?.taskType)?.label,
                  taskTypeValue: val?.taskTypeValue,
                  minSpending: val?.minSpending,
                  rewardType: rewardType.find(e => e.label === val?.rewardType || e.value === val?.rewardType)?.label,
                  rewardTypeValue: !isNoReward ? val?.rewardTypeValue : '',
                  description: val?.description,
                  selectDay: isDays
                    ? dayType.find(e => e.label === val?.selectDay || e.value === val?.selectDay)?.label
                    : null,
                  timeFrom: isTime ? val?.timeFrom : null,
                  timeUntil: isTime ? val?.timeUntil : null,
                  imageUrl: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
                  brands: brandString.toString() ? brandString.toString() : 'All',
                  outlets: outletString.toString() ? outletString.toString() : 'All',
                  categoryOutlets: categoryOutletString.toString() ? categoryOutletString.toString() : 'All',
                  categoryGroups: categoryGroupString.toString() ? categoryGroupString.toString() : 'All',
                  categoryGenerals: categoryGeneralString.toString() ? categoryGeneralString.toString() : 'All',
                  products: productString.toString() ? productString.toString() : 'All'
                })
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Task'
                  })
                )
                refetchDetail()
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
      isDays,
      isNoReward,
      isTime,
      linkImage,
      listBrands?.data,
      listCategoryGeneral,
      listCategoryGroup,
      listCategoryOutlets?.data,
      listOutlets?.data,
      listProducts?.data,
      mutation,
      onSubmitUpdateTask,
      refetchDetail,
      tasksId
    ]
  )

  const renderMain = useMemo(() => {
    if (isEmpty(dataDetailTasks?.data)) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <>
          <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
            <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
              <Typography variant='h4' component='span'>
                View Task
              </Typography>
              <Typography variant='body2'>Please fill in the data correctly</Typography>
            </DialogTitle>
            <form onSubmit={handleSubmit(onSubmit)}>
              <DialogContent>
                <Grid container spacing={5}>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Task Name'
                      fullWidth
                      placeholder='Enter Task Name'
                      {...register('taskName', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{
                        shrink: true
                      }}
                      sx={style}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      error={get(errors, 'taskName.message', '') === '' ? false : true}
                      helperText={get(errors, 'taskName.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={5}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={taskType}
                      fullWidth
                      onChange={(_, values: any) => {
                        setTaskTypeLabel(values?.label)
                      }}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      defaultValue={
                        taskType &&
                        taskType[taskType?.findIndex(x => x?.value === dataDetailTasks?.data?.taskType) ?? 0]
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('taskType', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Task Type'
                          size='small'
                          color='error'
                          InputLabelProps={{
                            shrink: true
                          }}
                          sx={style}
                          label='Task Type '
                          error={get(errors, 'taskType.message', '') === '' ? false : true}
                          helperText={get(errors, 'taskType.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={7}>
                    <NumericFormat
                      size='small'
                      label={
                        taskTypeLabel === 'Frequency Transaction'
                          ? 'Total'
                          : taskTypeLabel
                          ? 'Amount'
                          : 'Choose Task Type'
                      }
                      placeholder={`Enter ${
                        taskTypeLabel === 'Frequency Transaction'
                          ? 'Total'
                          : taskTypeLabel
                          ? 'Amount'
                          : 'Choose Task Type'
                      }`}
                      value={dataDetailTasks?.data?.taskTypeValue}
                      sx={style}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      customInput={TextField}
                      onValueChange={val => setValue('taskTypeValue', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      InputLabelProps={{
                        shrink: true
                      }}
                      fullWidth
                      required
                      color='error'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <NumericFormat
                      size='small'
                      label='Minimum Spending'
                      placeholder='Enter Minimum Spending'
                      customInput={TextField}
                      onValueChange={val => setValue('minSpending', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      value={dataDetailTasks?.data?.minSpending}
                      required
                      InputLabelProps={{
                        shrink: true
                      }}
                      sx={style}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                      }}
                      fullWidth
                      color='error'
                    />
                  </Grid>
                  <Grid item xs={12} md={!isNoReward ? 5 : 12}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={rewardType}
                      onChange={(_, values: any) => {
                        setIsNoReward(values?.value === 'NO_REWARD')
                        setIsRewardVoucher(values?.value === 'VOUCHER')
                      }}
                      defaultValue={
                        rewardType &&
                        rewardType[rewardType?.findIndex(x => x?.value === dataDetailTasks?.data?.rewardType) ?? 0]
                      }
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardType', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Reward Type'
                          size='small'
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='error'
                          label='Reward Type '
                          error={get(errors, 'rewardsType.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  {isRewardVoucher && (
                    <Grid item xs={12} md={7}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={
                          listVoucherCode?.map((e: any) => ({
                            voucherId: e?.voucherId,
                            voucherCode: e?.voucherCode,
                            voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                          })) || []
                        }
                        getOptionLabel={(options: any) => options?.voucherLabel}
                        fullWidth
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        defaultValue={listVoucherCode
                          ?.map((e: any) => ({
                            voucherId: e?.voucherId,
                            voucherCode: e?.voucherCode,
                            voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                          }))
                          ?.find((e: any) => e?.voucherCode === dataDetailTasks?.data?.rewardTypeValue)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('rewardTypeValue', {
                              required: 'This is required.'
                            })}
                            sx={style}
                            className='form-control'
                            placeholder='Choose Voucher ID'
                            size='small'
                            color='error'
                            label='Voucher ID '
                            error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                          />
                        )}
                      />
                      {errors?.rewardTypeValue && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          <>{errors?.rewardTypeValue?.message}</>
                        </FormHelperText>
                      )}
                    </Grid>
                  )}
                  {isNoReward || isRewardVoucher ? null : (
                    <Grid item xs={12} md={7}>
                      <NumericFormat
                        size='small'
                        label='Amount'
                        placeholder='Amount'
                        customInput={TextField}
                        sx={style}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        onValueChange={val => setValue('rewardTypeValue', val.floatValue)}
                        thousandSeparator='.'
                        value={isRewardVoucher ? '' : dataDetailTasks?.data?.rewardTypeValue}
                        decimalSeparator=','
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        required
                        color='error'
                      />
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <TextField
                      rows={4}
                      multiline
                      fullWidth
                      label='Description'
                      placeholder='Enter Description'
                      id='textarea-outlined-static'
                      {...register('description')}
                      color='error'
                      InputLabelProps={{
                        shrink: true
                      }}
                      sx={style}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      error={get(errors, 'description.message', '') === '' ? false : true}
                      helperText={get(errors, 'description.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControlLabel
                      sx={{ mb: '1px' }}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      control={
                        <Switch
                          checked={isDays}
                          onChange={() => {
                            setIsDays(!isDays)
                          }}
                        />
                      }
                      label='Days Of The Week'
                    />
                  </Grid>
                  {isDays && (
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={dayType}
                        fullWidth
                        defaultValue={
                          dayType && dayType[dayType?.findIndex(x => x?.value === dataDetailTasks?.data?.selectDay)]
                        }
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('selectDay', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Select Day'
                            size='small'
                            InputLabelProps={{
                              shrink: true
                            }}
                            sx={style}
                            color='error'
                            label='Select Day '
                            error={get(errors, 'selectDay.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <FormControlLabel
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      sx={{ my: '1px' }}
                      control={
                        <Switch
                          checked={isTime}
                          onChange={() => {
                            setIsTime(!isTime)
                          }}
                        />
                      }
                      label='Time'
                    />
                  </Grid>
                  {isTime && (
                    <>
                      <Grid item xs={12} md={6}>
                        <TextField
                          id='time'
                          type='time'
                          onChange={(e: any) => {
                            setValue('timeFrom', e.target.value)
                          }}
                          label='From'
                          size='small'
                          fullWidth
                          sx={style}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                          defaultValue={dataDetailTasks?.data?.timeFrom}
                          InputLabelProps={{
                            shrink: true
                          }}
                          required
                          color='error'
                          error={get(errors, 'from.message', '') === '' ? false : true}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          id='time'
                          type='time'
                          onChange={(e: any) => {
                            setValue('timeUntil', e.target.value)
                          }}
                          sx={style}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                          label='Until'
                          defaultValue={dataDetailTasks?.data?.timeUntil}
                          size='small'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          required
                          color='error'
                          error={get(errors, 'until.message', '') === '' ? false : true}
                        />
                      </Grid>
                    </>
                  )}
                  <Grid item xs={12}>
                    <TextField
                      {...register('linkUrl', {})}
                      label='Link URL'
                      size='small'
                      fullWidth
                      color='error'
                      error={get(errors, 'linkUrl.message', '') === '' ? false : true}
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
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      options={listBrands?.data || []}
                      onChange={(_, values) => {
                        onChangeBrands(values)
                      }}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || isNotDraft}
                      value={brandValue}
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      getOptionLabel={(opt: any) => opt.brandName || opt.name || opt}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Brand'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Brand'
                          sx={style}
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
                      options={listOutlets?.data || []}
                      onChange={(_, values) => onChangeOutlets(values)}
                      getOptionLabel={(options: any) => options.outletName || options.name || options}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.outletName}
                          </li>
                        )
                      }}
                      fullWidth
                      value={outletValue}
                      disabled={!paramsBrand.length}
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
                          sx={style}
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
                      options={listCategoryOutlets?.data || []}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.nameCategoryOutlet}
                          </li>
                        )
                      }}
                      onChange={(_, values) => onChangeCategoryOutlets(values)}
                      getOptionLabel={(options: any) => options.nameCategoryOutlet || options.name}
                      disabled={!paramsOutlet.length}
                      value={categoryOutletValue}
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
                          sx={style}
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
                      disabled={isCategoryGroupDisabled}
                      onChange={(_, values) => onChangeCategoryGroups(values)}
                      getOptionLabel={(opt: any) => opt}
                      fullWidth
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return ['Select All', ...filtered]
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Category Group'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Category Group'
                          sx={style}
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
                      options={listCategoryGeneral || []}
                      value={categoryGeneralValue}
                      disabled={!paramsCateoryGroup.length}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.id}>
                            {option.categoryGeneral}
                          </li>
                        )
                      }}
                      onChange={(_, values) => onChangeCategoryGeneral(values)}
                      getOptionLabel={(options: any) => options.categoryGeneral || options.name}
                      fullWidth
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
                          sx={style}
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
                      filterOptions={(options: any, params: any) => {
                        const filtered = filter(options, params)
                        return listProducts?.data?.length
                          ? [{ productName: 'Select All', id: 0 }, ...filtered]
                          : [...filtered]
                      }}
                      onChange={(e, values) => onChangeProduct(values)}
                      renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                        return (
                          <li {...props} key={option.no}>
                            {option.productName}
                          </li>
                        )
                      }}
                      disabled={!paramsCategoryOutlet.length}
                      getOptionLabel={(options: any) => options.productName || options.name}
                      fullWidth
                      value={productValue}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Product Item'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Product Item'
                          sx={style}
                          color='error'
                          error={get(errors, 'products.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </DialogContent>
              <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                <Box className='demo-space-x'>
                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button disabled={mutation.isLoading} size='large' type='submit' variant='contained'>
                      Submit
                    </Button>
                  )}

                  <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                    Cancel
                  </Button>
                </Box>
              </DialogActions>
            </form>
          </Dialog>
        </>
      )
    }
  }, [
    dataDetailTasks?.data,
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    register,
    ability,
    router.pathname,
    isNotDraft,
    errors,
    taskTypeLabel,
    isNoReward,
    isRewardVoucher,
    listVoucherCode,
    isDays,
    isTime,
    linkImage,
    listBrands?.data,
    brandValue,
    listOutlets?.data,
    outletValue,
    paramsBrand,
    listCategoryOutlets?.data,
    paramsOutlet,
    categoryOutletValue,
    listCategoryGroup,
    categoryGroupValue,
    isCategoryGroupDisabled,
    listCategoryGeneral,
    categoryGeneralValue,
    paramsCateoryGroup,
    listProducts?.data,
    paramsCategoryOutlet,
    productValue,
    mutation.isLoading,
    setValue,
    onChangeBrands,
    filter,
    onChangeOutlets,
    onChangeCategoryOutlets,
    onChangeCategoryGroups,
    onChangeCategoryGeneral,
    onChangeProduct
  ])

  return <>{renderMain}</>
}

export default ModalViewTask
