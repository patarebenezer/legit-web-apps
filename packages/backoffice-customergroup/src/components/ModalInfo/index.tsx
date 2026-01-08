import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { styled } from '@mui/material/styles'
import { get, isEmpty } from 'lodash'
import moment from 'moment'
import { NumericFormat } from 'react-number-format'

interface IFormInput {
  ageFrom?: number | null
  ageTo?: number | null
  brandIds?: any
  categoryIds?: any
  categoryOutletIds?: any
  frequencyFrom?: number | null
  frequencyTo?: number | null
  gender?: string | null
  startDate?: string | null
  endDate?: string | null
  preferenceIds?: any
  spendingFrom?: number | null
  spendingTo?: number | null
  voucherId?: string | null
  voucherCode?: string | null
  statusVoucher?: string | null
  automaticInsert?: boolean | null
  startLastTransaction?: string | null
  endLastTransaction?: string | null
}

interface optionsType {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  outlets?: []
  inactiveDatetime?: string | null
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
}

interface optionTypeCategory {
  categoryId: number
  categoryGeneral: string
  isActive: boolean
  createdAt: Date
  updatedAt?: any
  isDeleted: boolean
  deletedAt?: any
}
interface optionTypeCategoryOutlet {
  id: string
  name: string
}
interface optionTypePreferences {
  preferenceId: number
  category: string
  preferenceItem: string
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  deletedAt: any
}

interface optionVoucher {
  voucherId: string
  voucherCode: string
  voucherName: string
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: optionsType[]
  optionsPreferences: optionTypePreferences[]
  optionsCategory: optionTypeCategory[]
  optionsCategoryOutlet: optionTypeCategoryOutlet[]
  setFormData: (_val: IFormInput) => void
  optionsVoucher: optionVoucher[]
  setAutomaticInsert: any
  automaticInsert: any
}

const categoryOptions = [
  { label: 'Age', value: '0' },
  { label: 'Brand', value: '1' },
  { label: 'Category (General)', value: '2' },
  { label: 'Category (Outlet)', value: '3' },
  { label: 'Frequency', value: '4' },
  { label: 'Gender', value: '5' },
  { label: 'Periode Transaction', value: '6' },
  // { label: 'Preferences', value: '7' },
  { label: 'Spending', value: '8' },
  { label: 'Voucher', value: '9' },
  { label: 'Last Transaction', value: '10' }
]

const ImgStyled = styled('img')(({ theme }) => ({
  width: 24,
  height: 24,
  borderRadius: 12,
  marginTop: theme.spacing(-1.5)
}))

export function ModalInfo(props: IProps) {
  const {
    openModal,
    toggle,
    setFormData,
    options,
    optionsPreferences,
    optionsCategory,
    optionsCategoryOutlet,
    optionsVoucher,
    automaticInsert,
    setAutomaticInsert
  } = props
  const [fields, setFields] = useState<any>([{ category: '' }])
  const [dataOptions] = useState<any>([])
  const [dataListCategory, setDataListCategory] = useState<any>([])
  const [dataOptionsCategoryOutlet] = useState<any>([])
  const [dataListCategoryOutlet, setDataListCategoryOutlet] = useState<any>([])
  const [dataOptionsBrands, setDataOptionsBrands] = useState<any>([])
  const [dataListBrand, setDataListBrand] = useState<any>([])
  const [dataOptionsPreferences, setDataOptionsPreferences] = useState<any>([])
  const [dataListPreferences, setDataListPreferences] = useState<any>([])
  const addField = useCallback(() => {
    setFields([...fields, { category: '' }])
  }, [fields])

  const handleChange = useCallback(
    (index: any, value: any) => {
      let categories = [...fields]
      categories[index] = { category: value }
      setFields(categories)
    },
    [fields]
  )

  useEffect(() => {
    if (!isEmpty(options)) {
      let brands = []
      brands.push({ brandName: 'Select All', brandId: 0 })
      for (let key7 in options) {
        brands.push(options[key7])
      }
      setDataOptionsBrands(brands)
    }
  }, [options])

  useEffect(() => {
    if (!isEmpty(optionsPreferences)) {
      let preferences = []
      preferences.push({ preferenceItem: 'Select All', preferenceId: 0 })
      for (let key1 in optionsPreferences) {
        preferences.push(optionsPreferences[key1])
      }
      setDataOptionsPreferences(preferences)
    }
  }, [optionsPreferences])

  useEffect(() => {
    if (!isEmpty(optionsCategory)) {
      dataOptions.push({ categoryGeneral: 'Select All', categoryId: 0 })
      for (let key5 in optionsCategory) {
        dataOptions.push(optionsCategory[key5])
      }
    }
  }, [optionsCategory, dataOptions])

  useEffect(() => {
    if (!isEmpty(optionsCategoryOutlet)) {
      dataOptionsCategoryOutlet.push({ name: 'Select All', id: '0' })
      for (let key in optionsCategoryOutlet) {
        dataOptionsCategoryOutlet.push(optionsCategoryOutlet[key])
      }
    }
  }, [optionsCategoryOutlet, dataOptionsCategoryOutlet])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      ageFrom: null,
      ageTo: null,
      brandIds: null,
      categoryIds: null,
      categoryOutletIds: null,
      frequencyFrom: null,
      frequencyTo: null,
      gender: null,
      startDate: null,
      endDate: null,
      preferenceIds: null,
      spendingFrom: null,
      spendingTo: null,
      voucherCode: null,
      voucherId: null,
      statusVoucher: null,
      startLastTransaction: null,
      endLastTransaction: null,
      automaticInsert: automaticInsert
    }
  })

  const resetPerField = useCallback(
    (category: string) => {
      switch (category) {
        case 'Age':
          setValue('ageFrom', null)
          setValue('ageTo', null)
          break
        case 'Brand':
          setValue('brandIds', null)
          break
        case 'Category (General)':
          setValue('categoryIds', null)
          break
        case 'Category (Outlet)':
          setValue('categoryOutletIds', null)
          break
        case 'Frequency':
          setValue('frequencyFrom', null)
          setValue('frequencyTo', null)
          break
        case 'Gender':
          setValue('gender', null)
          break
        case 'Periode Transaction':
          setValue('startDate', null)
          setValue('endDate', null)
          break
        case 'Preferences':
          setValue('preferenceIds', null)
          break
        case 'Spending':
          setValue('spendingFrom', null)
          setValue('spendingTo', null)
          break
        case 'Voucher':
          setValue('voucherCode', null)
          setValue('voucherId', null)
          setValue('statusVoucher', null)
          break
        case 'Last Transaction':
          setValue('startLastTransaction', null)
          setValue('endLastTransaction', null)
          break
      }
    },
    [setValue]
  )

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.categoryId}>
        {option.categoryGeneral}
      </li>
    )
  }

  const renderOptionsCategoryOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const removeField = useCallback(
    (index: any, category: string) => {
      const values = [...fields]
      resetPerField(category)
      values.splice(index, 1)
      setFields(values)
    },
    [fields, resetPerField]
  )

  const onChangeBrands = useCallback(
    (values: any) => {
      let dataBrand = []
      let dataBrandName = []
      for (let key3 in values) {
        if (values[key3] === 'Select All' || values[key3]?.brandName === 'Select All') {
          dataBrand = []
          dataBrandName = []
          for (let key3 in options) {
            dataBrand.push(options[key3])
            dataBrandName.push({
              brandId: options[key3].brandId,
              brandName: options[key3].brandName
            })
          }
          break
        } else {
          dataBrand.push(values[key3])
          dataBrandName.push({
            brandId: values[key3].brandId,
            brandName: values[key3].brandName
          })
        }
      }
      if (options?.length === dataBrand.length) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else if (values.some((e: any) => e.brandId === 0)) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else {
        setDataListBrand(dataBrandName)
      }
      setValue('brandIds', dataBrand)
    },
    [setValue, options]
  )

  const onChangePreference = useCallback(
    (values: any) => {
      let dataPreferences = []
      for (let keys in values) {
        if (values[keys]?.preferenceItem === 'Select All') {
          dataPreferences = []
          for (let keys in optionsPreferences) {
            dataPreferences.push(optionsPreferences[keys])
          }
          break
        } else {
          dataPreferences.push(values[keys])
        }
      }
      if (optionsPreferences.length === dataPreferences.length) {
        setDataListPreferences([{ preferenceItem: 'Select All', preferenceId: 0 }])
      } else if (values.some((e: any) => e.preferenceItem === 'Select All')) {
        setDataListPreferences([{ preferenceItem: 'Select All', preferenceId: 0 }])
      } else {
        setDataListPreferences(dataPreferences)
      }
      setValue('preferenceIds', dataPreferences)
    },
    [optionsPreferences, setValue]
  )

  const onChangeCategory = useCallback(
    (values: any) => {
      let dataCategory = []
      for (let k in values) {
        if (values[k]?.categoryGeneral === 'Select All') {
          dataCategory = []
          for (let k in optionsCategory) {
            dataCategory.push(optionsCategory[k])
          }
          break
        } else {
          dataCategory.push(values[k])
        }
      }
      if (optionsCategory?.length === dataCategory.length) {
        setDataListCategory([{ categoryGeneral: 'Select All', categoryId: 0 }])
      } else if (values.some((e: any) => e.categoryId === 0)) {
        setDataListCategory([{ categoryGeneral: 'Select All', categoryId: 0 }])
      } else {
        setDataListCategory(dataCategory)
      }
      setValue('categoryIds', dataCategory)
    },
    [optionsCategory, setValue]
  )

  const onChangeCategoryOutlet = useCallback(
    (values: any) => {
      let dataCategoryOutlet = []
      for (let i in values) {
        if (values[i]?.name === 'Select All') {
          dataCategoryOutlet = []
          for (let i in optionsCategoryOutlet) {
            dataCategoryOutlet.push(optionsCategoryOutlet[i])
          }
          break
        } else {
          dataCategoryOutlet.push(values[i])
        }
      }
      if (optionsCategoryOutlet?.length === dataCategoryOutlet?.length) {
        setDataListCategoryOutlet([{ name: 'Select All', id: '0' }])
      } else if (values.some((e: any) => e.id === '0')) {
        setDataListCategoryOutlet([{ name: 'Select All', id: '0' }])
      } else {
        setDataListCategoryOutlet(dataCategoryOutlet)
      }
      setValue('categoryOutletIds', dataCategoryOutlet)
    },
    [optionsCategoryOutlet, setValue]
  )

  const onChangeVoucher = useCallback(
    (values: any) => {
      if (values) {
        setValue('voucherId', values.voucherId)
        setValue('voucherCode', values.voucherCode)
      }
    },
    [setValue]
  )
  const onChangeStatusVoucher = useCallback(
    (values: any) => {
      setValue('statusVoucher', values.value)
    },
    [setValue]
  )

  useEffect(() => {
    if (openModal) {
      setFields([{ category: '' }])
      reset({
        ageFrom: null,
        ageTo: null,
        brandIds: null,
        categoryIds: null,
        categoryOutletIds: null,
        frequencyFrom: null,
        frequencyTo: null,
        gender: null,
        startDate: null,
        endDate: null,
        preferenceIds: null,
        spendingFrom: null,
        spendingTo: null,
        voucherCode: null,
        voucherId: null,
        statusVoucher: null,
        startLastTransaction: null,
        endLastTransaction: null
      })
      setDataListPreferences([])
      setDataListCategory([])
      setDataListBrand([])
      setDataListCategoryOutlet([])
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (val: IFormInput) => {
      const newData: IFormInput = {
        ageFrom: null,
        ageTo: null,
        brandIds: null,
        categoryIds: null,
        categoryOutletIds: null,
        frequencyFrom: null,
        frequencyTo: null,
        gender: null,
        startDate: null,
        endDate: null,
        preferenceIds: null,
        spendingFrom: null,
        spendingTo: null,
        voucherCode: null,
        voucherId: null,
        statusVoucher: null,
        automaticInsert: null,
        startLastTransaction: null,
        endLastTransaction: null
      }

      for (const x in fields) {
        if (fields[x].category === 'Age') {
          newData.ageFrom = val.ageFrom
          newData.ageTo = val.ageTo
        } else if (fields[x].category === 'Brand') {
          newData.brandIds = val.brandIds
        } else if (fields[x].category === 'Category (General)') {
          newData.categoryIds = val.categoryIds
        } else if (fields[x].category === 'Category (Outlet)') {
          newData.categoryOutletIds = val.categoryOutletIds
        } else if (fields[x].category === 'Frequency') {
          newData.frequencyFrom = val.frequencyFrom
          newData.frequencyTo = val.frequencyTo
        } else if (fields[x].category === 'Gender') {
          newData.gender = val.gender
        } else if (fields[x].category === 'Periode Transaction') {
          newData.startDate = val.startDate
          newData.endDate = val.endDate
        } else if (fields[x].category === 'Preferences') {
          newData.preferenceIds = val.preferenceIds
        } else if (fields[x].category === 'Spending') {
          newData.spendingFrom = val.spendingFrom
          newData.spendingTo = val.spendingTo
        } else if (fields[x].category === 'Voucher') {
          newData.voucherCode = val.voucherCode
          newData.voucherId = val.voucherId
          newData.statusVoucher = val.statusVoucher
        } else if (fields[x].category === 'Last Transaction') {
          newData.startLastTransaction = val.startLastTransaction
          newData.endLastTransaction = val.endLastTransaction
        }
      }

      newData.automaticInsert = val.automaticInsert

      setFormData(newData)
      setFields([{ category: '' }])
    },
    [setFormData, setFields, fields]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          sx={{ '& .MuiPaper-root': { width: '100%', maxWidth: 650 } }}
        >
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Generate Group
            </Typography>
            <Typography variant='body2'>Select any filter category to generate group.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                {fields.map((field: any, index: any) => (
                  <>
                    <Grid container spacing={3} key={index}>
                      <Grid item xs={12} sm={4}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          sx={{ mb: 5 }}
                          options={
                            fields[0]?.category === ''
                              ? categoryOptions
                              : categoryOptions.filter((ad: any) =>
                                  fields.every((fd: any) => fd.category !== ad.label)
                                ) || []
                          }
                          value={field?.category}
                          onChange={(event, value) => handleChange(index, value?.label ?? '')}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Choose Category'
                              size='small'
                              fullWidth
                              color='error'
                              label='Category'
                              error={get(errors, 'name.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                      {field?.category === 'Periode Transaction' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              {...register('startDate', {
                                required: field?.category === 'Periode Transaction'
                              })}
                              id='date'
                              size='small'
                              label='Start Date'
                              type='date'
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              InputProps={{ inputProps: { min: moment().toDate() } }}
                              color='error'
                              error={get(errors, 'startDate.message', '') === '' ? false : true}
                            />
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              {...register('endDate', {
                                required: field?.category === 'Periode Transaction'
                              })}
                              id='date'
                              size='small'
                              label='End Date'
                              type='date'
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              InputProps={{ inputProps: { min: moment().toDate() } }}
                              color='error'
                              error={get(errors, 'endDate.message', '') === '' ? false : true}
                            />
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Age' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              size='small'
                              label='From'
                              fullWidth
                              onKeyPress={event => {
                                if (!/[0-9]/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              placeholder='Years'
                              {...register('ageFrom', {
                                required: field?.category === 'Age'
                              })}
                              color='error'
                              error={get(errors, 'ageFrom.message', '') === '' ? false : true}
                            />
                            {errors.ageFrom && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.ageFrom.message}</FormHelperText>
                            )}
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              size='small'
                              label='To'
                              fullWidth
                              onKeyPress={event => {
                                if (!/[0-9]/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              placeholder='Years'
                              {...register('ageTo', {
                                required: field?.category === 'Age'
                              })}
                              color='error'
                              error={get(errors, 'ageTo.message', '') === '' ? false : true}
                            />
                            {errors.ageTo && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.ageTo.message}</FormHelperText>
                            )}
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Gender' && (
                        <>
                          <Grid item xs={12} sm={6}>
                            <FormControl fullWidth sx={{ mt: 2 }}>
                              <RadioGroup
                                aria-labelledby='demo-controlled-radio-buttons-group'
                                name='controlled-radio-buttons-group'
                                row
                              >
                                <FormControlLabel
                                  value={'M'}
                                  control={
                                    <Radio
                                      {...register('gender', {
                                        required: field?.category === 'Gender'
                                      })}
                                    />
                                  }
                                  label='Male'
                                />
                                <FormControlLabel
                                  value={'F'}
                                  control={
                                    <Radio
                                      {...register('gender', {
                                        required: field?.category === 'Gender'
                                      })}
                                    />
                                  }
                                  label='Female'
                                />
                                <FormControlLabel
                                  value={'-'}
                                  control={
                                    <Radio
                                      {...register('gender', {
                                        required: field?.category === 'Gender'
                                      })}
                                    />
                                  }
                                  label='All'
                                />
                              </RadioGroup>
                            </FormControl>
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Brand' && (
                        <>
                          <Grid item xs={12} sm={6}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={dataOptionsBrands || []}
                              multiple
                              value={dataOptionsBrands?.filter((_e: { brandId: number }) =>
                                dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                              )}
                              getOptionLabel={(options: any) => options.brandName || options}
                              sx={{ width: '100%' }}
                              onChange={(e, values) => onChangeBrands(values)}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  required={field?.category === 'Brand' && watch('brandIds') === null}
                                  className='form-control'
                                  placeholder='Choose Brand'
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Brand'
                                  error={get(errors, 'brandIds.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Preferences' && (
                        <>
                          <Grid item xs={12} sm={6}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={dataOptionsPreferences || []}
                              getOptionLabel={(options: any) => options.preferenceItem || options}
                              sx={{ width: '100%' }}
                              multiple
                              value={dataOptionsPreferences?.filter((_e: { preferenceId: number }) =>
                                dataListPreferences?.find(
                                  (_f: { preferenceId: number }) => _f?.preferenceId === _e?.preferenceId
                                )
                              )}
                              onChange={(e, values) => onChangePreference(values)}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  className='form-control'
                                  required={field?.category === 'Preferences' && watch('preferenceIds') === null}
                                  placeholder='Choose Preference'
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Preference'
                                  error={get(errors, 'preferenceIds.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Category (General)' && (
                        <>
                          <Grid item xs={12} sm={6}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={dataOptions || []}
                              getOptionLabel={(options: any) => options.categoryGeneral || options}
                              sx={{ width: '100%' }}
                              multiple
                              value={dataOptions?.filter((_e: { categoryId: number }) =>
                                dataListCategory?.find(
                                  (_f: { categoryId: number }) => _f?.categoryId === _e?.categoryId
                                )
                              )}
                              renderOption={renderOptions}
                              onChange={(e, values) => onChangeCategory(values)}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  required={field?.category === 'Category (General)' && watch('categoryIds') === null}
                                  className='form-control'
                                  placeholder='Choose Category (General)'
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Category (General)'
                                  error={get(errors, 'categoryIds.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Category (Outlet)' && (
                        <>
                          <Grid item xs={12} sm={6}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={dataOptionsCategoryOutlet || []}
                              getOptionLabel={(options: any) => options.name || options}
                              multiple
                              value={dataOptionsCategoryOutlet?.filter((_e: { id: string }) =>
                                dataListCategoryOutlet?.find((_f: { id: string }) => _f?.id === _e?.id)
                              )}
                              onChange={(e, values) => onChangeCategoryOutlet(values)}
                              renderOption={renderOptionsCategoryOutlet}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  className='form-control'
                                  placeholder='Choose Category (Outlet)'
                                  required={
                                    field?.category === 'Category (Outlet)' && watch('categoryOutletIds') === null
                                  }
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Category (Outlet)'
                                  error={get(errors, 'categoryOutletIds.message', '') === '' ? false : true}
                                />
                              )}
                            />
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Spending' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <NumericFormat
                              size='small'
                              customInput={TextField}
                              label='From'
                              fullWidth
                              className='form-control'
                              thousandSeparator='.'
                              decimalSeparator=','
                              onValueChange={(val: any) => setValue('spendingFrom', val.floatValue)}
                              InputProps={{
                                startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                              }}
                              {...register('spendingFrom', {
                                required: field?.category === 'Spending'
                              })}
                              color='error'
                              error={get(errors, 'spendingFrom.message', '') === '' ? false : true}
                            />
                            {errors.spendingFrom && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.spendingFrom.message}
                              </FormHelperText>
                            )}
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <NumericFormat
                              size='small'
                              customInput={TextField}
                              label='To'
                              fullWidth
                              className='form-control'
                              InputProps={{
                                startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                              }}
                              {...register('spendingTo', {
                                required: field?.category === 'Spending'
                              })}
                              thousandSeparator='.'
                              decimalSeparator=','
                              onValueChange={(val: any) => setValue('spendingTo', val.floatValue)}
                              color='error'
                              error={get(errors, 'spendingTo.message', '') === '' ? false : true}
                            />
                            {errors.spendingTo && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.spendingTo.message}</FormHelperText>
                            )}
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Frequency' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              size='small'
                              label='From'
                              fullWidth
                              className='form-control'
                              onKeyPress={event => {
                                if (!/[0-9]/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              InputProps={{
                                endAdornment: <InputAdornment position='end'>X</InputAdornment>
                              }}
                              {...register('frequencyFrom', {
                                required: field?.category === 'Frequency'
                              })}
                              color='error'
                              error={get(errors, 'frequencyFrom.message', '') === '' ? false : true}
                            />
                            {errors.frequencyFrom && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.frequencyFrom.message}
                              </FormHelperText>
                            )}
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              size='small'
                              label='To'
                              fullWidth
                              className='form-control'
                              onKeyPress={event => {
                                if (!/[0-9]/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              InputProps={{
                                endAdornment: <InputAdornment position='end'>X</InputAdornment>
                              }}
                              {...register('frequencyTo', {
                                required: field?.category === 'Frequency'
                              })}
                              color='error'
                              error={get(errors, 'frequencyTo.message', '') === '' ? false : true}
                            />
                            {errors.frequencyTo && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.frequencyTo.message}</FormHelperText>
                            )}
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Voucher' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <Autocomplete
                              disablePortal
                              options={optionsVoucher.map(v => ({
                                ...v,
                                label: `${v.voucherCode} - ${v.voucherName}`
                              }))}
                              renderOption={(props, option) => {
                                return (
                                  <li {...props} key={option.voucherId}>
                                    {option.label}
                                  </li>
                                )
                              }}
                              sx={{ width: '100%' }}
                              onChange={(e, values) => onChangeVoucher(values)}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  required={field?.category === 'Voucher' && watch('voucherId') === null}
                                  className='form-control'
                                  placeholder='Voucher ID'
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Voucher ID'
                                  error={get(errors, 'voucherId.message', '') === '' ? false : true}
                                />
                              )}
                            />
                            {errors.voucherId && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.voucherId.message}</FormHelperText>
                            )}
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <Autocomplete
                              disablePortal
                              options={[
                                { value: 'USED', label: 'Used' },
                                { value: 'NOT_USED', label: 'Not Used' }
                              ]}
                              getOptionLabel={(opt: any) => opt.label}
                              sx={{ width: '100%' }}
                              onChange={(e, values) => onChangeStatusVoucher(values)} // TODO
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  required={field?.category === 'Voucher' && watch('statusVoucher') === null}
                                  className='form-control'
                                  placeholder='Status'
                                  size='small'
                                  fullWidth
                                  color='error'
                                  label='Status'
                                  error={get(errors, 'statusVoucher.message', '') === '' ? false : true}
                                />
                              )}
                            />
                            {errors.statusVoucher && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.statusVoucher.message}
                              </FormHelperText>
                            )}
                          </Grid>
                        </>
                      )}
                      {field?.category === 'Last Transaction' && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              {...register('startLastTransaction', {
                                required: field?.category === 'Last Transaction'
                              })}
                              id='date'
                              size='small'
                              label='Start Date'
                              type='date'
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              InputProps={{ inputProps: { min: moment().toDate() } }}
                              color='error'
                              error={get(errors, 'startLastTransaction.message', '') === '' ? false : true}
                            />
                          </Grid>
                          <Grid item xs={12} sm={3}>
                            <TextField
                              {...register('endLastTransaction', {
                                required: field?.category === 'Last Transaction'
                              })}
                              id='date'
                              size='small'
                              label='End Date'
                              type='date'
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              InputProps={{ inputProps: { min: moment().toDate() } }}
                              color='error'
                              error={get(errors, 'endLastTransaction.message', '') === '' ? false : true}
                            />
                          </Grid>
                        </>
                      )}
                      <Grid item xs={12} sm={2}>
                        <Box className='demo-space-x'>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {fields?.length > 1 && (
                              <ImgStyled
                                sx={{ mr: 1 }}
                                src={'/images/icon/icon-remove-group.png'}
                                alt='Icon Remove'
                                onClick={() => {
                                  removeField(index, field?.category)
                                }}
                              />
                            )}
                            {fields?.length - 1 === index && categoryOptions.length !== fields?.length && (
                              <ImgStyled src={'/images/icon/icon-add-group.png'} alt='Icon Add' onClick={addField} />
                            )}
                          </Box>
                        </Box>
                      </Grid>
                    </Grid>
                  </>
                ))}
                <Grid item xs={12}>
                  <FormControlLabel
                    sx={{ pl: 3 }}
                    control={
                      <Checkbox
                        onChange={() => {
                          setAutomaticInsert(!automaticInsert)
                          setValue('automaticInsert', !automaticInsert)
                        }}
                        checked={automaticInsert}
                      />
                    }
                    label='Automatic Insert Customer'
                  />
                </Grid>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 10 }}>
                  <Button color='primary' disabled={fields[0]?.category === ''} type='submit' variant='contained'>
                    Submit
                  </Button>
                  <Button variant='outlined' color='secondary' onClick={toggle}>
                    Cancel
                  </Button>
                </Box>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [
    errors,
    handleSubmit,
    onSubmit,
    openModal,
    register,
    toggle,
    addField,
    fields,
    removeField,
    handleChange,
    dataOptionsBrands,
    dataListBrand,
    onChangeBrands,
    setAutomaticInsert,
    onChangeCategory,
    automaticInsert,
    onChangeCategoryOutlet,
    onChangePreference,
    watch,
    dataOptions,
    dataOptionsCategoryOutlet,
    setValue,
    dataOptionsPreferences,
    dataListPreferences,
    dataListCategory,
    dataListCategoryOutlet,
    optionsVoucher,
    onChangeStatusVoucher,
    onChangeVoucher
  ])

  return renderMain
}

export default ModalInfo
