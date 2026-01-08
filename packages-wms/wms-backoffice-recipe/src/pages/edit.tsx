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
  Radio,
  RadioGroup,
  Typography,
  IconButton,
  Paper,
  TableContainer,
  Table,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Divider,
  Breadcrumbs,
  Stack,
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
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { formatRecipeDetail, formatRecipePackaging } from 'src/helpers'
import { useForm, Controller, useFieldArray, FormProvider } from 'react-hook-form'
import { SubstituteRow, ModalSelectPackaging, Packaging, ModalDeletePackaging } from 'src/components'
import {
  useGetDetailRecipe,
  useGetListStockLocation,
  useGetProductItem,
  useGetPackaging,
  useUpdateRecipe
} from 'src/hooks'

/* Type Imports */
import type { IListSite, IListStockLocation, ITypesDelete } from 'src/types'

type IProps = {
  recipeProductId: string
}
interface IFormInput {
  dedicatedLoc?: IOptionsType
  isBackflush: boolean
  masterProductId: number
  productCode: string
  productName: string
  deductWarehouseTypeId: number
  deductWarehouseTypeName: string
  yield: number
  yieldUom: string
  recipeDetail: IRecipeDetailObject[]
  recipePackaging: IRecipePackaging[]
}

interface IRecipePackaging {
  productId: number
  unitOfMeasureName: string
  warehouseTypeIds: { warehouse: IListStockLocation | null }[]
  packagingDetail: IRecipeDetailObject[]
}

interface IRecipeSubtitute {
  product?: IOptionsTypeProduct | null
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  seq: number
}

interface IRecipeDetailObject {
  product?: IOptionsTypeProduct | null
  masterProductId: number
  productCode: string
  productName: string
  qtyUnit: string
  unitOfMeasure: string
  scrapFactor: string
  substitute: IRecipeSubtitute[]
}

interface IOptionsTypeProduct {
  productId: number
  productCode: string
  productName: string
  productType: string
  qtyUnit: number
  unitOfMeasure: string
  masterProductId: number
  recipeUOM: string
}
interface IOptionsType {
  warehouseTypeId: number
  warehouseTypeName: string
  warehouseTypeLocation: string
}
interface IPackaging {
  productId: number
  unitOfMeasureName: string
}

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
    Edit Recipe
  </Typography>
]

type SubstituteRowHandle = ElementRef<typeof SubstituteRow>

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const EditRecipe: React.FC<IProps> = props => {
  const { recipeProductId } = props

  /* Refs */
  const substituteRowRef = useRef<SubstituteRowHandle[] | null[]>([])

  /* Mutations */
  const { mutate: mutation, isLoading: loadingUpdate } = useUpdateRecipe({ recipeProductId })

  /* States */
  const [selectedDeletePackaging, setSelectedDeletePackaging] = useState<ITypesDelete>({
    index: -99,
    productId: -99,
    uom: ''
  })
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [searchMaterialItemQueryString, setSearchMaterialItemQueryString] = useState('')
  const [searchPackagingItemQueryString, setPackagingItemQueryString] = useState('')
  const [searchStockLocationQueryString, setSearchStockLocationQueryString] = useState('')
  const [optionsLocation, setOptionsLocation] = useState<IOptionsType[]>([])
  const [optionsProductMaterialPackaging, setOptionsProductMaterialPackaging] = useState<IOptionsTypeProduct[]>([])
  const [selectedProductMaterialIds, setSelectedProductMaterialIds] = useState<number[]>([])
  const [optionsPackaging, setOptionsPackaging] = useState<IPackaging[]>([])
  const [availableOptionsPackaging, setAvailableOptionsPackaging] = useState<IPackaging[]>([])
  const [selectedPackaging, setSelectedPackaging] = useState<IPackaging>({
    productId: 0,
    unitOfMeasureName: ''
  })
  const [selectedOptionsPackagingIds, setSelectedOptionsPackagingIds] = useState<number[]>([])

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const formObject = useForm<IFormInput>({
    defaultValues: {
      dedicatedLoc: {
        warehouseTypeId: undefined,
        warehouseTypeLocation: undefined,
        warehouseTypeName: undefined
      }
    }
  })

  const {
    getValues,
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = formObject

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
  const dataDetailRecipe = useGetDetailRecipe({ recipeProductId })
  const { data: detailRecipe, isSuccess: isGetDetailRecipeSuccess } = dataDetailRecipe

  const dataListStockLocation = useGetListStockLocation({ search: searchStockLocationQueryString })
  const { data: dataLocation, isSuccess: isSuccessLocation } = dataListStockLocation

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
    isGetDetailRecipeSuccess ? dataDetailRecipe.data.data.data.masterProductId.toString() : '0'
  )
  const { data: dataPackaging, isSuccess: isSuccesDataPackaging } = dataUomConvertion

  /* Functions */
  const onSearchStockLocation = debounce((search: string) => {
    setSearchStockLocationQueryString(search)
  }, 1000)

  const onSearchMaterialProduct = debounce((search: string) => {
    setSearchMaterialItemQueryString(search)
  }, 1000)

  const onSearchPackagingProduct = debounce((search: string) => {
    setPackagingItemQueryString(search)
  }, 1000)

  const toggleModalPackaging = useCallback(() => {
    setOpenModal(!openModal)
  }, [openModal])

  const toggleModalPackagingDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const onSelectedPackaging = (value: IPackaging) => {
    setSelectedPackaging({ ...value } as IPackaging)
  }

  const onSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => [...prev, masterProductId])
  }

  const onRemoveSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => prev.filter(id => id !== masterProductId))
  }

  const onSelectedPackagingIds = (id: number) => {
    setSelectedOptionsPackagingIds(prev => [...prev, id])
  }

  const onRemoveSelectedPackagingIds = (id: number) => {
    setSelectedOptionsPackagingIds(prev => prev.filter(productId => productId !== id))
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
    toggleModalPackagingDelete()
  }

  const onSubmit = (data: any) => {
    mutation(
      {
        masterProductId: data.masterProductId.toString(),
        deductWarehouseTypeId: data.dedicatedLoc.warehouseTypeId.toString(),
        isBackflush: data.isBackflush,
        yield: data.yield,
        recipeDetail: formatRecipeDetail(data.recipeDetail),
        recipePackaging: formatRecipePackaging(data.recipePackaging)
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/recipe`)
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Recipe Successfully Edited'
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

  const onSubmitFormData = useCallback(() => {
    appendPackaging({
      productId: selectedPackaging.productId,
      unitOfMeasureName: selectedPackaging.unitOfMeasureName,
      packagingDetail: [
        {
          masterProductId: 0,
          productCode: '',
          productName: '',
          qtyUnit: '',
          scrapFactor: '',
          unitOfMeasure: '',
          substitute: []
        }
      ],
      warehouseTypeIds: [{ warehouse: null }]
    })
    toggleModalPackaging()
  }, [appendPackaging, toggleModalPackaging, selectedPackaging])

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isGetDetailRecipeSuccess) {
      let res = detailRecipe?.data?.data
      setValue('masterProductId', res.masterProductId)
      setValue('productCode', res.productCode)
      setValue('productName', res.productName)
      setValue('yield', res.yield)
      setValue('yieldUom', res.yieldUom)
      setValue('isBackflush', res.isBackflush)
      setValue('dedicatedLoc', {
        warehouseTypeId: res.deductWarehouseTypeId,
        warehouseTypeLocation: res.deductWarehouseTypeName,
        warehouseTypeName: res.deductWarehouseTypeName
      })
      setValue('recipeDetail', res.recipeDetail)
      const selectedMasterProductIds: number[] = []
      selectedMasterProductIds.push(res.masterProductId)
      for (let index = 0; index < res.recipeDetail.length; index++) {
        let recipeDetail = res.recipeDetail[index]
        selectedMasterProductIds.push(recipeDetail.masterProductId)
        setValue(`recipeDetail.${index}`, {
          product: {
            masterProductId: recipeDetail.masterProductId,
            productCode: recipeDetail.productCode,
            productName: recipeDetail.productName,
            qtyUnit: Number(recipeDetail.qtyUnit),
            unitOfMeasure: recipeDetail.recipeUOM || '-',
            productId: recipeDetail.masterProductId,
            productType: recipeDetail.productName,
            recipeUOM: recipeDetail.recipeUOM
          },
          masterProductId: recipeDetail.masterProductId,
          productName: recipeDetail.productName,
          productCode: recipeDetail.productCode,
          qtyUnit: recipeDetail.qtyUnit,
          unitOfMeasure: recipeDetail.recipeUOM || '-',
          scrapFactor: recipeDetail.scrapFactor,
          substitute: recipeDetail.substitute
        })
        for (let subs = 0; subs < res.recipeDetail[index].substitute.length; subs++) {
          let substituteRecipeDetail = res.recipeDetail[index].substitute[subs]
          selectedMasterProductIds.push(substituteRecipeDetail.masterProductId)
          setValue(`recipeDetail.${index}.substitute.${subs}`, {
            product: {
              masterProductId: substituteRecipeDetail.masterProductId,
              productCode: substituteRecipeDetail.productCode,
              productName: substituteRecipeDetail.productName,
              qtyUnit: Number(substituteRecipeDetail.qtyUnit),
              unitOfMeasure: substituteRecipeDetail.recipeUOM,
              productId: substituteRecipeDetail.masterProductId,
              productType: substituteRecipeDetail.productName,
              recipeUOM: substituteRecipeDetail.recipeUOM
            },
            masterProductId: substituteRecipeDetail.masterProductId,
            productCode: substituteRecipeDetail.productCode,
            productName: substituteRecipeDetail.productName,
            qtyUnit: substituteRecipeDetail.qtyUnit,
            unitOfMeasure: substituteRecipeDetail.recipeUOM,
            scrapFactor: substituteRecipeDetail.scrapFactor,
            seq: substituteRecipeDetail.seq
          })
        }
      }

      setValue('recipePackaging', res.recipePackaging)
      const tempArrProdId: number[] = []
      res.recipePackaging.forEach((recipePackage, index) => {
        setValue(
          `recipePackaging.${index}.warehouseTypeIds`,
          recipePackage.warehouseTypes.map(warehouse => ({
            warehouse: {
              warehouseTypeId: warehouse.warehouseTypeId,
              warehouseTypeName: warehouse.warehouseTypeName
            } as IListStockLocation
          }))
        )
        tempArrProdId.push(recipePackage.productId)
      })
      setSelectedOptionsPackagingIds(tempArrProdId)
      for (let idxRecipe = 0; idxRecipe < res.recipePackaging.length; idxRecipe++) {
        let recipePackagingDetail = res.recipePackaging[idxRecipe]
        for (let idxPack = 0; idxPack < recipePackagingDetail.packagingDetail?.length || 0; idxPack++) {
          let resPackagingDetail = recipePackagingDetail.packagingDetail[idxPack]
          setValue(`recipePackaging.${idxRecipe}.packagingDetail.${idxPack}`, {
            product: {
              masterProductId: resPackagingDetail.masterProductId,
              productCode: resPackagingDetail.productCode,
              productName: resPackagingDetail.productName,
              qtyUnit: Number(resPackagingDetail.qty),
              unitOfMeasure: resPackagingDetail.recipeUOM || '-',
              productId: resPackagingDetail.masterProductId,
              productType: resPackagingDetail.productName,
              recipeUOM: resPackagingDetail.unitOfMeasure
            },
            masterProductId: resPackagingDetail.masterProductId,
            productName: resPackagingDetail.productName,
            productCode: resPackagingDetail.productCode,
            qtyUnit: resPackagingDetail.qty,
            unitOfMeasure: resPackagingDetail.recipeUOM || '-',
            scrapFactor: resPackagingDetail.scrapFactor,
            substitute: resPackagingDetail.substitute
          })
          for (let idxSubs = 0; idxSubs < resPackagingDetail.substitute.length; idxSubs++) {
            let resSubs = resPackagingDetail.substitute[idxSubs]
            setValue(`recipePackaging.${idxRecipe}.packagingDetail.${idxPack}.substitute.${idxSubs}`, {
              product: {
                masterProductId: resSubs.masterProductId,
                productCode: resSubs.productCode,
                productName: resSubs.productName,
                qtyUnit: Number(resSubs.qty),
                unitOfMeasure: resSubs.recipeUOM,
                productId: resSubs.masterProductId,
                productType: resSubs.productName,
                recipeUOM: resSubs.unitOfMeasure
              },
              masterProductId: resSubs.masterProductId,
              productCode: resSubs.productCode,
              productName: resSubs.productName,
              qtyUnit: resSubs.qty,
              unitOfMeasure: resSubs.recipeUOM,
              scrapFactor: resSubs.scrapFactor,
              seq: resSubs.seq
            })
          }
        }
      }

      setSelectedProductMaterialIds(selectedMasterProductIds)
    }
  }, [detailRecipe?.data?.data, isGetDetailRecipeSuccess, setValue])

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
            masterProductId: product.masterProductId,
            recipeUOM: product.recipeUOM
          }) as IOptionsTypeProduct
      )

      setOptionsProductMaterialPackaging([...data])
    }
  }, [isSuccessProductPackaging, dataProductPackaging])

  useEffect(() => {
    setAvailableOptionsPackaging(
      optionsPackaging.filter(option => !selectedOptionsPackagingIds.includes(option.productId))
    )
  }, [optionsPackaging, selectedOptionsPackagingIds])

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
  }, [isSuccesDataPackaging, dataPackaging])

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
          recipeUOM: product.recipeUOM,
          masterProductId: product.masterProductId
        }) as IOptionsTypeProduct
    )

    return data.filter((option: IOptionsTypeProduct) => !selectedProductMaterialIds.includes(option.masterProductId))
  }, [dataProductMaterial, isSuccessProductMaterial, selectedProductMaterialIds])

  if (!isGetDetailRecipeSuccess) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit Recipe' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Product Code'
                  fullWidth
                  id='outlined-search'
                  {...register('productCode', {
                    required: 'This is required'
                  })}
                  disabled
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Product Code'
                  fullWidth
                  id='outlined-search'
                  {...register('productName', {
                    required: 'This is required'
                  })}
                  disabled
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  size='small'
                  label='Yield'
                  className='form-control'
                  placeholder='Enter Yield'
                  fullWidth
                  {...register('yield', {
                    required: 'Yield Name is required.',
                    validate: {
                      min: value => Number(value) > 0
                    }
                  })}
                  inputProps={{ step: 'any' }}
                  onKeyPress={event => {
                    if (!/^[0-9|\.]+$/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  error={Boolean(get(errors, 'yield.message', ''))}
                  helperText={get(errors, 'yield.message', '')}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='start'>{detailRecipe?.data?.data?.yieldUom || ''}</InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={control}
                  name={'dedicatedLoc'}
                  rules={{ required: 'Dedicated Location is required' }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      value={fieldValue}
                      disablePortal
                      id={'deduct-location'}
                      options={optionsLocation || []}
                      getOptionLabel={(options: IOptionsType) => options.warehouseTypeName || ''}
                      isOptionEqualToValue={(option, value) => option.warehouseTypeName === value.warehouseTypeName}
                      sx={{ width: '100%' }}
                      onChange={(_, value: any) => {
                        onChange(value)
                        setValue('dedicatedLoc', {
                          warehouseTypeId: value?.warehouseTypeId,
                          warehouseTypeLocation: value?.warehouseTypeName,
                          warehouseTypeName: value?.warehouseTypeName
                        })
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Deduct Location'
                          size='small'
                          label='Deduct Location'
                          error={Boolean(get(errors, 'dedicatedLoc.message', null))}
                          helperText={errors.dedicatedLoc?.message}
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
                  <Controller
                    control={control}
                    name='isBackflush'
                    defaultValue={detailRecipe?.data?.data?.isBackflush}
                    render={({ field }) => (
                      <RadioGroup {...field}>
                        <Box sx={{ display: 'flex' }}>
                          <FormControlLabel value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel value={false} control={<Radio />} label='No' />
                        </Box>
                      </RadioGroup>
                    )}
                  />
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
                                        onChange(value)
                                        setValue(`recipeDetail.${index}.masterProductId`, value?.masterProductId || '')
                                        setValue(`recipeDetail.${index}.unitOfMeasure`, value?.recipeUOM || '-')

                                        if (value?.masterProductId) {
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
                                        onChange(value)
                                        setValue(`recipeDetail.${index}.masterProductId`, value?.masterProductId || '')
                                        setValue(`recipeDetail.${index}.unitOfMeasure`, value?.recipeUOM || '-')

                                        if (value?.masterProductId) {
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
                                <TextField
                                  size='small'
                                  label='Quantity'
                                  className='form-control'
                                  placeholder='Enter Quantity'
                                  fullWidth
                                  {...register(`recipeDetail.${index}.qtyUnit`, {
                                    required: true,
                                    validate: {
                                      min: value => Number(value) > 0
                                    }
                                  })}
                                  type='text'
                                  inputProps={{ step: 'any' }}
                                  onKeyPress={event => {
                                    if (!/^[0-9|\.]+$/.test(event.key)) {
                                      event.preventDefault()
                                    }
                                  }}
                                  error={Boolean(get(errors, `recipeDetail.${index}.qtyUnit`, ''))}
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
                        masterProductId: 0,
                        productCode: '',
                        productName: '',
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
                    const selectedMaterialMasterProductIds: number[] = []

                    packSection.packagingDetail?.forEach(packaging => {
                      selectedMaterialMasterProductIds.push(packaging.masterProductId)
                      if (packaging.substitute.length) {
                        packaging.substitute.forEach(material =>
                          selectedMaterialMasterProductIds.push(material.masterProductId)
                        )
                      }
                    })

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
                        selectedMaterialMasterProductIds={selectedMaterialMasterProductIds}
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
                      router.push(`/wms/recipe`)
                      setIsNavigatingBack(true)
                    }}
                    disabled={loadingUpdate}
                  >
                    Cancel
                  </LoadingButton>
                  <LoadingButton loading={loadingUpdate} size='large' type='submit' variant='contained'>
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

export default EditRecipe
