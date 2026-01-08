/* React Imports */
import React, { Fragment, ElementRef, useState, useEffect, useMemo, useRef, useCallback } from 'react'

/* MUI Imports */
import {
  Button,
  Grid,
  TextField,
  Card,
  CardHeader,
  Box,
  CardContent,
  Autocomplete,
  InputAdornment,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  Typography,
  Paper,
  TableContainer,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Table,
  IconButton,
  Divider,
  Stack,
  Breadcrumbs,
  tableCellClasses,
  styled
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add, DeleteOutlineOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { formatRecipeDetail, formatRecipePackaging } from 'src/helpers'
import { useForm, useFieldArray, Controller, FormProvider } from 'react-hook-form'
import { SubstituteRow, ModalSelectPackaging, Packaging, ModalDeletePackaging } from 'src/components'
import { useGetListStockLocation, useGetProductItem, useGetPackaging, useAddRecipe } from 'src/hooks'
import { NumericFormat } from 'react-number-format'

/* Type Imports */
import type { IListSite, IListStockLocation, ITypesDelete } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/recipe'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/recipe'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Recipe
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Add New Recipe
  </Typography>
]

interface IFormInput {
  product: IOptionsTypeProduct | null
  isBackflush: boolean | null
  warehouse: IOptionsType | null
  yield: string
  recipeDetail: IRecipeDetailObject[]
  recipePackaging: IRecipePackaging[]
}

interface IRecipePackaging {
  productId: number
  unitOfMeasureName: string
  warehouseTypeIds: { warehouse: IListStockLocation | null }[]
  packagingDetail: IRecipeDetailObject[]
}

interface IOptionsType {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}

export interface IOptionsTypeProduct {
  productId: number
  productCode: string
  productName: string
  productType: string
  qtyUnit: number
  unitOfMeasure: string
  masterProductId: number
  recipeUOM: string
}

interface IRecipeSubtitute {
  product?: IOptionsTypeProduct | null
  masterProductId: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  seq: number
}

interface IRecipeDetailObject {
  product?: IOptionsTypeProduct | null
  masterProductId: string
  productMaterialCode: string
  productMaterialDescription: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  substitute: IRecipeSubtitute[]
}

interface IPackaging {
  productId: number
  unitOfMeasureName: string
}

type SubstituteRowHandle = ElementRef<typeof SubstituteRow>

type IProps = {
  dynamicRoute: string
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddRecipe: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* Refs */
  const substituteRowRef = useRef<SubstituteRowHandle[] | null[]>([])

  /* Variables */
  const FORM_DEFAULT_VALUES = useMemo(
    () => ({
      product: null,
      warehouse: null,
      isBackflush: null,
      yield: '',
      recipeDetail: [
        {
          qtyUnit: '',
          scrapFactor: '',
          unitOfMeasure: '',
          substitute: []
        }
      ]
    }),
    []
  )

  /* Mutations */
  const { mutate: mutation, isLoading: loadingSubmit } = useAddRecipe()

  /* States */
  const [selectedDeletePackaging, setSelectedDeletePackaging] = useState<ITypesDelete>({
    index: -99,
    productId: -99,
    uom: ''
  })
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [searchNonMaterialItemQueryString, setSearchNonMaterialItemQueryString] = useState('')
  const [searchMaterialItemQueryString, setSearchMaterialItemQueryString] = useState('')
  const [searchPackagingItemQueryString, setPackagingItemQueryString] = useState('')
  const [searchStockLocationQueryString, setSearchStockLocationQueryString] = useState('')
  const [optionsLocation, setOptionsLocation] = useState<IOptionsType[]>([])
  const [selectedOptionsPackagingIds, setSelectedOptionsPackagingIds] = useState<number[]>([])
  const [optionsProduct, setOptionsProduct] = useState<IOptionsTypeProduct[]>([])
  const [optionsProductMaterialPackaging, setOptionsProductMaterialPackaging] = useState<IOptionsTypeProduct[]>([])
  const [selectedProductMaterialIds, setSelectedProductMaterialIds] = useState<number[]>([])
  const [optionsPackaging, setOptionsPackaging] = useState<IPackaging[]>([])
  const [availableOptionsPackaging, setAvailableOptionsPackaging] = useState<IPackaging[]>([])
  const [selectedPackaging, setSelectedPackaging] = useState<IPackaging>({
    productId: 0,
    unitOfMeasureName: ''
  })

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const formObject = useForm<IFormInput>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const {
    control,
    register,
    setValue,
    handleSubmit,
    watch,
    getValues,
    reset,
    formState: { errors }
  } = formObject

  const selectedProduct = watch('product')

  const { fields, append, remove } = useFieldArray({
    name: 'recipeDetail',
    control
  })

  const {
    fields: fieldsPackaging,
    append: appendPackaging,
    remove: removePackaging
  } = useFieldArray({
    name: 'recipePackaging',
    control
  })

  /* Queries */
  const dataListStockLocation = useGetListStockLocation({ search: searchStockLocationQueryString })
  const { data: dataLocation, isSuccess: isSuccessLocation } = dataListStockLocation

  const dataListProductNotMaterial = useGetProductItem({
    search: searchNonMaterialItemQueryString,
    sites: selectedSite?.sitesCode,
    source: 'MANUFACTURED'
  })
  const { data: dataProduct, isSuccess: isSuccessProduct } = dataListProductNotMaterial

  const dataListProductMaterial = useGetProductItem({
    search: searchMaterialItemQueryString,
    sites: selectedSite?.sitesCode
  })
  const { data: dataProductMaterial, isSuccess: isSuccessProductMaterial } = dataListProductMaterial

  const dataListProductPackaging = useGetProductItem({
    isMenu: false,
    search: searchPackagingItemQueryString,
    sites: selectedSite?.sitesCode
  })
  const { data: dataProductPackaging, isSuccess: isSuccessProductPackaging } = dataListProductPackaging

  const dataUomConvertion = useGetPackaging(
    selectedProduct?.masterProductId ? selectedProduct.masterProductId.toString() : '0'
  )
  const { data: dataPackaging, isSuccess: isSuccesDataPackaging } = dataUomConvertion

  /* Functions */
  const onSearchStockLocation = debounce((search: string) => {
    setSearchStockLocationQueryString(search)
  }, 1000)

  const onSearchNonMaterialProduct = debounce((search: string) => {
    setSearchNonMaterialItemQueryString(search)
  }, 1000)

  const onSearchMaterialProduct = debounce((search: string) => {
    setSearchMaterialItemQueryString(search)
  }, 1000)

  const onSearchPackagingProduct = debounce((search: string) => {
    setPackagingItemQueryString(search)
  }, 1000)

  const toggleModalPackaging = useCallback(() => {
    setOpenModal(prev => !prev)
  }, [])

  const toggleModalPackagingDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const onSubmitFormData = useCallback(() => {
    appendPackaging({
      productId: selectedPackaging.productId,
      unitOfMeasureName: selectedPackaging.unitOfMeasureName,
      packagingDetail: [
        {
          masterProductId: '',
          productMaterialCode: '',
          productMaterialDescription: '',
          qtyUnit: '',
          scrapFactor: '',
          unitOfMeasure: '',
          substitute: []
        }
      ],
      warehouseTypeIds: [{ warehouse: null }]
    })
  }, [appendPackaging, selectedPackaging])

  const onSelectedPackaging = (value: IPackaging) => {
    setSelectedPackaging({ ...value } as IPackaging)
  }

  const onSelectedPackagingIds = (id: number) => {
    setSelectedOptionsPackagingIds(prev => [...prev, id])
  }

  const onRemoveSelectedPackagingIds = (id: number) => {
    setSelectedOptionsPackagingIds(prev => prev.filter(productId => productId !== id))
  }

  const onSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => [...prev, masterProductId])
  }

  const onRemoveSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => prev.filter(id => id !== masterProductId))
  }

  const onRemovePackaging = (index: number, productId: number) => {
    onRemoveSelectedPackagingIds(productId)
    removePackaging(index)
  }

  const onSelectedPackagingForDelete = (index: number, productId: number, uom: string) => {
    setSelectedDeletePackaging({ index: index, productId: productId, uom: uom })
  }

  const onRemovePackagingModal = () => {
    onRemoveSelectedPackagingIds(selectedDeletePackaging.productId)
    removePackaging(selectedDeletePackaging.index)
  }

  const onSubmit = (data: any) => {
    mutation(
      {
        masterProductId: data.product.masterProductId.toString(),
        deductWarehouseTypeId: data.warehouse.warehouseTypeId.toString(),
        isBackflush: data.isBackflush === 'true',
        yield: parseFloat(data.yield).toString(),
        recipeDetail: formatRecipeDetail(data.recipeDetail),
        recipePackaging: formatRecipePackaging(data.recipePackaging)
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/recipe`)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Recipe Successfully Added'
              })
            )
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  /* Effects */
  useEffect(() => {
    reset(FORM_DEFAULT_VALUES)
  }, [reset, FORM_DEFAULT_VALUES, selectedSite])

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccessLocation) {
      setOptionsLocation(
        dataLocation?.data?.data?.map(
          (warehouse: IOptionsType) =>
            ({
              warehouseTypeLocation: warehouse.warehouseTypeLocation,
              warehouseTypeName: warehouse.warehouseTypeName,
              warehouseTypeId: warehouse.warehouseTypeId
            }) as IOptionsType
        )
      )
    }
  }, [isSuccessLocation, dataLocation])

  useEffect(() => {
    if (isSuccessProductPackaging) {
      const data = dataProductPackaging?.data?.data?.map(
        (product: IOptionsTypeProduct) =>
          ({
            unitOfMeasure: product.unitOfMeasure,
            productType: product.productType,
            productName: product.productName,
            productCode: product.productCode,
            productId: product.productId,
            masterProductId: product.masterProductId,
            recipeUOM: product.recipeUOM
          }) as IOptionsTypeProduct
      )

      setOptionsProductMaterialPackaging([...data])
    }
  }, [isSuccessProductPackaging, dataProductPackaging])

  useEffect(() => {
    if (isSuccessProduct) {
      setOptionsProduct(
        dataProduct?.data?.data?.map(
          (product: IOptionsTypeProduct) =>
            ({
              unitOfMeasure: product.unitOfMeasure,
              productType: product.productType,
              productName: product.productName,
              productCode: product.productCode,
              productId: product.productId,
              masterProductId: product.masterProductId,
              recipeUOM: product.recipeUOM
            }) as IOptionsTypeProduct
        )
      )
    }
  }, [isSuccessProduct, dataProduct])

  useEffect(() => {
    if (isSuccesDataPackaging) {
      setOptionsPackaging(
        dataPackaging?.data?.data?.map(
          (pack: IPackaging) =>
            ({
              productId: pack.productId,
              unitOfMeasureName: pack.unitOfMeasureName
            }) as IPackaging
        )
      )
    }
  }, [dataPackaging?.data?.data, isSuccesDataPackaging])

  useEffect(() => {
    setAvailableOptionsPackaging(
      optionsPackaging.filter(option => !selectedOptionsPackagingIds.includes(option.productId))
    )
  }, [optionsPackaging, selectedOptionsPackagingIds])

  /* Variables */
  const availableOptionsProductMaterial = useMemo(() => {
    if (!isSuccessProductMaterial) return []

    const data = dataProductMaterial?.data?.data?.map(
      (product: IOptionsTypeProduct) =>
        ({
          unitOfMeasure: product.unitOfMeasure,
          productType: product.productType,
          productName: product.productName,
          productCode: product.productCode,
          productId: product.productId,
          masterProductId: product.masterProductId,
          recipeUOM: product.recipeUOM
        }) as IOptionsTypeProduct
    )

    return data.filter((option: IOptionsTypeProduct) => !selectedProductMaterialIds.includes(option.masterProductId))
  }, [dataProductMaterial, isSuccessProductMaterial, selectedProductMaterialIds])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add Recipe' titleTypographyProps={{ variant: 'h6' }} />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name='product'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      disablePortal
                      options={optionsProduct || []}
                      getOptionLabel={(options: IOptionsTypeProduct) => options.productCode || ''}
                      sx={{ width: '100%' }}
                      onChange={(_, value: any) => {
                        onChange(value)
                        if (value?.masterProductId) {
                          if (fieldValue?.masterProductId) {
                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                          }
                          onSelectedProductMaterial(value.masterProductId)
                        } else {
                          if (fieldValue?.masterProductId) {
                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                          }
                        }
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Item Code'
                          size='small'
                          label='Item Code'
                          error={Boolean(get(errors, 'product', null))}
                          helperText={get(errors, 'product', null) ? 'Item Code is required.' : ''}
                          onChange={e => onSearchNonMaterialProduct(e.target.value)}
                          onBlur={() => setSearchNonMaterialItemQueryString('')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name='product'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      disablePortal
                      options={optionsProduct || []}
                      getOptionLabel={(options: IOptionsTypeProduct) => options.productName || ''}
                      sx={{ width: '100%' }}
                      onChange={(_, value: any) => {
                        onChange(value)
                        if (value?.masterProductId) {
                          if (fieldValue?.masterProductId) {
                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                          }
                          onSelectedProductMaterial(value.masterProductId)
                        } else {
                          if (fieldValue?.masterProductId) {
                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                          }
                        }
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Item Name'
                          size='small'
                          label='Item Name'
                          error={Boolean(get(errors, 'product', null))}
                          helperText={get(errors, 'product', null) ? 'Product Name is required.' : ''}
                          onChange={e => onSearchNonMaterialProduct(e.target.value)}
                          onBlur={() => setSearchNonMaterialItemQueryString('')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name={`yield`}
                  defaultValue=''
                  rules={{
                    required: {
                      value: true,
                      message: 'This is required'
                    },
                    validate: (val?: string | number) => (val ? Number(val) > 0 : false)
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      label='Yield'
                      fullWidth
                      customInput={TextField}
                      allowNegative={false}
                      decimalScale={5}
                      onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                      error={!!errors?.yield}
                      helperText={
                        errors?.yield?.type === 'validate' ? 'Value must be greater than zero' : errors?.yield?.message
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='start'>{selectedProduct?.unitOfMeasure || ''}</InputAdornment>
                        )
                      }}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name='warehouse'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      disablePortal
                      options={optionsLocation || []}
                      isOptionEqualToValue={(option, value) => option.warehouseTypeId === value.warehouseTypeId}
                      onChange={(_, value: any) => onChange(value)}
                      getOptionLabel={(options: IOptionsType) => options.warehouseTypeName}
                      sx={{ width: '100%' }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Deduct Location'
                          size='small'
                          label='Deduct Location'
                          error={Boolean(get(errors, 'warehouse', null))}
                          helperText={get(errors, 'warehouse', null) ? 'Deduct Location is required.' : ''}
                          onChange={e => onSearchStockLocation(e.target.value)}
                          onBlur={() => setSearchStockLocationQueryString('')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Typography variant='body2'>Backflush</Typography>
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
                          {...register('isBackflush', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Yes'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          {...register('isBackflush', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='No'
                    />
                  </RadioGroup>
                  {errors.isBackflush && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      {get(errors, 'isBackflush.message', '')}
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h6'>Raw Material</Typography>
                <TableContainer component={Paper}>
                  <Table aria-label='collapsible table'>
                    <TableHead>
                      <TableRow>
                        <StyledTableCell>Material</StyledTableCell>
                        <StyledTableCell>Material Description</StyledTableCell>
                        <StyledTableCell>QTY</StyledTableCell>
                        <StyledTableCell>UOM</StyledTableCell>
                        <StyledTableCell>Scrap Factor</StyledTableCell>
                        <StyledTableCell style={{ width: 150 }} align='center'>
                          Subtitute
                        </StyledTableCell>
                        <StyledTableCell align='center'>Action</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {fields.map((field, index) => {
                        return (
                          <Fragment key={field.id}>
                            <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                              <TableCell component='th' scope='row' style={{ width: 250 }}>
                                <Controller
                                  control={control}
                                  defaultValue={null}
                                  name={`recipeDetail.${index}.product`}
                                  rules={{ required: true }}
                                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                                    <Autocomplete
                                      {...rest}
                                      value={fieldValue}
                                      id={`product-code-${index}`}
                                      disablePortal
                                      options={availableOptionsProductMaterial || []}
                                      getOptionLabel={(options: IOptionsTypeProduct) => options.productCode || ''}
                                      isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                                      sx={{ width: '100%' }}
                                      onChange={(_, value: any) => {
                                        setSearchMaterialItemQueryString('')
                                        onChange(value)
                                        setValue(`recipeDetail.${index}.masterProductId`, value?.masterProductId || '')
                                        setValue(`recipeDetail.${index}.unitOfMeasure`, value?.recipeUOM || '-')

                                        if (value?.masterProductId) {
                                          if (fieldValue?.masterProductId) {
                                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                                          }
                                          onSelectedProductMaterial(value.masterProductId)
                                        } else {
                                          if (fieldValue?.masterProductId) {
                                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                                          }
                                        }
                                      }}
                                      renderInput={params => (
                                        <TextField
                                          {...params}
                                          label='Material Code'
                                          className='form-control'
                                          placeholder='Enter Material Code'
                                          size='small'
                                          error={Boolean(get(errors, `recipeDetail.${index}.product`, ''))}
                                          onChange={e => onSearchMaterialProduct(e.target.value)}
                                          onBlur={() => setSearchMaterialItemQueryString('')}
                                        />
                                      )}
                                    />
                                  )}
                                />
                              </TableCell>
                              <TableCell align='left' style={{ width: 250 }}>
                                <Controller
                                  control={control}
                                  defaultValue={null}
                                  name={`recipeDetail.${index}.product`}
                                  rules={{ required: true }}
                                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                                    <Autocomplete
                                      {...rest}
                                      value={fieldValue}
                                      disablePortal
                                      id={`product-name-${index}`}
                                      options={availableOptionsProductMaterial || []}
                                      getOptionLabel={(options: IOptionsTypeProduct) => options.productName || ''}
                                      isOptionEqualToValue={(option, value) => option.productName === value.productName}
                                      sx={{ width: '100%' }}
                                      onChange={(_, value: any) => {
                                        setSearchMaterialItemQueryString('')
                                        onChange(value)
                                        setValue(`recipeDetail.${index}.masterProductId`, value?.masterProductId || '')
                                        setValue(`recipeDetail.${index}.unitOfMeasure`, value?.recipeUOM || '-')

                                        if (value?.masterProductId) {
                                          if (fieldValue?.masterProductId) {
                                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                                          }
                                          onSelectedProductMaterial(value.masterProductId)
                                        } else {
                                          if (fieldValue?.masterProductId) {
                                            onRemoveSelectedProductMaterial(fieldValue.masterProductId)
                                          }
                                        }
                                      }}
                                      renderInput={params => (
                                        <TextField
                                          {...params}
                                          className='form-control'
                                          placeholder='Enter Material Description'
                                          size='small'
                                          label='Material Description'
                                          error={Boolean(get(errors, `recipeDetail.${index}.product`, ''))}
                                          onChange={e => onSearchMaterialProduct(e.target.value)}
                                          onBlur={() => setSearchMaterialItemQueryString('')}
                                        />
                                      )}
                                    />
                                  )}
                                />
                              </TableCell>
                              <TableCell align='right'>
                                <Controller
                                  control={control}
                                  name={`recipeDetail.${index}.qtyUnit`}
                                  defaultValue=''
                                  rules={{
                                    required: {
                                      value: true,
                                      message: 'This is required'
                                    },
                                    validate: (val?: string | number) => (val ? Number(val) > 0 : false)
                                  }}
                                  render={({ field: { onChange, ...rest } }) => (
                                    <NumericFormat
                                      {...rest}
                                      label='Quantity'
                                      fullWidth
                                      customInput={TextField}
                                      placeholder='Enter Quantity'
                                      allowNegative={false}
                                      decimalScale={5}
                                      onValueChange={({ floatValue }) => onChange(floatValue ?? '')}
                                      error={!!errors?.recipeDetail?.[index]?.qtyUnit}
                                      helperText={
                                        errors?.recipeDetail?.[index]?.qtyUnit?.type === 'validate'
                                          ? 'Value must be greater than zero'
                                          : errors?.recipeDetail?.[index]?.qtyUnit?.message
                                      }
                                    />
                                  )}
                                />
                              </TableCell>
                              <TableCell align='right'>
                                <Controller
                                  control={control}
                                  name={`recipeDetail.${index}.unitOfMeasure`}
                                  defaultValue=''
                                  render={({ field }) => (
                                    <TextField
                                      {...field}
                                      size='small'
                                      label='UOM'
                                      disabled
                                      className='form-control'
                                      placeholder='Enter UOM'
                                      fullWidth
                                    />
                                  )}
                                />
                              </TableCell>
                              <TableCell align='right'>
                                <TextField
                                  size='small'
                                  label='Scrap Factor'
                                  className='form-control'
                                  placeholder='Enter Scrap Factor'
                                  fullWidth
                                  {...register(`recipeDetail.${index}.scrapFactor`, {
                                    required: true,
                                    validate: { max: value => Number(value) < 1 }
                                  })}
                                  type='text'
                                  inputProps={{ min: 0, step: 'any' }}
                                  onKeyPress={event => {
                                    if (!/^[0-9|\.]+$/.test(event.key)) {
                                      event.preventDefault()
                                    }
                                  }}
                                  error={Boolean(get(errors, `recipeDetail.${index}.scrapFactor`, ''))}
                                />
                              </TableCell>
                              <TableCell align='center'>
                                <IconButton
                                  size='small'
                                  onClick={() => substituteRowRef?.current[index]?.appendRow?.()}
                                >
                                  <Add />
                                </IconButton>
                              </TableCell>
                              <TableCell>
                                <IconButton
                                  size='small'
                                  onClick={() => {
                                    const masterProductId = getValues().recipeDetail[index]?.product?.masterProductId
                                    if (masterProductId) {
                                      onRemoveSelectedProductMaterial(masterProductId)
                                    }
                                    if (fields.length === 1) {
                                      return reset(formValues => ({
                                        ...formValues,
                                        recipeDetail: [
                                          {
                                            qtyUnit: '',
                                            scrapFactor: '',
                                            unitOfMeasure: '',
                                            substitute: [],
                                            masterProductId: '',
                                            productMaterialCode: '',
                                            productMaterialDescription: '',
                                            product: null
                                          }
                                        ]
                                      }))
                                    }
                                    remove(index)
                                  }}
                                >
                                  <DeleteOutlineOutlined />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                            <SubstituteRow
                              nameUsefield={`recipeDetail.${index}.substitute`}
                              ref={el => (substituteRowRef.current[index] = el)}
                              nestIndex={index}
                              optionsProductMaterial={availableOptionsProductMaterial}
                              onChangeMaterial={e => onSearchMaterialProduct(e.target.value)}
                              onBlurMaterial={() => setSearchMaterialItemQueryString('')}
                              {...{
                                control,
                                register,
                                setValue,
                                getValues,
                                onSelectedProductMaterial,
                                onRemoveSelectedProductMaterial
                              }}
                            />
                          </Fragment>
                        )
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 3 }}>
                  <Button
                    size='large'
                    type='button'
                    color='secondary'
                    variant='outlined'
                    startIcon={<Add />}
                    onClick={() => {
                      append({
                        masterProductId: '',
                        productMaterialCode: '',
                        productMaterialDescription: '',
                        qtyUnit: '',
                        scrapFactor: '',
                        unitOfMeasure: '',
                        substitute: []
                      })
                    }}
                  >
                    Add More
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
              <Grid item xs={12}>
                <Typography variant='h6'>Packaging</Typography>
              </Grid>
              <FormProvider {...formObject}>
                {fieldsPackaging.length > 0 &&
                  fieldsPackaging?.map((packSection, i) => {
                    return (
                      <Packaging
                        key={packSection.id}
                        index={i}
                        toggle={toggleModalPackagingDelete}
                        onSelectedPackagingForDelete={onSelectedPackagingForDelete}
                        removePackaging={onRemovePackaging}
                        optionsLocation={optionsLocation}
                        onChangeStockLocation={e => onSearchStockLocation(e.target.value)}
                        onBlurStockLocation={() => setSearchStockLocationQueryString('')}
                        materialProductOptions={optionsProductMaterialPackaging}
                        onChangeMaterial={e => onSearchPackagingProduct(e.target.value)}
                        onBlurMaterial={() => setPackagingItemQueryString('')}
                      />
                    )
                  })}
              </FormProvider>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center' }}>
                  <Button
                    size='large'
                    type='button'
                    color='secondary'
                    variant='outlined'
                    startIcon={<Add />}
                    onClick={() => {
                      setOpenModal(true)
                    }}
                  >
                    Select Packaging
                  </Button>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                  <LoadingButton
                    size='large'
                    color='secondary'
                    variant='outlined'
                    loading={isNavigatingBack}
                    onClick={() => {
                      router.push('/wms/recipe')
                      setIsNavigatingBack(true)
                    }}
                    disabled={loadingSubmit}
                  >
                    Cancel
                  </LoadingButton>
                  <LoadingButton loading={loadingSubmit} size='large' type='submit' variant='contained'>
                    Submit
                  </LoadingButton>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <ModalSelectPackaging
                  onSelectedPackagingIds={onSelectedPackagingIds}
                  onRemoveSelectedPackagingIds={onRemoveSelectedPackagingIds}
                  packaging={selectedPackaging}
                  onSelectedPackaging={onSelectedPackaging}
                  optionsPackaging={availableOptionsPackaging}
                  openModal={openModal}
                  toggle={toggleModalPackaging}
                  setFormData={onSubmitFormData}
                />
                <ModalDeletePackaging
                  selectedProduct={selectedDeletePackaging}
                  deleteData={onRemovePackagingModal}
                  toggle={toggleModalPackagingDelete}
                  openModal={openModalDelete}
                />
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default AddRecipe
