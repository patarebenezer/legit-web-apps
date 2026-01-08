import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { isEmpty } from 'lodash'
import {
  IDetailMenuTemplate,
  IListBrands,
  IListMenuCategory,
  IListMenuTemplate,
  IListOulet,
  IListSalesMode,
  optionTax
} from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Typography,
  Box,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Switch,
  Breadcrumbs
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import ModalInformation from 'src/components/ModalInformation'
import {
  useGetListBrand,
  useGetListSalesMode,
  useGetListOutletBrand,
  useGetListMenuTemplate,
  useGetListMenuCategory,
  useOnloadGetListMenuCategory,
  useGetDetailMenuTemplate,
  useUpdateMenuTemplate,
  useGetListTax
} from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import Link from 'next/link'
import { NavigateNext } from '@mui/icons-material'

type IFormMenuTemplate = {
  menuTemplateName: string
  brand: IListBrands | null
  salesMode: IListSalesMode | null
  outlet: IListOulet[] | []
  inclusivePrice: boolean
  copyTemplate: boolean
  menuCategory: IListMenuCategory[] | []
  copiedMenuTemplate: IListMenuTemplate | null
  isActive: boolean
  effectiveDate: string
  taxValue: optionTax | null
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
  <Link passHref href='/menu-template' color='error'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Menu Template
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    View Menu Template
  </Typography>
]

const AddMenuCategoryPage = (props: any) => {
  const { id } = props
  const DateNow = new Date().toISOString().slice(0, 10)
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const [isSubmit, setIsSubmit] = useState<boolean>(false)
  const [isFirstLoad, setIsFirstLoad] = useState<boolean>(true)
  const [isSecondLoad, setIsSecondLoad] = useState<boolean>(false)
  const [listOutletIncludeSelected, setListOutletIncludeSelected] = useState<Array<IListOulet>>([])

  const { handleSubmit, setValue, watch, reset, getValues } = useForm<IFormMenuTemplate>({
    defaultValues: {
      copyTemplate: false
    }
  })

  const watchState = watch()

  const mutationUpdate = useUpdateMenuTemplate()
  const { data: detailMenuTemplate, remove: removeDetailMenuTemplate } = useGetDetailMenuTemplate({ id })
  const { data: listBrands, remove: removeListBrands } = useGetListBrand()
  const { data: listSalesMode, remove: removeListSalesMode } = useGetListSalesMode()
  const {
    data: listOutlet,
    refetch: refetchListOutlet,
    remove: removeListOutlet
  } = useGetListOutletBrand({
    brandId: watchState?.brand?.brandId || 0,
    salesModeId: watchState?.salesMode?.salesModeId || ''
  })
  const {
    data: listMenuTemplate,
    refetch: refetchListMenuTemplate,
    remove: removeListMenuTemplate
  } = useGetListMenuTemplate({
    brandId: watchState?.brand?.brandId || 0
  })
  const { data: listMenuCategory, remove: removeListMenuCategory } = useOnloadGetListMenuCategory()
  const {
    data: listMenuCategorybyMenuTemplate,
    refetch: refectListMenuCategorybyMenuTemplate,
    remove: removeListMenuCategorybyMenuTemplate
  } = useGetListMenuCategory({
    menuTemplateId: watchState?.copiedMenuTemplate?.menuTemplateId || ''
  })
  const { data: listTax, remove: removeListTax } = useGetListTax()

  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  useEffect(() => {
    return () => {
      reset()
      removeDetailMenuTemplate()
      removeListBrands()
      removeListMenuCategory()
      removeListMenuCategorybyMenuTemplate()
      removeListMenuTemplate()
      removeListOutlet()
      removeListSalesMode()
      removeListTax()
    }
  }, [
    removeDetailMenuTemplate,
    removeListBrands,
    removeListMenuCategory,
    removeListMenuCategorybyMenuTemplate,
    removeListMenuTemplate,
    removeListOutlet,
    removeListSalesMode,
    removeListTax,
    reset
  ])

  useEffect(() => {
    if (detailMenuTemplate?.data?.data) {
      const data = detailMenuTemplate?.data?.data as IDetailMenuTemplate
      if (isFirstLoad) {
        reset({
          ...getValues(),
          menuTemplateName: data.menuTemplateName,
          inclusivePrice: data.inclusivePrice,
          isActive: data.isActive || false,
          effectiveDate: data.effectiveDate?.slice(0, 10) || ''
        })
        if (listBrands && listSalesMode && listMenuCategory && listTax) {
          reset({
            ...getValues(),
            brand:
              listBrands?.data?.data[
                listBrands?.data?.data?.findIndex((item: IListBrands) => item.brandId === data.brandId)
              ] || null,
            salesMode:
              listSalesMode?.data?.data[
                listSalesMode?.data?.data?.findIndex((item: IListSalesMode) => item.salesModeId === data.salesModeId)
              ] || null,
            menuCategory: listMenuCategory?.data?.data?.filter((item: IListMenuCategory) =>
              data.menuCategoryIds.some(val => val === item.id)
            ),
            taxValue:
              listTax?.data?.data[listTax?.data?.data?.findIndex((item: optionTax) => item.value === data.taxValue)] ||
              null
          })
          setIsFirstLoad(false)
          setIsSecondLoad(true)
        }
      } else if (isSecondLoad) {
        if (listOutlet && data?.salesModeId) {
          const temp: IListOulet[] = listOutlet?.data?.filter(
            (item: IListOulet) => !data.outletIds.some(val => val.outletId === item.outletId)
          )
          const listOutletAdded: IListOulet[] = [...temp, ...data.outletIds]
          setListOutletIncludeSelected(listOutletAdded)
          setValue(
            'outlet',
            listOutletAdded.filter(item => data.outletIds.some(val => val.outletId === item.outletId))
          )
          setIsSecondLoad(false)
        } else if (!data.salesModeId) {
          setIsSecondLoad(false)
        }
      }
    }
  }, [
    detailMenuTemplate?.data?.data,
    getValues,
    isFirstLoad,
    isSecondLoad,
    listBrands,
    listMenuCategory,
    listOutlet,
    listSalesMode,
    listTax,
    reset,
    setValue
  ])

  useEffect(() => {
    if (watchState?.brand && watchState?.salesMode) {
      refetchListOutlet()
      setListOutletIncludeSelected([])
      setValue('outlet', [])
    }
  }, [refetchListOutlet, setValue, watchState?.brand, watchState?.salesMode])

  useEffect(() => {
    if (!watchState.menuTemplateName || !watchState.brand || !watchState.salesMode || isEmpty(watchState.outlet)) {
      setValue('copyTemplate', false)
    }
  }, [setValue, watchState.brand, watchState.menuTemplateName, watchState.outlet, watchState.salesMode])

  useEffect(() => {
    if (watchState?.copyTemplate) {
      refetchListMenuTemplate()
      setValue('menuCategory', [])
    } else if (!watchState?.copyTemplate) {
      setValue('copiedMenuTemplate', null)
      setValue('menuCategory', [])
    }
  }, [refetchListMenuTemplate, setValue, watchState?.copyTemplate])

  useEffect(() => {
    if (watchState.copiedMenuTemplate) {
      removeListMenuCategorybyMenuTemplate()
      refectListMenuCategorybyMenuTemplate()
    }
  }, [refectListMenuCategorybyMenuTemplate, removeListMenuCategorybyMenuTemplate, watchState.copiedMenuTemplate])

  useEffect(() => {
    if (listMenuCategorybyMenuTemplate?.data?.data) {
      const temp: IListMenuCategory[] = listMenuCategorybyMenuTemplate?.data?.data.map((item: IListMenuCategory) => ({
        id: item.id,
        name: item.name
      }))
      setValue('menuCategory', temp)
    } else {
      setValue('menuCategory', [])
    }
  }, [listMenuCategorybyMenuTemplate?.data?.data, setValue])

  const leavePage = useCallback(() => {
    reset()
    router.push(`/menu-template`)
  }, [reset, router])

  const onSubmit = useCallback(
    (val: IFormMenuTemplate) => {
      if (isSubmit) {
        const outletIds = val.outlet.map(item => item.outletId)
        const menuCategoryIds = val.menuCategory.map(item => item.id)
        try {
          mutationUpdate.mutate(
            {
              menuTemplateId: id,
              payload: {
                menuTemplateName: val.menuTemplateName,
                brandId: val.brand?.brandId || 0,
                outletIds: outletIds,
                salesModeId: val.salesMode?.salesModeId || '',
                menuCategoryIds: menuCategoryIds,
                inclusivePrice: val.inclusivePrice,
                copyTemplate: val.copyTemplate,
                copyMenuTemplateId: val.copiedMenuTemplate?.menuTemplateId || '',
                isActive: val.isActive,
                taxValue: val.taxValue?.value || 0,
                effectiveDate: val.effectiveDate
              }
            },
            {
              onSuccess(data) {
                if (data?.status === 200) {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Edit Menu Template'
                    })
                  )
                  reset()
                  router.push(`/menu-template`)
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
      }
    },
    [dispatch, id, isSubmit, mutationUpdate, reset, router]
  )

  const renderOptionsListBrands = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<IListBrands>) => {
    return (
      <li {...props} key={option.brandId}>
        {option.brandName}
      </li>
    )
  }

  const renderOptionsListSalesMode = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<IListSalesMode>) => {
    return (
      <li {...props} key={option.salesModeId}>
        {option.salesModeName}
      </li>
    )
  }

  const renderOptionsListOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: IListOulet) => {
    return (
      <li {...props} key={option.outletId}>
        {option.outletName}
      </li>
    )
  }

  const renderOptionsListMenuCategory = (props: React.HTMLAttributes<HTMLLIElement>, option: IListMenuCategory) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const renderOptionsListMenuTemplate = (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: Partial<IListMenuTemplate>
  ) => {
    return (
      <li {...props} key={option.menuTemplateId}>
        {option.menuTemplateName}
      </li>
    )
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title='View Menu Template' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    className='form-control'
                    label='Menu Template Name'
                    placeholder='Enter Menu Template Name'
                    color='primary'
                    fullWidth
                    required
                    value={watchState?.menuTemplateName || ''}
                    onChange={e => setValue('menuTemplateName', e.target.value)}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disabled
                    id='combo-box-demo'
                    fullWidth
                    options={(listBrands?.data?.data as IListBrands[]) || []}
                    renderOption={renderOptionsListBrands}
                    getOptionLabel={(options: IListBrands) => options.brandName}
                    isOptionEqualToValue={(option, value) => option.brandId === value.brandId}
                    value={watchState?.brand || null}
                    onChange={(_, values) => values && setValue('brand', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Brand'
                        placeholder='Choose Brand'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disabled
                    id='combo-box-demo'
                    fullWidth
                    options={(listSalesMode?.data?.data as IListSalesMode[]) || []}
                    renderOption={renderOptionsListSalesMode}
                    getOptionLabel={(options: IListSalesMode) => options.salesModeName}
                    isOptionEqualToValue={(option, value) => option.salesModeId === value.salesModeId}
                    value={watchState?.salesMode || null}
                    onChange={(_, values) => values && setValue('salesMode', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Sales Mode'
                        placeholder='Choose Sales Mode'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    multiple
                    options={
                      !isEmpty(listOutletIncludeSelected)
                        ? listOutletIncludeSelected
                        : (listOutlet?.data as IListOulet[]) || []
                    }
                    renderOption={renderOptionsListOutlet}
                    getOptionLabel={options => options.outletName}
                    isOptionEqualToValue={(option, value) => option.outletId === value.outletId}
                    value={watchState?.outlet || []}
                    onChange={(_, values) => setValue('outlet', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Select Outlet'
                        placeholder='Choose Outlet'
                        color='primary'
                        required={isEmpty(watchState?.outlet)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    className='form-control'
                    label='Effective Date'
                    color='primary'
                    type='date'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    required
                    value={watchState?.effectiveDate || ''}
                    onChange={e => setValue('effectiveDate', e.target.value)}
                    error={watchState.effectiveDate < DateNow}
                    helperText={
                      watchState?.effectiveDate < DateNow &&
                      `Effective Date should be equal or greater than Today (${DateNow})`
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Inclusive Price *</Typography>
                  <FormControl fullWidth>
                    <RadioGroup name='inclusive-price' row value={watchState?.inclusivePrice || false}>
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={e => {
                              setValue('inclusivePrice', e.target.checked)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={e => {
                              setValue('inclusivePrice', !e.target.checked)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listTax?.data?.data || []}
                    getOptionLabel={(options: optionTax) => options.label}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.taxValue || null}
                    onChange={(_, values) => setValue('taxValue', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Tax'
                        placeholder='Choose Tax Type'
                        color='primary'
                        required
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    label='Copy Template'
                    disabled={
                      !watchState.menuTemplateName ||
                      !watchState.brand ||
                      !watchState.salesMode ||
                      isEmpty(watchState.outlet)
                    }
                    value={watchState.copyTemplate}
                    control={
                      <Switch
                        checked={watchState.copyTemplate || false}
                        onChange={e => setValue('copyTemplate', e.target.checked)}
                      />
                    }
                  />
                </Grid>
                {watchState?.copyTemplate && (
                  <Grid item xs={12}>
                    <Autocomplete
                      id='combo-box-demo'
                      fullWidth
                      options={
                        (listMenuTemplate?.data?.data?.filter(
                          (item: IListMenuTemplate) => item.menuTemplateId !== id
                        ) as IListMenuTemplate[]) || []
                      }
                      renderOption={renderOptionsListMenuTemplate}
                      getOptionLabel={options => options.menuTemplateName}
                      isOptionEqualToValue={(option, value) => option.menuTemplateId === value.menuTemplateId}
                      value={watchState?.copiedMenuTemplate || null}
                      onChange={(_, values) => setValue('copiedMenuTemplate', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='List Menu Template'
                          placeholder='Select Menu Template'
                          color='primary'
                          required
                        />
                      )}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <Autocomplete
                    id='combo-box-demo'
                    fullWidth
                    multiple
                    disabled={watchState?.copyTemplate || false}
                    options={(listMenuCategory?.data?.data as IListMenuCategory[]) || []}
                    renderOption={renderOptionsListMenuCategory}
                    getOptionLabel={options => options.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={watchState?.menuCategory || []}
                    onChange={(_, values) => setValue('menuCategory', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Menu Category'
                        placeholder='Select Menu Category'
                        color='primary'
                        required={isEmpty(watchState?.menuCategory)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth>
                    <RadioGroup name='isActive' row value={watchState?.isActive || false}>
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            required
                            onChange={e => {
                              setValue('isActive', e.target.checked)
                            }}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            required
                            onChange={e => {
                              setValue('isActive', !e.target.checked)
                            }}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    <Button
                      size='large'
                      type='submit'
                      variant='contained'
                      disabled={mutationUpdate.isLoading}
                      onClick={() => setIsSubmit(true)}
                    >
                      Submit
                    </Button>
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      onClick={() => {
                        toggleModalKeepEditing()
                      }}
                      disabled={false}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Grid>
                <ModalInformation openModal={openDialogInformation} toggle={toggleModalInformation} />
                <ModalKeepEditing
                  openModal={openDialogKeepEditing}
                  toggle={toggleModalKeepEditing}
                  leavePage={leavePage}
                />
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    watchState.menuTemplateName,
    watchState.brand,
    watchState.salesMode,
    watchState.outlet,
    watchState.effectiveDate,
    watchState?.inclusivePrice,
    watchState?.taxValue,
    watchState.copyTemplate,
    watchState?.copiedMenuTemplate,
    watchState?.menuCategory,
    watchState?.isActive,
    listBrands?.data?.data,
    listSalesMode?.data?.data,
    listOutletIncludeSelected,
    listOutlet?.data,
    DateNow,
    listTax?.data?.data,
    listMenuTemplate?.data?.data,
    listMenuCategory?.data?.data,
    mutationUpdate.isLoading,
    openDialogInformation,
    toggleModalInformation,
    openDialogKeepEditing,
    toggleModalKeepEditing,
    leavePage,
    setValue,
    id
  ])

  return RenderMain
}

export default AddMenuCategoryPage
