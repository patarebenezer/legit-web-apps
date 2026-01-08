import React, { useMemo, useCallback, useState, useEffect } from 'react'
import {
  Button,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography,
  Card,
  InputAdornment,
  CardHeader,
  Box,
  IconButton,
  Tooltip,
  CardContent,
  FormHelperText,
  Checkbox
} from '@mui/material'
import { Refresh } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useAddProduct,
  useGetListGroup,
  useGetListBrand,
  useGetListCategory,
  useGetListCategoryOutlet,
  useGetListPreferences,
  useGetListOutlet,
  useGetListTransaction,
  useGetVariantList,
  useUpdateVariant,
  useAddVariant,
  useGetDetailVariant,
  useGetListCategoryVariant
} from '../hooks'
import { NumericFormat } from 'react-number-format'

import * as Utils from '@backoffice/utils'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { get, toString, isEmpty } from 'lodash'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnTable'
import ModalAddVariant from 'src/components/ModalAddVariant'
import ModalEditVariant from 'src/components/ModalEditVariant'
import { Dropzone } from 'src/components'
import { IListVariant, IPropsUpdateVariant } from 'src/types'

interface IFormInput {
  name: string
  price?: number | null
  isActive: boolean
  detail: string
  imgUrl: string
  productGroup: string
  brandIds: any
  outletIds: any
  transactionTypeIds: any
  isShowFoomaApps: boolean
  isShowPwaApps: boolean
  custom_image: string | null
  isBestSeller: boolean | null
  menuCategoryOutletIds: any
  categoryIds: any
  preferenceIds: any
  hasVariant: boolean
  templateName: string
  label: string
}

type IFormValues = {
  variantCatId: string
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

interface optionTypeTransaction {
  id: string
  value: string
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
interface optionTypeOutlet {
  outletName: string
  brandName: string
  brandGroup: string
  city: string
  limit: number
  offset: number
}

export function AddProduct() {
  const router = useRouter()
  const mutation = useAddProduct()
  const [productTable, setProductTable] = useState<string>('')
  const mutationVariant = useAddVariant({ productId: productTable })
  const [variantSelected, setVariantSelected] = useState<number>(-99)
  const [isDisableSubmit, setIsDisableSubmit] = useState<boolean>(false)
  const mutationUpdate = useUpdateVariant({ variantId: variantSelected })
  const dispatch = useAppDispatch()
  const { data: listGroup } = useGetListGroup()
  const { data: listBrand } = useGetListBrand()
  const { data: listPreferences } = useGetListPreferences()
  const { data: listCategory } = useGetListCategory()
  const { data: listCategoryOutlet } = useGetListCategoryOutlet()
  const { data: listOutlet } = useGetListOutlet()
  const [dataOptionsOutlet, setDataOptionsOutlet] = useState([])
  const { data: listTransaction } = useGetListTransaction()
  const { data: listCategoryVariant } = useGetListCategoryVariant()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [variantTable, setVariantTable] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkImageCustom, setLinkImageCustom] = useState<any>(null)
  const [dataSelected, setDataSelected] = useState<IListVariant>()
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [bestSeller, setBestSeller] = useState<boolean>(false)
  const [showFooma, setShowFooma] = useState<boolean>(true)
  const [showPWA, setShowPWA] = useState<boolean>(true)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)
  const [variantCheck, setVariantCheck] = useState<any>('')
  const [statusCheck, setStatusCheck] = useState<any>('')
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)
  useEffect(() => {
    if (!isEmpty(listOutlet?.data)) {
      let outlet: any = []
      for (let key in listOutlet?.data) {
        outlet.push({ no: key, outletId: listOutlet?.data[key].outletId, outletName: listOutlet?.data[key].outletName })
      }
      setDataOptionsOutlet(outlet)
    }
  }, [listOutlet?.data])

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const toggleModalEditDetails = useCallback(
    (data: IListVariant) => {
      setDataSelected(data)
      setVariantSelected(data.variantId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )
  const { data: dataDetailVariant } = useGetDetailVariant({
    variantId: variantSelected
  })

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      setGlobalFilter(value)
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const dataTable = useGetVariantList({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    productTable: productTable
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      name: '',
      price: null,
      isActive: false,
      detail: '',
      imgUrl: '',
      productGroup: '',
      isShowFoomaApps: false,
      isShowPwaApps: false,
      brandIds: '',
      outletIds: '',
      transactionTypeIds: '',
      menuCategoryOutletIds: '',
      categoryIds: '',
      preferenceIds: '',
      hasVariant: false,
      templateName: '',
      label: ''
    }
  })

  const onSubmit = useCallback(
    (val: IFormInput) => {
      setIsDisableSubmit(true)
      const dataBrand = []
      const dataOutlet = []
      const dataTransaction = []
      const dataCategoryOutlet = []
      const dataCategoryGeneral = []
      const dataPreferences = []
      for (let key in val.brandIds) {
        dataBrand.push(val.brandIds[key].brandId)
      }
      for (let key2 in val.outletIds) {
        dataOutlet.push(val.outletIds[key2].outletId)
      }
      for (let key3 in val.transactionTypeIds) {
        dataTransaction.push(val.transactionTypeIds[key3].id)
      }
      for (let key4 in val.menuCategoryOutletIds) {
        dataCategoryOutlet.push(val.menuCategoryOutletIds[key4].id)
      }
      for (let key5 in val.categoryIds) {
        dataCategoryGeneral.push(val.categoryIds[key5].categoryId)
      }
      for (let key6 in val.preferenceIds) {
        dataPreferences.push(val.preferenceIds[key6].preferenceId)
      }
      setVariantTable(toString(val.hasVariant) ?? '')

      try {
        mutation.mutate(
          {
            name: val.name,
            price: val.price,
            isActive: val.isActive,
            detail: val.detail,
            imgUrl: linkImage?.data?.data?.link ?? null,
            custom_image: linkImageCustom?.data?.data?.link ?? null,
            isBestSeller: bestSeller,
            isShowFoomaApps: showFooma,
            isShowPwaApps: showPWA,
            productGroup: val.productGroup,
            brandIds: dataBrand,
            outletIds: dataOutlet,
            transactionTypeIds: dataTransaction,
            menuCategoryOutletIds: dataCategoryOutlet,
            categoryIds: dataCategoryGeneral,
            preferenceIds: dataPreferences,
            hasVariant: val.hasVariant,
            templateName: '',
            label: ''
          },
          {
            onSuccess(data) {
              if (data) {
                setProductTable(data?.data?.productId)
                refetch()
                if (toString(val.hasVariant) === 'false') {
                  router.push(`/products`)
                }
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Product'
                  })
                )
                setTimeout(() => {
                  refetch()
                }, 2000)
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
      mutation,
      linkImage?.data?.data?.link,
      linkImageCustom?.data?.data?.link,
      bestSeller,
      showFooma,
      showPWA,
      refetch,
      dispatch,
      router
    ]
  )

  const onSubmitFormData = useCallback(
    (val: IFormValues) => {
      const varcat = listCategoryVariant?.data?.data?.find((x: any) => x?.name === val.variantCatId)
      try {
        mutationVariant.mutate(
          {
            variantCatId: varcat.id
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalAdd()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Variant'
                  })
                )
                setTimeout(() => {
                  refetch()
                }, 1000)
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
    [dispatch, mutationVariant, toggleModalAdd, listCategoryVariant?.data, refetch]
  )

  const onSubmitUpdate = useCallback(
    (val: IPropsUpdateVariant) => {
      const varcat = listCategoryVariant?.data?.data?.find((x: any) => x?.name === val.variantCatId)
      try {
        mutationUpdate.mutate(
          {
            ...val,
            isActive: toString(val.isActive) === 'true',
            price: Number(val.price),
            variantCatId: varcat.id
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalEdit()
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Variant'
                  })
                )
                setTimeout(() => {
                  refetch()
                }, 1000)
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
    [dispatch, mutationUpdate, toggleModalEdit, listCategoryVariant, refetch]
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

  const renderOptionsOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.no}>
        {option.outletName}
      </li>
    )
  }
  const renderOptionsPreferences = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.preferenceId}>
        {option.preferenceItem}
      </li>
    )
  }
  const renderOptionsTransaction = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.value}
      </li>
    )
  }

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.brandName
  })

  const filterOptionsOutlet = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeOutlet) => option.outletName
  })

  const filterOptionsPreferences = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypePreferences) => option.preferenceItem
  })

  const filterOptionsCategory = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeCategory) => option.categoryGeneral
  })

  const filterOptionsCategoryOutlet = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeCategoryOutlet) => option.name
  })

  const filterOptionsTransaction = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeTransaction) => option.value
  })

  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Add Product' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    label='Product Name'
                    className='form-control'
                    placeholder='Enter Product Name'
                    fullWidth
                    {...register('name', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'name.message', '') === '' ? false : true}
                  />
                  {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Product Detail'
                    fullWidth
                    placeholder='Enter Product Detail'
                    {...register('detail', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'detail.message', '') === '' ? false : true}
                  />
                  {errors.detail && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.detail.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Custom Image</Typography>
                  <Dropzone setLinkImage={setLinkImageCustom} linkImage={linkImageCustom} disabled={false} />
                </Grid>
                <Grid item xs={12}>
                  <NumericFormat
                    size='small'
                    label='Base Price'
                    fullWidth
                    className='form-control'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    InputProps={{
                      startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                    }}
                    onValueChange={(val: any) => setValue('price', val.floatValue)}
                    placeholder='Enter Base Price'
                    {...register('price', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'price.message', '') === '' ? false : true}
                  />
                  {errors.price && <FormHelperText sx={{ color: 'error.main' }}>{errors.price.message}</FormHelperText>}
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listGroup?.data || []}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('productGroup', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Group'
                        size='small'
                        color='error'
                        label='Group'
                        error={get(errors, 'productGroup.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.productGroup && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.productGroup.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={listBrand?.data || []}
                    filterOptions={filterOptions}
                    getOptionLabel={(options: any) => options.brandName}
                    sx={{ width: '100%' }}
                    onChange={(e, values) => setValue('brandIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Brands'
                        size='small'
                        label='Brands'
                        color='error'
                        error={get(errors, 'brandIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dataOptionsOutlet}
                    getOptionLabel={(options: any) => options.outletName}
                    sx={{ width: '100%' }}
                    multiple
                    renderOption={renderOptionsOutlet}
                    onChange={(e, values) => setValue('outletIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Outlet'
                        placeholder='Choose Outlet'
                        size='small'
                        color='error'
                        error={get(errors, 'outletIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listTransaction?.data?.data || []}
                    filterOptions={filterOptionsTransaction}
                    getOptionLabel={(options: any) => options.value}
                    sx={{ width: '100%' }}
                    renderOption={renderOptionsTransaction}
                    multiple
                    onChange={(e, values) => setValue('transactionTypeIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Transaction Type'
                        size='small'
                        label='Transaction Type'
                        color='error'
                        error={get(errors, 'transactionTypeIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listCategoryOutlet?.data?.data || []}
                    sx={{ width: '100%' }}
                    filterOptions={filterOptionsCategoryOutlet}
                    renderOption={renderOptionsCategoryOutlet}
                    getOptionLabel={(options: any) => options.name}
                    multiple
                    onChange={(e, values) => setValue('menuCategoryOutletIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Menu Category Outlet'
                        size='small'
                        color='error'
                        label='Menu Category (Outlet)'
                        error={get(errors, 'menuCategoryOutletIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listCategory?.data || []}
                    filterOptions={filterOptionsCategory}
                    renderOption={renderOptions}
                    getOptionLabel={(options: any) => options.categoryGeneral}
                    sx={{ width: '100%' }}
                    multiple
                    onChange={(e, values) => setValue('categoryIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Category General'
                        size='small'
                        color='error'
                        label='Menu Category (General)'
                        error={get(errors, 'categoryIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listPreferences?.data || []}
                    filterOptions={filterOptionsPreferences}
                    renderOption={renderOptionsPreferences}
                    getOptionLabel={(options: any) => options.preferenceItem}
                    sx={{ width: '100%' }}
                    multiple
                    onChange={(e, values) => setValue('preferenceIds', values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Preferences'
                        size='small'
                        color='error'
                        label='Preferences'
                        error={get(errors, 'preferenceIds.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        onChange={() => {
                          setBestSeller(!bestSeller)
                        }}
                        checked={bestSeller}
                      />
                    }
                    label='Set Best Seller'
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        onChange={() => {
                          setShowFooma(!showFooma)
                        }}
                        checked={showFooma}
                      />
                    }
                    label='Show Fooma Apps'
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        onChange={() => {
                          setShowPWA(!showPWA)
                        }}
                        checked={showPWA}
                      />
                    }
                    label='Show PWA'
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Variant</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            {...register('hasVariant', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setVariantCheck(true)
                            }}
                          />
                        }
                        label='Yes'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            {...register('hasVariant', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setVariantCheck(false)
                            }}
                          />
                        }
                        label='No'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatusCheck(true)
                            }}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatusCheck(false)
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
                      disabled={isDisableSubmit || statusCheck === '' || variantCheck === ''}
                      type='submit'
                      variant='contained'
                    >
                      Submit
                    </Button>
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      onClick={() => {
                        reset({
                          name: '',
                          price: 0,
                          isActive: false,
                          detail: '',
                          imgUrl: '',
                          productGroup: '',
                          brandIds: '',
                          outletIds: '',
                          transactionTypeIds: '',
                          menuCategoryOutletIds: '',
                          categoryIds: '',
                          preferenceIds: '',
                          hasVariant: false,
                          templateName: '',
                          label: ''
                        })
                        router.push(`/products`)
                      }}
                      disabled={mutation?.isLoading}
                    >
                      Cancel
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    register,
    errors,
    linkImage,
    linkImageCustom,
    listGroup?.data,
    listBrand?.data,
    filterOptions,
    dataOptionsOutlet,
    listTransaction?.data?.data,
    filterOptionsTransaction,
    listCategoryOutlet?.data?.data,
    filterOptionsCategoryOutlet,
    listCategory?.data,
    filterOptionsCategory,
    listPreferences?.data,
    filterOptionsPreferences,
    bestSeller,
    showFooma,
    showPWA,
    isDisableSubmit,
    statusCheck,
    variantCheck,
    mutation?.isLoading,
    setValue,
    reset,
    router
  ])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        <Button color='primary' onClick={toggleModalAdd} variant='contained'>
          Add Variant
        </Button>
      </Box>
    )
  }, [toggleModalAdd, refetch])

  const RenderMainTable = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Variant' />
          <MaterialReactTable
            columns={columns(toggleModalEditDetails)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableSorting={false}
            manualSorting
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
          />
          <Grid item xs={12} md={6}>
            <ModalAddVariant
              openModal={openModalAdd}
              toggle={toggleModalAdd}
              fetchingSubmit={fetchingSubmit}
              options={listCategoryVariant?.data?.data}
              setFormData={(val: IFormValues) => onSubmitFormData(val)}
            />
          </Grid>

          <ModalEditVariant
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            data={dataSelected ?? dataDetailVariant?.data}
            options={listCategoryVariant?.data?.data}
            fetchingEdit={fetchingEdit}
            setFormData={(val: IPropsUpdateVariant) => onSubmitUpdate(val)}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    fetchingSubmit,
    fetchingEdit,
    data,
    globalFilter,
    isError,
    isFetching,
    isLoading,
    pagination,
    sorting,
    handleChangeSearch,
    handleChangePagination,
    renderToolbar,
    toggleModalEdit,
    openModalAdd,
    openModalEdit,
    toggleModalAdd,
    dataDetailVariant,
    dataSelected,
    listCategoryVariant,
    onSubmitFormData,
    onSubmitUpdate,
    toggleModalEditDetails
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        {variantTable === 'true' && productTable !== '' && RenderMainTable}
      </>
    )
  }, [RenderForm1, RenderMainTable, productTable, variantTable])
  return RenderMain
}

export default AddProduct
