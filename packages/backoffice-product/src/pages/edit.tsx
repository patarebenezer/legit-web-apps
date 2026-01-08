import React, { useMemo, useCallback, useEffect, useState, useContext } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useUpdateProduct,
  useGetDetailProduct,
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
import { Refresh } from '@mui/icons-material'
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
  CardHeader,
  Box,
  CardContent,
  InputAdornment,
  Tooltip,
  IconButton,
  Checkbox,
  debounce
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import Autocomplete from '@mui/material/Autocomplete'
import { get, isEmpty, toString } from 'lodash'
import { IData, IPropsUpdateProduct } from 'src/types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnTable'
import ModalAddVariant from 'src/components/ModalAddVariant'
import ModalEditVariant from 'src/components/ModalEditVariant'
import { IListVariant, IPropsUpdateVariant } from 'src/types'
import MaterialReactTable from 'material-react-table'
import { Dropzone } from 'src/components'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IFormValues = {
  variantCatId: string
}

type IProps = {
  productId: string
}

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

export function EditProduct(props: IProps) {
  const { productId } = props

  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: listGroup } = useGetListGroup()
  const { data: listBrand } = useGetListBrand()
  const { data: listOutlet } = useGetListOutlet()
  const { data: listCategory } = useGetListCategory()
  const { data: listTransaction } = useGetListTransaction()
  const { data: listPreferences } = useGetListPreferences()
  const mutation = useUpdateProduct({ productId: productId })
  const { data: listCategoryOutlet } = useGetListCategoryOutlet()
  const mutationVariant = useAddVariant({ productId: productId })
  const { data: listCategoryVariant } = useGetListCategoryVariant()
  const { data: dataDetailProduct, refetch: refecthDetail } = useGetDetailProduct({
    productId: productId
  })

  const [variantSelected, setVariantSelected] = useState<number>(-99)
  const mutationUpdate = useUpdateVariant({ variantId: variantSelected })
  const { data: dataDetailVariant } = useGetDetailVariant({
    variantId: variantSelected
  })

  const {
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IData>()

  //FETCH LIST VARIANT
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const { data, isError, isFetching, isLoading, refetch } = useGetVariantList({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    productTable: productId
  })

  //USE EFFECT
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)
  const [fetchingSubmit, setFetchingSubmit] = useState<boolean>(false)

  useEffect(() => {
    setFetchingSubmit(mutation?.isLoading)
  }, [mutation, setFetchingSubmit])

  useEffect(() => {
    setFetchingEdit(mutationUpdate?.isLoading)
  }, [mutationUpdate, setFetchingEdit])

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [dataSelected, setDataSelected] = useState<IListVariant>()
  const [linkImageCustom, setLinkImageCustom] = useState<any>(null)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalEdit, setOpenModalEdit] = useState<boolean>(false)
  const [bestSeller, setBestSeller] = useState<boolean>(false)
  const [showFooma, setShowFooma] = useState<boolean>(true)
  const [showPWA, setShowPWA] = useState<boolean>(true)

  useEffect(() => {
    if (!isEmpty(dataDetailProduct?.data?.data)) {
      //show data in form
      setValue('name', dataDetailProduct?.data?.data?.product?.name)
      setValue('price', dataDetailProduct?.data?.data?.product?.price)
      setValue('isActive', dataDetailProduct?.data?.data?.product?.isActive)
      setValue('detail', dataDetailProduct?.data?.data?.product?.detail)
      setValue('imgUrl', dataDetailProduct?.data?.data?.product?.imgUrl)
      setValue('productGroup', dataDetailProduct?.data?.data?.product?.productGroup)
      setValue('brandIds', dataDetailProduct?.data?.data?.brands)
      setValue('outletIds', dataDetailProduct?.data?.data?.outlets)
      setValue('transactionTypeIds', dataDetailProduct?.data?.data?.transactionTypes)
      setValue('menuCategoryOutletIds', dataDetailProduct?.data?.data?.menuCategories)
      setValue('categoryIds', dataDetailProduct?.data?.data?.categories)
      setValue('preferenceIds', dataDetailProduct?.data?.data?.preferences)
      setValue('hasVariant', dataDetailProduct?.data?.data?.product?.hasVariant)
      setValue('templateName', dataDetailProduct?.data?.data?.product?.templateName)
      setValue('label', dataDetailProduct?.data?.data?.product)
      setValue('cogs', dataDetailProduct?.data?.data?.product?.cogs)
      setLinkImage(
        dataDetailProduct?.data?.data?.product?.imgUrl === ''
          ? null
          : dataDetailProduct?.data?.data?.product?.imgUrl ?? null
      )
      setLinkImageCustom(
        dataDetailProduct?.data?.data?.product?.customImage === ''
          ? null
          : dataDetailProduct?.data?.data?.product?.customImage ?? null
      )
      setBestSeller(dataDetailProduct?.data?.data?.product?.isBestSeller)
      setShowFooma(dataDetailProduct?.data?.data?.product?.isShowFooma)
      setShowPWA(dataDetailProduct?.data?.data?.product?.isShowPwa)
    }
  }, [dataDetailProduct?.data?.data, setValue])
  console.log('<<', dataDetailProduct, showFooma, showPWA, bestSeller, dataDetailProduct?.data?.data?.product)
  //FUNCTIONS
  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalEdit = useCallback(() => {
    setOpenModalEdit(!openModalEdit)
  }, [openModalEdit])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])
  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [cachePagination, debouncedResults]
  )

  const toggleModalEditDetails = useCallback(
    (data: IListVariant) => {
      setDataSelected(data)
      setVariantSelected(data.variantId)
      toggleModalEdit()
    },
    [toggleModalEdit]
  )

  const onSubmit = useCallback(
    (val: IPropsUpdateProduct) => {
      const dataPreferences = []
      const dataCategoryGeneral = []
      for (let key5 in val.categoryIds) {
        dataCategoryGeneral.push(
          val.categoryIds[key5].categoryId ? val.categoryIds[key5].categoryId : val.categoryIds[key5].id
        )
      }
      for (let key6 in val.preferenceIds) {
        dataPreferences.push(
          val.preferenceIds[key6].preferenceId ? val.preferenceIds[key6].preferenceId : val.preferenceIds[key6].id
        )
      }

      let newDataCategory = [...new Set(dataCategoryGeneral)]
      let newDataPreferences = [...new Set(dataPreferences)]

      try {
        mutation.mutate(
          {
            categoryIds: newDataCategory,
            preferenceIds: newDataPreferences,
            cogs: val?.cogs,
            custom_image: linkImageCustom?.data?.data?.link
              ? linkImageCustom?.data?.data?.link
              : linkImageCustom ?? null,
            isBestSeller: bestSeller,
            isShowFoomaApps: showFooma,
            isShowPwaApps: showPWA
          },
          {
            onSuccess(data) {
              if (data) {
                if (dataDetailProduct?.data?.data?.product?.hasVariant === false) {
                  router.push(`/products`)
                }
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Product'
                  })
                )
                refecthDetail()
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
    [
      mutation,
      linkImageCustom,
      bestSeller,
      showFooma,
      showPWA,
      dataDetailProduct?.data?.data?.product?.hasVariant,
      dispatch,
      refecthDetail,
      router,
      refetch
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
    [dispatch, mutationVariant, toggleModalAdd, listCategoryVariant?.data?.data, refetch]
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

  const renderOptionsPreferences = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.preferenceId}>
        {option.preferenceItem}
      </li>
    )
  }

  const RenderForm1 = useMemo(() => {
    if (isEmpty(dataDetailProduct)) {
      return null
    }
    return (
      <>
        <Card>
          <CardHeader title='View Product' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <TextField
                    size='small'
                    label='Product Id'
                    className='form-control'
                    placeholder='Enter Product Id'
                    fullWidth
                    disabled
                    sx={style}
                    color='error'
                    defaultValue={dataDetailProduct?.data?.data?.product?.id}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Product Name'
                    fullWidth
                    disabled
                    sx={style}
                    placeholder='Enter Product Name'
                    defaultValue={dataDetailProduct?.data?.data?.product?.name}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    fullWidth
                    disabled
                    sx={style}
                    className='form-control'
                    label='Product Detail'
                    placeholder='Enter Product Detail'
                    InputLabelProps={{ shrink: true }}
                    defaultValue={dataDetailProduct?.data?.data?.product?.detail}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={true} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Custom Image</Typography>
                  <Dropzone
                    setLinkImage={setLinkImageCustom}
                    linkImage={linkImageCustom}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12}>
                  <NumericFormat
                    size='small'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    className='form-control'
                    InputProps={{
                      startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                    }}
                    label='Base Price'
                    defaultValue={dataDetailProduct?.data?.data?.product?.price}
                    disabled
                    sx={style}
                    fullWidth
                    placeholder='Enter Base Price'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listGroup?.data || []}
                    sx={{ width: '100%' }}
                    disabled
                    defaultValue={
                      listGroup?.data &&
                      listGroup?.data[
                        listGroup?.data?.findIndex(
                          (x: any) => x === dataDetailProduct?.data?.data?.product?.productGroup
                        ) ?? 0
                      ]
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Group'
                        sx={style}
                        size='small'
                        label='Group'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listBrand?.data || []}
                    disabled
                    defaultValue={dataDetailProduct?.data?.data?.brands}
                    multiple
                    getOptionLabel={(options: any) => options.brandName || options.name}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Brands'
                        sx={style}
                        placeholder='Choose Brands'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listOutlet?.data || []}
                    defaultValue={dataDetailProduct?.data?.data?.outlets}
                    disabled
                    multiple
                    getOptionLabel={(options: any) => options.outletName || options.name}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        sx={style}
                        placeholder='Choose Outlet'
                        size='small'
                        label='Outlet'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listTransaction?.data?.data || []}
                    defaultValue={dataDetailProduct?.data?.data?.transactionTypes}
                    disabled
                    multiple
                    getOptionLabel={(options: any) => options.value}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Transaction Type'
                        sx={style}
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Transaction Type'
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listCategoryOutlet?.data?.data || []}
                    defaultValue={dataDetailProduct?.data?.data?.menuCategories}
                    multiple
                    disabled
                    renderOption={renderOptionsCategoryOutlet}
                    getOptionLabel={(options: any) => options.name}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        sx={style}
                        placeholder='Choose Menu Category (Outlet)'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Menu Category (Outlet)'
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listCategory?.data || []}
                    defaultValue={dataDetailProduct?.data?.data?.categories}
                    onChange={(e, values) => setValue('categoryIds', values)}
                    multiple
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    fullWidth
                    renderOption={renderOptions}
                    getOptionLabel={(options: any) => options.categoryGeneral}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Category General'
                        size='small'
                        color='error'
                        InputLabelProps={{ shrink: true }}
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
                    defaultValue={dataDetailProduct?.data?.data?.preferences}
                    multiple
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    renderOption={renderOptionsPreferences}
                    onChange={(e, values) => setValue('preferenceIds', values)}
                    getOptionLabel={(options: any) => options.preferenceItem || options.item}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Preferences'
                        size='small'
                        color='error'
                        InputLabelProps={{ shrink: true }}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                      defaultValue={dataDetailProduct?.data?.data?.product?.hasVariant}
                    >
                      <FormControlLabel value={true} control={<Radio disabled sx={style} />} label='Yes' />
                      <FormControlLabel value={false} control={<Radio disabled sx={style} />} label='No' />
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
                      defaultValue={dataDetailProduct?.data?.data?.product?.isActive}
                    >
                      <FormControlLabel value={true} control={<Radio disabled sx={style} />} label='Active' />
                      <FormControlLabel value={false} control={<Radio disabled sx={style} />} label='InActive' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button size='large' type='submit' variant='contained'>
                        Submit
                      </Button>
                    )}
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
                          label: '',
                          cogs: 0
                        })
                        router.push(`/products`)
                      }}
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
    dataDetailProduct,
    handleSubmit,
    onSubmit,
    linkImage,
    linkImageCustom,
    ability,
    router,
    listGroup?.data,
    listBrand?.data,
    listOutlet?.data,
    listTransaction?.data?.data,
    listCategoryOutlet?.data?.data,
    listCategory?.data,
    listPreferences?.data,
    bestSeller,
    showFooma,
    showPWA,
    setValue,
    errors,
    reset
  ])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <Button color='primary' onClick={toggleModalAdd} variant='contained'>
            Add Variant
          </Button>
        )}
      </Box>
    )
  }, [toggleModalAdd, ability, router, refetch])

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
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF',
                cursor: 'pointer'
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
          <ModalAddVariant
            openModal={openModalAdd}
            toggle={toggleModalAdd}
            fetchingSubmit={fetchingSubmit}
            options={listCategoryVariant?.data?.data}
            setFormData={(val: IFormValues) => onSubmitFormData(val)}
          />
          <ModalEditVariant
            openModal={openModalEdit}
            toggle={toggleModalEdit}
            fetchingEdit={fetchingEdit}
            data={dataSelected ?? dataDetailVariant?.data}
            options={listCategoryVariant?.data?.data}
            setFormData={(val: IPropsUpdateVariant) => onSubmitUpdate(val)}
          />
        </Card>
      </>
    )
  }, [
    toggleModalEditDetails,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    openModalAdd,
    toggleModalAdd,
    fetchingSubmit,
    listCategoryVariant?.data?.data,
    openModalEdit,
    toggleModalEdit,
    fetchingEdit,
    dataSelected,
    dataDetailVariant?.data,
    onSubmitFormData,
    onSubmitUpdate
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        {dataDetailProduct?.data?.data?.product?.hasVariant === true && RenderMainTable}
      </>
    )
  }, [RenderForm1, RenderMainTable, dataDetailProduct])
  return RenderMain
}

export default EditProduct
