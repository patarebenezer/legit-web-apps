import React, { useCallback, useEffect, useMemo, useState } from 'react'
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
import { get } from 'lodash'
import {
  useGetlistBrand,
  useGetListOutlet,
  useGetListCategoryOutlet,
  useGetlistProduct,
  useGetListCategoryGroup,
  useGetlistCategoryGeneral,
  useAddTask,
  useGetAllVoucherCode
} from 'src/hook'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitAddTask: (_val: IPropsTask) => void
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

const DEFAULT_VALUES = {
  taskName: '',
  taskType: '',
  taskTypeValue: '',
  minSpending: null,
  rewardType: '',
  rewardTypeValue: '',
  description: '',
  selectDay: '',
  timeFrom: '',
  timeUntil: '',
  imageUrl: '',
  brands: [],
  outlets: [],
  categoryOutlets: [],
  categoryGroups: [],
  categoryGenerals: [],
  products: []
}

export function ModalAddTask(props: IProps) {
  const { openModal, toggle, onSubmitAddTask } = props
  //QUERY
  const mutation = useAddTask()
  const filter = createFilterOptions()
  const dispatch = useAppDispatch()
  const { data: listVoucherCode } = useGetAllVoucherCode()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsTask>({
    defaultValues: DEFAULT_VALUES
  })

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
  const [categoryGroupValue, setCategoryGroupValue] = useState<any>([])
  const [categoryGeneralValue, setCategoryGeneralValue] = useState<any>([])
  const [productValue, setProductValue] = useState<any>([])
  const [taskTypeLabel, setTaskTypeLabel] = useState<string>('')
  const [isNoReward, setIsNoReward] = useState<boolean>(false)
  const [isRewardVoucher, setIsRewardVoucher] = useState<boolean>(false)

  //USE EFFECT
  useEffect(() => {
    if (openModal) {
      setIsTime(true), setIsDays(true), setBrandValue([])
      setOutletValue([])
      setCategoryOutletValue([])
      setCategoryGroupValue([])
      setCategoryGeneralValue([])
      setProductValue([])
      setLinkImage(null)
      setParamsBrand([])
      setParamsOutlet([])
      setParamsCategoryOutlet([])
      setParamsCateoryGroup([])
      setIsNoReward(false)
      setIsRewardVoucher(false)
      reset(DEFAULT_VALUES)
    }
  }, [openModal, reset, setValue])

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
        val?.brands.length === listBrands?.data.length ? [] : val?.brands.map((e: any) => e?.brandName)
      const outletString: any =
        val?.outlets.length === listOutlets?.data.length ? [] : val?.outlets.map((e: any) => e?.outletName)
      const categoryOutletString: any =
        val?.categoryOutlets.length === listCategoryOutlets?.data.length
          ? []
          : val?.categoryOutlets.map((e: any) => e?.nameCategoryOutlet)
      const categoryGroupString: any =
        val?.categoryGroups.length === listCategoryGroup?.length ? [] : val?.categoryGroups
      const categoryGeneralString: any =
        val?.categoryGenerals.length === listCategoryGeneral?.length
          ? []
          : val?.categoryGenerals.map((e: any) => e?.categoryGeneral)
      const productString: any =
        val?.products?.length === listProducts?.data?.length ? [] : val?.products.map((e: any) => e?.productName)

      try {
        mutation.mutate(
          {
            taskName: val?.taskName,
            taskType: taskType.find(e => e.label === val?.taskType)?.value,
            taskTypeValue: val?.taskTypeValue,
            minSpending: val?.minSpending,
            rewardType: rewardType.find(e => e.label === val?.rewardType)?.value,
            rewardTypeValue: !isNoReward ? val?.rewardTypeValue?.toString().split('-')[0].trim() : '',
            description: val?.description ?? '',
            linkUrl: val?.linkUrl ? val?.linkUrl : null,
            daysOfTheWeek: isDays,
            selectDay: isDays ? dayType.find(e => e.label === val?.selectDay)?.value : 'NONE',
            time: isTime,
            timeFrom: isTime ? val?.timeFrom : null,
            timeUntil: isTime ? val?.timeUntil : null,
            imageUrl: linkImage?.data?.data?.link ?? null,
            brands:
              val?.brands.length === listBrands?.data.length
                ? []
                : val?.brands.map((e: any) => ({ id: e?.brandId, name: e?.brandName })) ?? [],
            outlets:
              val?.outlets.length === listOutlets?.data.length
                ? []
                : val?.outlets.map((e: any) => ({ id: e?.id, name: e?.outletName, outletCode: e?.outletCode })),
            categoryOutlets:
              val?.categoryOutlets.length === listCategoryOutlets?.data.length
                ? []
                : val?.categoryOutlets.map((e: any) => ({ id: e?.id, name: e?.nameCategoryOutlet })),
            categoryGroups: val?.categoryGroups.length === listCategoryGroup?.length ? [] : val?.categoryGroups,
            categoryGenerals:
              val?.categoryGenerals.length === listCategoryGeneral?.length
                ? []
                : val?.categoryGenerals.map((e: any) => ({ id: e?.id, name: e?.categoryGeneral })),
            products:
              val?.products.length === listProducts?.data.length
                ? []
                : val?.products.map((e: any) => ({ id: e?.id, name: e?.productName }))
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                onSubmitAddTask({
                  id: data?.data?.id,
                  taskName: val?.taskName,
                  taskType: val?.taskType,
                  taskTypeValue: val?.taskTypeValue,
                  minSpending: val?.minSpending,
                  rewardType: val?.rewardType,
                  rewardTypeValue: !isNoReward ? val?.rewardTypeValue : '',
                  description: val?.description,
                  selectDay: isDays ? val?.selectDay : null,
                  timeFrom: isTime ? val?.timeFrom + ':00' : null,
                  timeUntil: isTime ? val?.timeUntil + ':00' : null,
                  imageUrl: linkImage?.data?.data?.link ?? null,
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
                    msg: 'Success Add Task'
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
      isDays,
      isNoReward,
      isTime,
      linkImage?.data?.data?.link,
      listBrands?.data,
      listCategoryGeneral,
      listCategoryGroup,
      listCategoryOutlets?.data,
      listOutlets?.data,
      listProducts?.data,
      mutation,
      onSubmitAddTask
    ]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span'>
              Add Task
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
                    disabled={!taskTypeLabel}
                    customInput={TextField}
                    onValueChange={val => setValue('taskTypeValue', val.floatValue)}
                    thousandSeparator='.'
                    decimalSeparator=','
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
                    required
                    InputProps={{
                      startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                    }}
                    fullWidth
                    color='error'
                  />
                </Grid>
                <Grid item xs={12} md={isNoReward ? 12 : 5}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={rewardType}
                    onChange={(_, values: any) => {
                      setIsNoReward(values?.value === 'NO_REWARD')
                      setIsRewardVoucher(values?.value === 'VOUCHER')
                    }}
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
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardTypeValue', {
                            required: 'This is required.'
                          })}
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
                      onValueChange={val => setValue('rewardTypeValue', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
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
                    placeholder='Description'
                    id='textarea-outlined-static'
                    {...register('description')}
                    color='error'
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    sx={{ mb: '1px' }}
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
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('selectDay', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Select Day'
                          size='small'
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
                        label='Until'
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
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    options={listBrands?.data || []}
                    value={brandValue || []}
                    onChange={(_, values) => {
                      onChangeBrands(values)
                    }}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    getOptionLabel={(opt: any) => opt.brandName || opt}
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
                    getOptionLabel={(options: any) => options.outletName || options}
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
                    getOptionLabel={(options: any) => options.nameCategoryOutlet}
                    value={categoryOutletValue}
                    disabled={!paramsOutlet.length}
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
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.id}>
                          {option.categoryGeneral}
                        </li>
                      )
                    }}
                    disabled={!paramsCateoryGroup.length}
                    onChange={(_, values) => onChangeCategoryGeneral(values)}
                    getOptionLabel={(options: any) => options.categoryGeneral}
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
                    onChange={(e, values) => onChangeProduct(values)}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.no}>
                          {option.productName}
                        </li>
                      )
                    }}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return listProducts?.data?.length
                        ? [{ productName: 'Select All', id: 0 }, ...filtered]
                        : [...filtered]
                    }}
                    getOptionLabel={(options: any) => options.productName}
                    fullWidth
                    value={productValue}
                    disabled={!paramsCategoryOutlet.length}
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
                <Button disabled={mutation.isLoading} size='large' type='submit' variant='contained'>
                  Submit
                </Button>
                <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    brandValue,
    categoryGeneralValue,
    categoryGroupValue,
    categoryOutletValue,
    errors,
    filter,
    handleSubmit,
    isDays,
    isNoReward,
    isRewardVoucher,
    isTime,
    linkImage,
    listBrands?.data,
    listCategoryGeneral,
    listCategoryGroup,
    listCategoryOutlets?.data,
    listOutlets?.data,
    listProducts?.data,
    listVoucherCode,
    mutation.isLoading,
    onChangeBrands,
    onChangeCategoryGeneral,
    onChangeCategoryGroups,
    onChangeCategoryOutlets,
    onChangeOutlets,
    onChangeProduct,
    onSubmit,
    openModal,
    outletValue,
    paramsBrand,
    paramsCategoryOutlet,
    paramsCateoryGroup,
    paramsOutlet,
    productValue,
    register,
    setValue,
    taskTypeLabel,
    toggle
  ])

  return <>{renderMain}</>
}

export default ModalAddTask
