import React, { useMemo, useCallback, useState, useEffect } from 'react'
import {
  Button,
  Grid,
  TextField,
  Card,
  InputAdornment,
  CardHeader,
  Box,
  CardContent,
  Tooltip,
  IconButton,
  Typography,
  Breadcrumbs
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import {
  useAddSpecialPrice,
  useGetListMenuTemplate,
  useGetListCustomerGroup,
  useGetListOutletbyMenuTemplate,
  useGetListMenubyMenuTemplate,
  useGetListMenuCategorybyMenuTemplate
} from '../hooks'
import { NumericFormat } from 'react-number-format'
import * as Utils from '@backoffice/utils'
import Autocomplete from '@mui/material/Autocomplete'
import { isEmpty } from 'lodash'
import MaterialReactTable from 'material-react-table' // MRT_Row
import {
  IResponseListCustomerGroup,
  IResponseListMenubyMenuTemplate,
  IResponseListMenuTemplate,
  IResponseListOutletbyMenuTemplate
} from 'src/types'
import columnsSpecialPriceDetail from './columnSpecialPriceDetail'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { DeleteOutlined, NavigateNext } from '@mui/icons-material'
import { GetDays, ModalAddMenuCategory, ModalKeepEditing } from 'src/components'
import ModalConflictTime from 'src/components/ModalConflictTime'
import Link from 'next/link'

interface IRangeTime {
  startTime: string
  endTime: string
}
interface IFormInput {
  menuTemplate: IResponseListMenuTemplate
  outlet: IResponseListOutletbyMenuTemplate[]
  customerGroup: IResponseListCustomerGroup[]
  startDate: string
  endDate: string
  specialPriceDays: defaultOptions[]
  specialPriceTime: defaultOptions
  specialPriceType: defaultOptions
  percentage: number
  specificTime: IRangeTime[] | []
}

interface defaultOptions {
  id: string
  name: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/' color='error'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/special-price-v2' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Special Price
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add Special Price
  </Typography>
]

export function AddSpecialPrice() {
  const specialPriceTimeOption = useMemo((): defaultOptions[] => {
    return [
      {
        id: 'ALL_DAYS',
        name: 'All Days'
      },
      {
        id: 'SPECIFIC_TIME',
        name: 'Specific Time'
      }
    ]
  }, [])

  const priceTypeOption = useMemo((): defaultOptions[] => {
    return [
      {
        id: 'FIX_PRICE',
        name: 'Fixed Price'
      },
      {
        id: 'PERCENTAGE_PRICE',
        name: 'Percentage'
      }
    ]
  }, [])

  const DateNow = new Date().toISOString().slice(0, 10)
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [selectedMenuTemplate, setSelectedMenuTemplate] = useState<string>('')

  const [dataTable, setDataTable] = useState<Array<IResponseListMenubyMenuTemplate>>([
    {
      id: '',
      productName: '',
      productShortName: '',
      menuCode: '',
      category: '',
      categoryId: '',
      categoryDetail: '',
      categoryDetailId: '',
      price: 0,
      specialPrice: 0,
      maxUsage: 0,
      menuTemplateDetailId: ''
    }
  ])

  const mutation = useAddSpecialPrice()
  const { data: listMenuTemplate, remove: removeListMenuTemplate } = useGetListMenuTemplate()
  const {
    data: listOutletbyMenuTemplate,
    refetch: refetchListOutlet,
    remove: removeListOutlet
  } = useGetListOutletbyMenuTemplate({ menuTemplateId: selectedMenuTemplate })
  const { data: listCustomerGroup, remove: removeListCustomerGroup } = useGetListCustomerGroup()
  const {
    data: listMenubyMenuTemplate,
    refetch: refetchListMenu,
    remove: removeListMenu
  } = useGetListMenubyMenuTemplate({ menuTemplateId: selectedMenuTemplate })
  const {
    data: listMenuCategory,
    refetch: refetchMenuCategory,
    remove: removeMenuCategory
  } = useGetListMenuCategorybyMenuTemplate({ menuTemplateId: selectedMenuTemplate })

  const [openModalAddMenuCategory, setOpenModalAddMenuCategory] = useState<boolean>(false)
  const [openModalKeepEditing, setOpenModalKeepEditing] = useState<boolean>(false)
  const [isSubmit, setIsSubmit] = useState<boolean>(false)
  const [isPercentage, setIsPercentage] = useState<boolean>(false)
  const [openModalConflictTime, setOpenModalConflictTime] = useState<boolean>(false)

  const { handleSubmit, setValue, watch, reset, getValues } = useForm<IFormInput>({
    defaultValues: {
      specificTime: [
        {
          startTime: '',
          endTime: ''
        }
      ]
    }
  })

  const watchState = watch()

  const daysOption = useMemo(() => {
    return GetDays(watchState.startDate, watchState.endDate)
  }, [watchState.endDate, watchState.startDate])

  useEffect(() => {
    return () => {
      removeListCustomerGroup()
      removeListMenu()
      removeListMenuTemplate()
      removeListOutlet()
      removeMenuCategory()
    }
  }, [removeListCustomerGroup, removeListMenu, removeListMenuTemplate, removeListOutlet, removeMenuCategory])

  useEffect(() => {
    setValue(
      'specialPriceDays',
      getValues().specialPriceDays?.filter(item => daysOption?.some(val => val?.id === item?.id))
    )
  }, [daysOption, getValues, setValue])

  const toggleIsConflictingTime = useCallback(() => {
    setOpenModalConflictTime(!openModalConflictTime)
  }, [openModalConflictTime])

  const toggleModalAddMenuCategory = useCallback(() => {
    setOpenModalAddMenuCategory(!openModalAddMenuCategory)
  }, [openModalAddMenuCategory])

  const toggleModalKeepEditing = useCallback(() => {
    setOpenModalKeepEditing(!openModalKeepEditing)
  }, [openModalKeepEditing])

  const leavePage = useCallback(() => {
    reset()
    router.push(`/special-price-v2`)
  }, [reset, router])

  const handleSelectMenuTemplate = useCallback(
    (values: IResponseListMenuTemplate) => {
      if (!isEmpty(values)) {
        setSelectedMenuTemplate(values.menuTemplateId)
      }
      setValue('menuTemplate', values)
      setValue('outlet', [])
    },
    [setValue]
  )

  const checkConflicTime = useCallback((list: IRangeTime[]) => {
    const check = list.some((val, idx) => {
      const res = list[idx + 1]?.startTime
        ? new Date('2023-01-01T' + val.endTime + ':00') > new Date('2023-01-01T' + list[idx + 1].startTime + ':00')
        : false
      return res
    })
    return check
  }, [])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      if (isSubmit) {
        const outletIds = data.outlet.map(item => item.outletId)
        const groups = data.customerGroup.map(item => item.id)
        const specialPriceDays = data.specialPriceDays.map(item => item.id)
        const specialPriceDetails = dataTable.map(item => ({
          menuTemplateDetailId: item.menuTemplateDetailId,
          specialPrice:
            data.specialPriceType.id === 'PERCENTAGE_PRICE'
              ? item.price * (1 - data.percentage / 100)
              : item.specialPrice,
          maxUsagePerOrder: item.maxUsage
        }))
        data.specificTime.sort((a, b) => {
          return a.startTime.localeCompare(b.startTime)
        })
        setValue('specificTime', data.specificTime)
        const isConflict = checkConflicTime(data.specificTime)
        if (!isConflict) {
          try {
            mutation.mutate(
              {
                menuTemplateId: data.menuTemplate.menuTemplateId,
                outletIds: outletIds,
                groups: groups,
                specialPriceDays: specialPriceDays,
                specialPriceType: data.specialPriceType.id,
                startDate: data.startDate,
                endDate: data.endDate,
                isAllDays: data.specialPriceTime.id === 'ALL_DAYS' ? true : false,
                specialPriceTimes: data.specificTime,
                specialPriceDetails: specialPriceDetails,
                isActive: true,
                specialPriceValue: data.specialPriceType.id === 'PERCENTAGE_PRICE' ? data.percentage : null
              },
              {
                onSuccess(data) {
                  if (data?.status === 200) {
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Add Special Price'
                      })
                    )
                    reset()
                    router.push(`/special-price-v2`)
                  }
                },
                onError(err) {
                  console.log('err>>response>>submit', err)
                }
              }
            )
            setIsSubmit(false)
          } catch (error) {
            console.log('err>>response>>submit', error)
          }
        } else {
          toggleIsConflictingTime()
        }
      }
    },
    [checkConflicTime, dataTable, dispatch, isSubmit, mutation, reset, router, setValue, toggleIsConflictingTime]
  )

  useEffect(() => {
    if (selectedMenuTemplate) {
      removeListMenu()
      removeListOutlet()
      removeMenuCategory()
      refetchListMenu()
      refetchListOutlet()
      refetchMenuCategory()
      setSelectedMenuTemplate('')
      const temp = {
        id: '',
        productName: '',
        productShortName: '',
        menuCode: '',
        category: '',
        categoryId: '',
        categoryDetail: '',
        categoryDetailId: '',
        price: 0,
        specialPrice: 0,
        maxUsage: 0,
        menuTemplateDetailId: ''
      }
      setDataTable([temp])
    }
  }, [
    refetchListMenu,
    refetchListOutlet,
    refetchMenuCategory,
    removeListMenu,
    removeListOutlet,
    removeMenuCategory,
    selectedMenuTemplate
  ])

  useEffect(() => {
    setIsSubmit(false)
  }, [watchState])

  useEffect(() => {
    if (watchState.specialPriceType) {
      watchState.specialPriceType.id === 'PERCENTAGE_PRICE' ? setIsPercentage(true) : setIsPercentage(false)
    }
  }, [watchState.specialPriceType])

  const renderDefaultOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<defaultOptions>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const renderOptionsMenuTemplate = (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: Partial<IResponseListMenuTemplate>
  ) => {
    return (
      <li {...props} key={option.menuTemplateId}>
        {option.menuTemplateName}
      </li>
    )
  }

  const renderOptionsOutlet = (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: Partial<IResponseListOutletbyMenuTemplate>
  ) => {
    return (
      <li {...props} key={option.outletId}>
        {option.outletName}
      </li>
    )
  }

  const renderOptionsCustomerGroup = (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: Partial<IResponseListCustomerGroup>
  ) => {
    return (
      <li {...props} key={option.id}>
        {option.groupName}
      </li>
    )
  }

  const handleAddRow = useCallback(() => {
    if (!isEmpty(listMenubyMenuTemplate?.data?.data) && dataTable.length < listMenubyMenuTemplate?.data?.data?.length) {
      const temp = {
        id: '',
        productName: '',
        productShortName: '',
        menuCode: '',
        category: '',
        categoryId: '',
        categoryDetail: '',
        categoryDetailId: '',
        price: 0,
        specialPrice: 0,
        maxUsage: 0,
        menuTemplateDetailId: ''
      }
      setDataTable(prev => [...prev, temp])
    }
  }, [listMenubyMenuTemplate?.data?.data, dataTable.length])

  const onRemoveMenuCategory = useCallback(
    (_idx: number) => {
      if (dataTable.length > 1) {
        const temp = dataTable.filter((_, index) => index !== _idx)
        setDataTable(temp)
      } else {
        const temp = {
          id: '',
          productName: '',
          productShortName: '',
          menuCode: '',
          category: '',
          categoryId: '',
          categoryDetail: '',
          categoryDetailId: '',
          price: 0,
          specialPrice: 0,
          maxUsage: 0,
          menuTemplateDetailId: ''
        }
        setDataTable([temp])
      }
    },
    [dataTable]
  )

  const handleAddTime = useCallback(() => {
    const temp: IRangeTime = {
      startTime: '',
      endTime: ''
    }
    setValue('specificTime', [...getValues().specificTime, temp])
  }, [getValues, setValue])

  const handleRemoveTime = useCallback(
    (index: number) => {
      const temp = watchState.specificTime?.filter((_, idx) => idx !== index)
      setValue('specificTime', temp)
    },
    [setValue, watchState.specificTime]
  )

  const filterListMenu = useCallback(() => {
    if (!isEmpty(listMenubyMenuTemplate?.data?.data)) {
      return listMenubyMenuTemplate?.data?.data?.filter(
        (val: IResponseListMenubyMenuTemplate) => !dataTable.some(item => item.id === val.id)
      )
    }
  }, [dataTable, listMenubyMenuTemplate?.data?.data])

  const getMenubyCategory = useCallback(
    (listCategory: string[]) => {
      const temp = filterListMenu().filter((item: IResponseListMenubyMenuTemplate) =>
        listCategory.some(id => id === item.categoryId)
      )
      const map = temp.map((item: IResponseListMenubyMenuTemplate) => ({
        ...item,
        specialPrice: item.price,
        maxUsage: 0
      }))
      setDataTable(prev => [...prev.filter(item => item.id), ...map])
    },
    [filterListMenu]
  )

  const listMenu = useCallback(
    (_idx: number) => {
      return (
        <Autocomplete
          id='combo-box-demo'
          size='small'
          fullWidth
          options={filterListMenu() || []}
          getOptionLabel={options => options.productName ?? ''}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          value={dataTable[_idx] || null}
          onChange={(_, values) => {
            const temp = dataTable.map(item => item)
            values &&
              (temp[_idx] = {
                ...values,
                specialPrice: values.price,
                maxUsage: 0
              })
            setDataTable(temp)
          }}
          renderInput={params => (
            <TextField
              {...params}
              className='form-control'
              placeholder='Choose Menu'
              color='primary'
              size='small'
              required
            />
          )}
        />
      )
    },
    [dataTable, filterListMenu]
  )

  const inputSpecialPrice = useCallback(
    (_idx: number) => {
      return (
        <NumericFormat
          className='form-control'
          placeholder='Enter Special Price'
          color='primary'
          size='small'
          fullWidth
          required
          disabled={isPercentage}
          allowNegative={false}
          decimalScale={0}
          isAllowed={values => {
            return values.floatValue ? values.floatValue <= dataTable[_idx]?.price : true
          }}
          customInput={TextField}
          thousandSeparator='.'
          decimalSeparator=','
          InputProps={{
            startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
          }}
          value={
            isPercentage ? dataTable[_idx].price * (1 - watchState.percentage / 100) : dataTable[_idx].specialPrice || 0
          }
          onValueChange={(val: any) => {
            const temp = dataTable.map(item => item)
            temp[_idx].specialPrice = val.floatValue
            setDataTable(temp)
          }}
        />
      )
    },
    [dataTable, isPercentage, watchState.percentage]
  )

  const inputMaxUsage = useCallback(
    (_idx: number) => {
      return (
        <NumericFormat
          className='form-control'
          placeholder='Enter Max Usage'
          color='primary'
          size='small'
          fullWidth
          required
          allowNegative={false}
          decimalScale={0}
          customInput={TextField}
          thousandSeparator='.'
          decimalSeparator=','
          value={dataTable[_idx].maxUsage ?? 0}
          onValueChange={(val: any) => {
            const temp = dataTable.map(item => item)
            temp[_idx].maxUsage = val.floatValue
            setDataTable(temp)
          }}
        />
      )
    },
    [dataTable]
  )

  const renderDetailSpecialPrice = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 4 }}>
          <CardHeader
            title='Special Price Detail'
            action={
              <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
                <Button color='primary' onClick={toggleModalAddMenuCategory} variant='contained'>
                  Add by Menu Category
                </Button>
                <Button color='primary' onClick={handleAddRow} variant='contained'>
                  + Add Row
                </Button>
              </Box>
            }
          />
          <ModalAddMenuCategory
            openModal={openModalAddMenuCategory}
            toggle={toggleModalAddMenuCategory}
            options={listMenuCategory?.data?.data}
            addVariantCategory={getMenubyCategory}
          />
          <MaterialReactTable
            columns={columnsSpecialPriceDetail(onRemoveMenuCategory, listMenu, inputSpecialPrice, inputMaxUsage)}
            data={dataTable}
            enablePagination={false}
            enableTopToolbar={false}
            enableBottomToolbar={false}
            enableFilters={false}
            enableDensityToggle={false}
            enableHiding={false}
            enableFullScreenToggle={false}
            enableSorting={false}
            enableColumnActions={false}
            displayColumnDefOptions={{
              'mrt-row-actions': { header: 'Edit' },
              'mrt-row-drag': { header: 'Sort' },
              'mrt-row-numbers': { header: 'Number' }
            }}
            muiTableBodyRowProps={() => ({ sx: { backgroundColor: '#FFFFFF' } })}
          />
        </Card>
      </>
    )
  }, [
    toggleModalAddMenuCategory,
    handleAddRow,
    openModalAddMenuCategory,
    listMenuCategory?.data?.data,
    getMenubyCategory,
    onRemoveMenuCategory,
    listMenu,
    inputSpecialPrice,
    inputMaxUsage,
    dataTable
  ])

  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title='Add Special Price' titleTypographyProps={{ variant: 'h6' }} />
            <ModalConflictTime openModal={openModalConflictTime} toggle={toggleIsConflictingTime} />
            <ModalKeepEditing openModal={openModalKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={(listMenuTemplate?.data?.data as IResponseListMenuTemplate[]) || []}
                    renderOption={renderOptionsMenuTemplate}
                    getOptionLabel={(options: IResponseListMenuTemplate) => options.menuTemplateName}
                    isOptionEqualToValue={(option, value) => option.menuTemplateId === value.menuTemplateId}
                    value={watchState?.menuTemplate || null}
                    onChange={(_, values) => values && handleSelectMenuTemplate(values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Menu Template'
                        placeholder='Choose Menu Template'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={(listOutletbyMenuTemplate?.data?.data as IResponseListOutletbyMenuTemplate[]) || []}
                    renderOption={renderOptionsOutlet}
                    getOptionLabel={(options: IResponseListOutletbyMenuTemplate) => options.outletName}
                    isOptionEqualToValue={(option, value) => option.outletId === value.outletId}
                    value={watchState?.outlet || []}
                    onChange={(_, values) => setValue('outlet', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Outlet'
                        placeholder='Choose Outlet'
                        color='primary'
                        required={isEmpty(watchState?.outlet)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={(listCustomerGroup?.data?.data as IResponseListCustomerGroup[]) || []}
                    renderOption={renderOptionsCustomerGroup}
                    getOptionLabel={(options: IResponseListCustomerGroup) => options.groupName}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.customerGroup || []}
                    onChange={(_, values) => setValue('customerGroup', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Customer Group'
                        placeholder='Choose Customer Group'
                        color='primary'
                        required={isEmpty(watchState?.customerGroup)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Start Date'
                    color='primary'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    required
                    value={watchState?.startDate || ''}
                    onChange={e => setValue('startDate', e.target.value)}
                    error={watchState.startDate < DateNow}
                    helperText={
                      watchState?.startDate < DateNow && `Start Date should be equal or greater than Today (${DateNow})`
                    }
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='End Date'
                    color='primary'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    required
                    value={watchState?.endDate || ''}
                    onChange={e => setValue('endDate', e.target.value)}
                    error={watchState?.startDate > watchState?.endDate}
                    helperText={
                      watchState?.startDate > watchState?.endDate &&
                      `End Date should be equal or greater than Start Date (${watchState?.startDate})`
                    }
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    multiple
                    options={daysOption}
                    renderOption={renderDefaultOptions}
                    getOptionLabel={(options: defaultOptions) => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.specialPriceDays || []}
                    onChange={(_, values) => setValue('specialPriceDays', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Special Price Days'
                        placeholder='Choose Special Price Days'
                        color='primary'
                        required={isEmpty(watchState?.specialPriceDays)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={specialPriceTimeOption}
                    renderOption={renderDefaultOptions}
                    getOptionLabel={options => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.specialPriceTime || null}
                    onChange={(_, values) => values && setValue('specialPriceTime', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Special Price Time'
                        placeholder='Choose Special Price Time'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                {watchState?.specialPriceTime?.id === 'SPECIFIC_TIME' && (
                  <>
                    <Grid item xs={12}>
                      <Button color='primary' variant='contained' onClick={() => handleAddTime()}>
                        + Add Another
                      </Button>
                    </Grid>
                    {watchState?.specificTime?.map((item, index) => {
                      return (
                        <>
                          <Grid item xs={6}>
                            <TextField
                              className='form-control'
                              label='Start Time'
                              color='primary'
                              type='time'
                              InputLabelProps={{ shrink: true }}
                              fullWidth
                              required
                              value={watchState?.specificTime[index]?.startTime || ''}
                              onChange={e => setValue(`specificTime.${index}.startTime`, e.target.value)}
                              error={
                                watchState?.specificTime[index]?.startTime && watchState?.specificTime[index]?.endTime
                                  ? watchState?.specificTime[index]?.startTime >
                                    watchState?.specificTime[index]?.endTime
                                  : false
                              }
                              helperText={
                                watchState?.specificTime[index]?.startTime &&
                                watchState?.specificTime[index]?.endTime &&
                                watchState?.specificTime[index]?.startTime > watchState?.specificTime[index]?.endTime &&
                                `Start Time should be equal or less than End Time (${watchState?.specificTime[index]?.endTime})`
                              }
                            />
                          </Grid>
                          <Grid item xs={5}>
                            <TextField
                              className='form-control'
                              label='End Time'
                              color='primary'
                              type='time'
                              InputLabelProps={{ shrink: true }}
                              fullWidth
                              required
                              value={watchState?.specificTime[index]?.endTime || ''}
                              onChange={e => setValue(`specificTime.${index}.endTime`, e.target.value)}
                              error={
                                watchState?.specificTime[index]?.startTime && watchState?.specificTime[index]?.endTime
                                  ? watchState?.specificTime[index]?.startTime >
                                    watchState?.specificTime[index]?.endTime
                                  : false
                              }
                              helperText={
                                watchState?.specificTime[index]?.startTime &&
                                watchState?.specificTime[index]?.endTime &&
                                watchState?.specificTime[index]?.startTime > watchState?.specificTime[index]?.endTime &&
                                `End Time should be equal or greater than Start Time (${watchState?.specificTime[index]?.startTime})`
                              }
                            />
                          </Grid>
                          <Grid item xs={1}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Tooltip title='Remove'>
                                <IconButton size='large' onClick={() => handleRemoveTime(index)}>
                                  <DeleteOutlined />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </Grid>
                        </>
                      )
                    })}
                  </>
                )}
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    options={priceTypeOption}
                    renderOption={renderDefaultOptions}
                    getOptionLabel={options => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.specialPriceType || null}
                    onChange={(_, values) => values && setValue('specialPriceType', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Special Price Type'
                        placeholder='Choose Special Price Type'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                {watchState?.specialPriceType?.id === 'PERCENTAGE_PRICE' && (
                  <Grid item xs={6}>
                    <NumericFormat
                      className='form-control'
                      label='Percentage'
                      placeholder='Enter Percentage'
                      color='primary'
                      fullWidth
                      required
                      allowNegative={false}
                      isAllowed={values => {
                        return values.floatValue ? values.floatValue <= 100 : true
                      }}
                      customInput={TextField}
                      InputProps={{
                        endAdornment: <InputAdornment position='end'>%</InputAdornment>
                      }}
                      value={watchState?.percentage || ''}
                      onValueChange={(val: any) => setValue('percentage', val.floatValue)}
                    />
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
          {renderDetailSpecialPrice}
          <Card sx={{ mt: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Button
                  size='large'
                  type='submit'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  onClick={() => setIsSubmit(true)}
                >
                  Submit
                </Button>
                <Button
                  size='large'
                  color='secondary'
                  variant='outlined'
                  onClick={toggleModalKeepEditing}
                  disabled={mutation?.isLoading}
                >
                  Cancel
                </Button>
              </Box>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    openModalConflictTime,
    toggleIsConflictingTime,
    openModalKeepEditing,
    toggleModalKeepEditing,
    leavePage,
    listMenuTemplate?.data?.data,
    watchState?.menuTemplate,
    watchState?.outlet,
    watchState?.customerGroup,
    watchState.startDate,
    watchState?.endDate,
    watchState?.specialPriceDays,
    watchState?.specialPriceTime,
    watchState?.specificTime,
    watchState?.specialPriceType,
    watchState?.percentage,
    listOutletbyMenuTemplate?.data?.data,
    listCustomerGroup?.data?.data,
    DateNow,
    daysOption,
    specialPriceTimeOption,
    priceTypeOption,
    renderDetailSpecialPrice,
    mutation?.isLoading,
    handleSelectMenuTemplate,
    setValue,
    handleAddTime,
    handleRemoveTime
  ])

  return RenderForm1
}

export default AddSpecialPrice
