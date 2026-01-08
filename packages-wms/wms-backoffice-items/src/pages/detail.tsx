// ** React Imports
import React, { Fragment, FC, useState, useEffect } from 'react'

// ** MUI Imports
import {
  Step,
  Stepper,
  StepLabel,
  Button,
  Grid,
  TextField,
  Card,
  CardHeader,
  Box,
  CardContent,
  Autocomplete,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  Typography,
  IconButton,
  Divider,
  Stack,
  Switch,
  InputAdornment,
  FormLabel,
  Checkbox,
  debounce
} from '@mui/material'

// ** Third Party Imports
// import toast from 'react-hot-toast'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import { get } from 'lodash'
import _ from 'lodash'

// ** Icons Imports
import { SwapHorizOutlined } from '@mui/icons-material'

// ** Custom Components Imports

// ** Styled Components
import useGetOptionProduct from 'src/hooks/useGetOptionProduct'
import useGetOptionUOM from 'src/hooks/useGetOptionUOM'
import useGetAllOptionUOM from 'src/hooks/useGetAllOptionUOM'
import { useAddItems } from 'src/hooks'
import { useRouter } from 'next/router'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { Add, Delete } from '@mui/icons-material'
import {
  IFormInput,
  IOptionsTypeProductCode,
  IOptionsTypeUOM,
  IProductTempSubmitStep1,
  IFormInputUOM,
  IProductTempSubmitStep2,
  IFormInputUOMStep3,
  IProductTempSubmitStep3,
  IPropsListUOMResponseLv1,
  IPropsListUOMResponseLv2,
  MasterProduct,
  IFormInputStep4,
  TransferUOM,
  PurchasedUOM,
  IPropsListUOM,
  IPayloadTempSubmitUpdateStep1
} from 'src/types'

import useSubmitGetDetailTemp from '../hooks/useSubmitGetDetailTemp'

interface State {
  name: string
}

const steps = [
  {
    title: 'Product Detail'
  },
  {
    title: 'UOM Conversion'
  },
  {
    title: 'UOM Conversion Level 2'
  },
  {
    title: 'UOM Function'
  }
]
const arrSource = [
  {
    id: 'purchased',
    value: 'PURCHASED'
  },
  {
    id: 'manufactured',
    value: 'MANUFACTURED'
  }
]

const arrMaterialStatus = [
  {
    id: 'Active',
    value: true
  },
  {
    id: 'Inactive',
    value: false
  }
]

type IProps = {
  itemId: string
}

const DetailItems: FC<IProps> = props => {
  const { itemId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Mutation
  const mutationGetDetail = useSubmitGetDetailTemp()

  // ** States
  // Step 1
  const [activeStep, setActiveStep] = useState<number>(0)
  const [queryProduct, setQueryProduct] = useState('')

  const [optionProduct, setOptionProduct] = useState<IOptionsTypeProductCode[]>([])
  const dataListOptionProduct = useGetOptionProduct(queryProduct)
  const { data: dataOptionProduct, isSuccess: isSuccessOptionProduct } = dataListOptionProduct

  const [optionUOM, setOptionUOM] = useState<IOptionsTypeUOM[]>([])
  const dataListOptionUOM = useGetOptionUOM('isBaseUOM=true&')
  const { data: dataOptionUOM, isSuccess: isSuccessOptionUOM } = dataListOptionUOM

  const [optionAllUOM, setOptionAllUOM] = useState<IOptionsTypeUOM[]>([])
  const dataListAllOptionUOM = useGetAllOptionUOM('')
  const { data: dataAllOptionUOM, isSuccess: isSuccessAllOptionUOM } = dataListAllOptionUOM

  const [optionUOMLv1, setOptionUOMLv1] = useState<IOptionsTypeUOM[]>([])

  const [selectedSource, setSelectedSource] = useState('')
  const [selectedMenu, setSelectedMenu] = useState('')

  const [tempUUID, setTempUUID] = useState('')

  const [masterData, setMasterData] = useState<MasterProduct>() || []

  const [formInput, setFormInput] = useState<IFormInput>() || []

  const [isTransferUOMList, setIsTransferUOMList] = useState(
    masterData?.transferUOMList?.map((field: TransferUOM) => field.isTransferUOM || false) || []
  )
  const [isPurchasedUOMList, setIsPurchasedUOMList] = useState(
    masterData?.purchasedUOMList?.map((field: PurchasedUOM) => field.isPurchasedUOM || false) || []
  )

  const onSearchProduct = debounce((search: string) => setQueryProduct(search), 1000)

  let dataStep2: IFormInputUOM = {
    listUOMLv1: []
  }

  let dataStep3: IFormInputUOMStep3 = {
    listUOMLv2: []
  }

  let dataStep4: IFormInputStep4 = {
    recipeUOM: {
      unitOfMeasureId: '',
      unitOfMeasureName: '',
      unitOfMeasureValue: '',
      isBaseUOM: false
    },
    reportUOM: {
      unitOfMeasureId: '',
      unitOfMeasureName: '',
      unitOfMeasureValue: '',
      isBaseUOM: false
    },
    purchasedUOMList: [],
    transferUOMList: [],
    recipeUOMId: '',
    reportUOMId: ''
  }

  const [uomStep1, setUomStep1] = useState('')

  useEffect(() => {
    mutationGetDetail.mutate(itemId, {
      onSuccess(responseGetDetail) {
        if (responseGetDetail) {
          setMasterData(responseGetDetail.data)
          console.log(responseGetDetail)
          const a: IFormInput = mapMasterProductToFormInput(responseGetDetail.data)
          const mapAndSetValues = (data: IFormInput) => {
            ;(Object.keys(data) as Array<keyof IFormInput>).forEach(key => {
              setValue(key, data[key])
            })
          }
          mapAndSetValues(a)
        }
      },
      onError(err: any) {
        console.log('err>>response>>submit', err)
        // toast.error(err)
      }
    })
  }, [])

  useEffect(() => {
    if (isSuccessOptionProduct) {
      setOptionProduct(
        dataOptionProduct?.data?.data?.map(
          (productOpt: IOptionsTypeProductCode) => productOpt as IOptionsTypeProductCode
        )
      )
    }

    if (isSuccessOptionUOM) {
      setOptionUOM(dataOptionUOM?.data?.data?.map((optionUOM: IOptionsTypeUOM) => optionUOM as IOptionsTypeUOM) || [])
    }

    if (isSuccessAllOptionUOM) {
      setOptionAllUOM(
        dataAllOptionUOM?.data?.data?.map((optionAllUOM: IOptionsTypeUOM) => (optionAllUOM as IOptionsTypeUOM) || [])
      )
    }
  }, [isSuccessOptionProduct, isSuccessOptionUOM, isSuccessAllOptionUOM])

  // ** Hooks
  const {
    control: productDetailControl,
    register,
    setValue,
    handleSubmit,
    getValues,
    formState: { errors: productDetailErrors }
  } = useForm<IFormInput>({
    defaultValues: {}
  })

  // ** Functions
  function mapProductData(data: IFormInput): IProductTempSubmitStep1 {
    return {
      masterProductTempId: tempUUID, // Add logic to generate or fetch masterProductTempId
      masterProductCodeId: data.product.masterProductCodeId,
      productName: data.description,
      productCode: data.itemCode,
      baseUnitOfMeasureId: data.uom.unitOfMeasureId,
      source: data.source.value,
      isActive: data.isActive.value,
      pOToleranceOver: parseFloat(data.poToleranceOver),
      taxable: data?.taxable || false,
      isDailyCycleCount: data.isDailyCycleCount,
      shelfLife: data.shelfLife,
      isHasExpiredDate: data.isHasExpiredDate,
      isMenu: data.isMenu,
      externalId: data?.externalId || ''
    }
  }

  function mapMasterProductToFormInput(masterProduct: MasterProduct): IFormInput {
    const formInput: IFormInput = {
      itemCode: masterProduct.productCode, // Ubah sesuai kebutuhan Anda
      product: {
        masterProductCodeId: masterProduct.masterProductCodeId,
        code: masterProduct.masterProductCode,
        description: masterProduct.productName
      },
      uom: {
        unitOfMeasureId: masterProduct.baseUnitOfMeasureId,
        unitOfMeasureName: masterProduct.baseUnitOfMeasureValue,
        unitOfMeasureValue: masterProduct.baseUnitOfMeasureValue,
        isBaseUOM: true // Sesuaikan sesuai kebutuhan Anda
      },
      source: {
        id: masterProduct.source.toLowerCase(),
        value: masterProduct.source
      },
      poToleranceOver: masterProduct.pOToleranceOver.toString(),
      description: masterProduct.productName,
      isConversion: true, // Sesuaikan sesuai kebutuhan Anda
      isDailyCycleCount: masterProduct.isDailyCycleCount,
      isActive: {
        id: masterProduct.isActive ? 'Active' : 'Inactive', // Sesuaikan sesuai kebutuhan Anda
        value: masterProduct.isActive
      },
      isHasExpiredDate: masterProduct.isHasExpiredDate.toString(),
      shelfLife: masterProduct.shelfLife.toString(),
      isMenu: masterProduct.isMenu,
      taxable: masterProduct.taxable,
      externalId: masterProduct?.externalId?.toString() || ''
    }

    return formInput
  }

  const mappingUOMList = async (data: any) => {
    let listUom: any = []
    let listUomLv1: any = []
    await data.productLevelOneList.map((x: IPropsListUOMResponseLv1) => {
      listUom.push({
        productTempId: x.productTempId,
        uomConversion: {
          unitOfMeasureId: x.uOMConversionId,
          unitOfMeasureName: x.uOMConversionValue,
          unitOfMeasureValue: x.uOMConversionValue,
          isBaseUOM: x.isConversion
        },
        uom: {
          unitOfMeasureId: x.unitOfMeasureId,
          unitOfMeasureName: x.unitOfMeasureValue,
          unitOfMeasureValue: x.unitOfMeasureValue,
          isBaseUOM: x.isConversion
        },
        conversion: x.conversionValue,
        isConversion: x.isConversion,
        isActive: x.isActive,
        isDeletable: x.isDeletable
      })

      if (x.isActive) {
        listUomLv1.push({
          unitOfMeasureId: x.uOMConversionId,
          unitOfMeasureName: x.uOMConversionValue,
          unitOfMeasureValue: x.uOMConversionValue,
          isBaseUOM: x.isConversion
        })
      }
    })

    setOptionUOMLv1(listUomLv1.map((opt: IOptionsTypeUOM) => (opt as IOptionsTypeUOM) || []))
    UOMLv1SetValue('listUOMLv1', listUom)
  }

  const mappingUOMListLv2 = async (data: any) => {
    let listUom: any = []
    data.productLevelTwoList.map((x: IPropsListUOMResponseLv2) => {
      listUom.push({
        productTempId: x.productTempId,
        uomConversion: {
          unitOfMeasureId: x.uOMConversionId,
          unitOfMeasureName: x.uOMConversionValue,
          unitOfMeasureValue: x.uOMConversionValue,
          isBaseUOM: x.isConversion
        },
        uom: {
          unitOfMeasureId: x.unitOfMeasureId,
          unitOfMeasureName: x.unitOfMeasureValue,
          unitOfMeasureValue: x.unitOfMeasureValue,
          isBaseUOM: x.isConversion
        },
        conversion: x.conversionValue,
        isConversion: x.isConversion,
        isActive: x.isActive,
        isDeletable: x.isDeletable,
        isActivable: x.isActivable
      })
    })

    UOMStep3SetValue('listUOMLv2', listUom)
  }

  const mappingUOMFunction = async (data: any) => {
    console.log('data', data)
    UOMFunctionSetValue('purchasedUOMList', data.purchasedUOMList)
    UOMFunctionSetValue('transferUOMList', data.transferUOMList)
    UOMFunctionSetValue('recipeUOM', data.recipeUOM)
    UOMFunctionSetValue('recipeUOMId', data.recipeUOM.unitOfMeasureId)
    UOMFunctionSetValue('reportUOM', data.reportUOM)
    UOMFunctionSetValue('reportUOMId', data.reportUOM.unitOfMeasureId)
  }

  const onSubmitStep1 = async (data: IFormInput) => {
    const mappedData: IProductTempSubmitStep1 = await mapProductData(data)
    const objSubmit: IPayloadTempSubmitUpdateStep1 = {
      masterProductId: itemId,
      payload: mappedData
    }
    UOMLv1SetValue('listUOMLv1', [
      {
        uomConversion: data.uom,
        uom: data.uom,
        conversion: '1',
        isConversion: true,
        isActive: true,
        isDeletable: true,
        isActivable: true
      }
    ])
    localStorage.setItem('step1Data', JSON.stringify(mappedData))
    if (masterData?.productLevelOneList && masterData?.productLevelOneList?.length > 0) {
      mappingUOMList(masterData)
    }

    const removedUOMId = getValues('uom')?.unitOfMeasureId // assuming 'uom' is the field name for the selected UOM
    if (removedUOMId) {
      handleRemoveClick(removedUOMId)
    }

    setActiveStep(activeStep + 1)
    if (activeStep === steps.length - 1) {
      // router.push('/wms/items')
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Edit Item'
        })
      )
    }
  }

  const uuidv4 = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = (Math.random() * 16) | 0
      const v = c === 'x' ? r : (r & 0x3) | 0x8
      return v.toString(16)
    })
  }

  // Step 2 Function

  const {
    watch: UOMLv1Watch,
    setValue: UOMLv1SetValue,
    getValues: UOMLv1GetValue,
    control: controlUOMlv1,
    register: registerUOMLv1,
    handleSubmit: handleSubmitStep2,
    formState: { errors: uomLv1Errors }
  } = useForm<IFormInputUOM>({
    defaultValues: dataStep2
  })

  const { fields, append, remove } = useFieldArray({ name: 'listUOMLv1', control: controlUOMlv1 })

  // Handle Stepper
  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }
  const handleReset = () => {
    setActiveStep(0)
  }

  const onSubmitStep2 = async (data: IFormInputUOM) => {
    console.log(data)
    const obj: IProductTempSubmitStep2 = {
      masterProductTempId: tempUUID,
      productLevelOneList: []
    }

    await data.listUOMLv1.map(e => {
      obj.productLevelOneList.push({
        uOMConversionId: e.uomConversion.unitOfMeasureId,
        conversionValue: e.conversion ? parseFloat(e.conversion) : 0,
        isActive: e.isActive
      })
    })
    // console.log('success set ', uOMCOnversionListData)
    if (masterData?.productLevelOneList && masterData?.productLevelOneList?.length > 0) {
      mappingUOMList(masterData)
    }
    if (masterData?.productLevelTwoList && masterData?.productLevelTwoList?.length > 0) {
      mappingUOMListLv2(masterData)
    }

    setActiveStep(activeStep + 1)
    if (activeStep === steps.length - 1) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Edit Item'
        })
      )
    }
  }

  // Step 3 function
  const {
    getValues: UOMStep3GetValue,
    setValue: UOMStep3SetValue,
    control: controlUOMStep3,
    register: registerUOMStep3,
    handleSubmit: handleUOMStep3Submit,
    formState: { errors: uomStep3Errors }
  } = useForm<IFormInputUOMStep3>({
    defaultValues: dataStep3
  })

  const {
    fields: fieldsStep3,
    append: appendStep3,
    remove: removeStep3
  } = useFieldArray({ name: 'listUOMLv2', control: controlUOMStep3 })

  const onSubmitUOMStep3 = (data: IFormInputUOMStep3) => {
    const obj: IProductTempSubmitStep3 = {
      masterProductTempId: tempUUID,
      productLevelTwoList: []
    }

    data.listUOMLv2.map(e => {
      obj.productLevelTwoList.push({
        uOMConversionId: e.uomConversion.unitOfMeasureId,
        conversionValue: e.conversion ? parseFloat(e.conversion) : 0,
        isActive: e.isActive,
        unitOfMeasureId: e.uom.unitOfMeasureId
      })
    })
    // console.log('success set ', uOMCOnversionListData)
    if (masterData?.productLevelOneList && masterData?.productLevelOneList?.length > 0) {
      mappingUOMList(masterData)
    }
    if (masterData?.productLevelTwoList && masterData?.productLevelOneList.length > 0) {
      mappingUOMListLv2(masterData)
    }

    mappingUOMFunction(masterData)

    setActiveStep(activeStep + 1)
    if (activeStep === steps.length - 1) {
      // router.push('/wms/items')
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Edit Item'
        })
      )
    }
  }

  const {
    getValues: UOMFunctionGetValue,
    setValue: UOMFunctionSetValue,
    control: controlUOMFunction,
    register: registerUOMFunction,
    handleSubmit: handleUOMFunctionSubmit,
    formState: { errors: uomFunctionErrors }
  } = useForm<IFormInputStep4>({
    defaultValues: dataStep4
  })

  const onSubmitUOMFunction = async (data: IFormInputStep4) => {
    setActiveStep(activeStep + 1)
    if (activeStep === steps.length - 1) {
      router.push('/wms/items')
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Close Item'
        })
      )
    }
  }

  const getConversionValue = (valA: String, valB: String) => {
    return ''
  }

  const preventNegativeValues = (e: any) => {
    ;['e', 'E', '+', '-'].includes(e.key) && e.preventDefault()
  }

  const preventMaxValues = (e: any) => {
    console.log(e.target.value)
    if (e.target.value > 1) {
      e.target.value = 1
    }
  }

  const removeOptionUOM = (uOMConversionIdToRemove: string) => {
    setOptionAllUOM(prevOptions => prevOptions.filter(option => option.unitOfMeasureId !== uOMConversionIdToRemove))
  }

  // Contoh penggunaan fungsi removeOptionUOM
  const handleRemoveClick = (uOMConversionIdToRemove: string) => {
    removeOptionUOM(uOMConversionIdToRemove)
  }
  const handleAutocompleteChange = (value: IOptionsTypeUOM | null, index: number) => {
    if (value) {
      // Handle UOM removal when selected in Autocomplete
      removeOptionUOM(value.unitOfMeasureId)
      UOMLv1SetValue(`listUOMLv1.${index}.uomConversion`, value)
    }
  }

  const getFilteredUOM = (index: number) => {
    const currentData = UOMStep3GetValue(`listUOMLv2.${index}`)
    const fieldSelected = UOMStep3GetValue(`listUOMLv2`)
    const isExist = fieldSelected.some(
      obj => obj.uomConversion.unitOfMeasureId === currentData.uomConversion.unitOfMeasureId
    )
    const currentUOMOptions = UOMLv1GetValue(`listUOMLv1`)
    const activeCurrentUOMOptions = currentUOMOptions.filter((option: IPropsListUOM) => option.isActive)
    if (isExist) {
      // Filter out options that match the selected "UOM Conversion"
      const listSelected = fieldSelected.filter(
        (obj: IPropsListUOM) => obj.uomConversion.unitOfMeasureId === currentData.uomConversion.unitOfMeasureId
      )
      const updatedUOMOptions = activeCurrentUOMOptions.filter((option: IPropsListUOM) =>
        listSelected.every(param => option.uomConversion.unitOfMeasureId !== param.uom.unitOfMeasureId)
      )
      console.log(updatedUOMOptions)
      setOptionUOMLv1(updatedUOMOptions.map((opt: IPropsListUOM) => (opt.uomConversion as IOptionsTypeUOM) || []))
      // return optionUOMLv1
    } else {
      setOptionUOMLv1(activeCurrentUOMOptions.map((opt: IPropsListUOM) => (opt.uomConversion as IOptionsTypeUOM) || []))
      // return optionUOMLv1
    }
  }

  const handleAutocompleteChangeStep3 = (value: IOptionsTypeUOM, index: number, fieldType: string) => {
    // Check if a value is selected
    const currentData = UOMStep3GetValue(`listUOMLv2.${index}`)

    if (value) {
      if (fieldType === 'uom') {
        UOMStep3SetValue(`listUOMLv2.${index}.uom`, value)
        getFilteredUOM(index)
      } else {
        if (currentData.uom.unitOfMeasureId != '') {
          const a: IOptionsTypeUOM = {
            unitOfMeasureId: '',
            unitOfMeasureName: '',
            unitOfMeasureValue: '',
            isBaseUOM: false
          }
          UOMStep3SetValue(`listUOMLv2.${index}.uom`, a)
          UOMStep3SetValue(`listUOMLv2.${index}.uomConversion`, value)
          getFilteredUOM(index)
        } else {
          UOMStep3SetValue(`listUOMLv2.${index}.uomConversion`, value)
          getFilteredUOM(index)
        }
      }
    } else {
    }
  }

  // Function to update options based on selected UOM Conversion
  const updateOptions = (selectedUOM: string, index: number) => {
    // Get the current options for the "UOM" field
    const currentUOMOptions = UOMLv1GetValue(`listUOMLv1`)

    // Filter out options that match the selected "UOM Conversion"
    const updatedUOMOptions = currentUOMOptions.filter(
      (option: IPropsListUOM) => option.uom.unitOfMeasureId !== selectedUOM
    )
    setOptionUOMLv1(updatedUOMOptions.map((opt: IPropsListUOM) => (opt.uomConversion as IOptionsTypeUOM) || []))
    // Update the options for the current row
  }

  const getStepContent = (step: number) => {
    // console.log(getValues('product'))
    switch (step) {
      case 0:
        return (
          <form key={0} onSubmit={handleSubmit(onSubmitStep1)}>
            <Grid container spacing={5}>
              <Grid item xs={6}>
                <Controller
                  control={productDetailControl}
                  name='product'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={optionProduct || []}
                      getOptionLabel={(option: IOptionsTypeProductCode) => option.code || ''}
                      sx={{ width: '100%' }}
                      value={getValues('product') || null}
                      onChange={(__, values: any) => {
                        onSearchProduct(values)
                        onChange(values)
                      }}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Product Code'
                          placeholder='Enter Product Code'
                          size='small'
                          error={Boolean(get(productDetailErrors, 'product', null))}
                          helperText={get(productDetailErrors, 'product', null) ? 'Product Code is required.' : ''}
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6} md={6}>
                <TextField
                  inputProps={{ maxLength: 20 }}
                  size='small'
                  className='form-control'
                  label='Item Code'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Item Code'
                  {...register('itemCode', {
                    required: 'This is required'
                  })}
                  error={Boolean(get(productDetailErrors, 'itemCode.message', ''))}
                  helperText={get(productDetailErrors, 'itemCode.message', undefined)}
                  disabled
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  inputProps={{ maxLength: 255 }}
                  size='small'
                  className='form-control'
                  label='Item Name'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Item Name'
                  {...register('description', {
                    required: 'This is required'
                  })}
                  error={Boolean(get(productDetailErrors, 'description.message', ''))}
                  helperText={get(productDetailErrors, 'description.message', undefined)}
                  disabled
                />
                <Typography align='right' marginTop={1}>
                  {getValues('description')?.length} / 255
                </Typography>
              </Grid>

              <Grid item xs={6}>
                <Controller
                  control={productDetailControl}
                  name='uom'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={optionUOM || []}
                      getOptionLabel={(options: IOptionsTypeUOM) => options.unitOfMeasureValue || ''}
                      sx={{ width: '100%' }}
                      value={getValues('uom') || null}
                      onChange={(_, value: any) => {
                        console.log(value)
                        onChange(value)
                        setUomStep1(value.unitOfMeasureValue)
                        handleRemoveClick(value.unitOfMeasureId)
                      }}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          placeholder='Enter UOM'
                          size='small'
                          label='UOM'
                          InputLabelProps={{ shrink: true }}
                          error={Boolean(get(productDetailErrors, 'uom', null))}
                          helperText={get(productDetailErrors, 'uom', null) ? 'UOM is required.' : ''}
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={productDetailControl}
                  name='source'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={arrSource || []}
                      getOptionLabel={(options: any) => options.value || ''}
                      sx={{ width: '100%' }}
                      value={getValues('source') || null}
                      onChange={(_, value: any) => {
                        setSelectedSource(value?.value)
                        setValue('shelfLife', '')
                        onChange(value || null)
                      }}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          placeholder='Enter Source'
                          size='small'
                          label='Source'
                          InputLabelProps={{ shrink: true }}
                          error={Boolean(get(productDetailErrors, 'source', null))}
                          helperText={get(productDetailErrors, 'source', null) ? 'Source is required.' : ''}
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  control={productDetailControl}
                  name='isActive'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={arrMaterialStatus || []}
                      getOptionLabel={(options: any) => options.id || ''}
                      sx={{ width: '100%' }}
                      value={getValues('isActive') || null}
                      onChange={(_, value: any) => onChange(value)}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Material Status'
                          size='small'
                          label='Material Status'
                          error={Boolean(get(productDetailErrors, 'isActive', null))}
                          helperText={get(productDetailErrors, 'isActive', null) ? 'isActive Status is required.' : ''}
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  InputProps={{ inputProps: { min: 0, max: 1, step: 0.01 } }}
                  onKeyDown={preventNegativeValues}
                  onKeyUp={preventMaxValues}
                  {...register('poToleranceOver', {
                    required: 'This is required'
                  })}
                  defaultValue={getValues('poToleranceOver')}
                  type='text'
                  size='small'
                  className='form-control'
                  label='PO Tolerance Over'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter PO Tolerance Over'
                  error={Boolean(get(productDetailErrors, 'poToleranceOver.message', ''))}
                  helperText={get(productDetailErrors, 'poToleranceOver.message', undefined)}
                  disabled
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <FormLabel id='isDailyCycleCountRadioId'>Daily Cycle Count</FormLabel>
                  <FormControl fullWidth>
                    <Controller
                      control={productDetailControl}
                      name='isDailyCycleCount'
                      defaultValue={Boolean(getValues('isDailyCycleCount'))}
                      render={({ field: { onChange, value } }) => (
                        <RadioGroup
                          value={value}
                          row
                          onChange={(_, value: any) => {
                            onChange(value)
                          }}
                        >
                          <FormControlLabel disabled value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel disabled value={false} control={<Radio />} label='No' />
                        </RadioGroup>
                      )}
                    />
                    {productDetailErrors.isDailyCycleCount && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {get(productDetailErrors, 'isDailyCycleCount.message', '')}
                      </FormHelperText>
                    )}
                  </FormControl>
                </FormControl>
              </Grid>
              <Grid item xs={12} style={{ display: 'none' }}>
                <FormControl fullWidth>
                  <FormLabel id='isConversionRadioId'>1 : 1 Conversion</FormLabel>
                  <FormControl fullWidth>
                    <Controller
                      control={productDetailControl}
                      defaultValue={true}
                      name='isConversion'
                      rules={{ required: true }}
                      render={({ field: { onChange, value } }) => (
                        <RadioGroup
                          value={getValues('isConversion') || null}
                          row
                          onChange={(_, value: any) => {
                            onChange(value)
                          }}
                        >
                          <FormControlLabel disabled={true} value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel disabled={true} value={false} control={<Radio />} label='No' />
                        </RadioGroup>
                      )}
                    />
                    {productDetailErrors.isConversion && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {get(productDetailErrors, 'isConversion.message', '')}
                      </FormHelperText>
                    )}
                  </FormControl>
                </FormControl>
              </Grid>
              {getValues('source.value') === 'PURCHASED' ? (
                <>
                  <Grid item xs={12}>
                    <FormControl fullWidth>
                      <FormLabel id='isHasExpiredDateRadioId'>Expired Date</FormLabel>
                      <FormControl fullWidth>
                        <Controller
                          control={productDetailControl}
                          name='isHasExpiredDate'
                          rules={{ required: true }}
                          defaultValue={Boolean(getValues('isHasExpiredDate')).toString()}
                          render={({ field: { onChange, value } }) => (
                            <RadioGroup
                              value={value}
                              row
                              onChange={(_, value: any) => {
                                onChange(value)
                              }}
                            >
                              <FormControlLabel disabled value={true} control={<Radio />} label='Yes' />
                              <FormControlLabel disabled value={false} control={<Radio />} label='No' />
                            </RadioGroup>
                          )}
                        />
                        {productDetailErrors.isHasExpiredDate && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {get(productDetailErrors, 'isHasExpiredDate.message', '')}
                          </FormHelperText>
                        )}
                      </FormControl>
                    </FormControl>
                  </Grid>
                </>
              ) : getValues('source.value') === 'MANUFACTURED' ? (
                <>
                  <Grid item xs={12}>
                    <TextField
                      type='text'
                      size='small'
                      className='form-control'
                      label='Shelf Life (Day)'
                      fullWidth
                      id='outlined-search'
                      placeholder='Shelf Life (Day)'
                      {...register('shelfLife', {
                        required: 'This is required'
                      })}
                      error={Boolean(get(productDetailErrors, 'shelfLife.message', ''))}
                      helperText={get(productDetailErrors, 'shelfLife.message', undefined)}
                      disabled
                    />
                  </Grid>
                </>
              ) : (
                <></>
              )}

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <FormLabel id='isMenuId'>Menu</FormLabel>
                  <FormControl fullWidth>
                    <Controller
                      control={productDetailControl}
                      name='isMenu'
                      defaultValue={getValues('isMenu')?.toString() === 'true' ? true : false}
                      render={({ field: { onChange, value } }) => (
                        <RadioGroup
                          value={value}
                          row
                          onChange={(_, value: any) => {
                            setSelectedMenu(value)
                            onChange(value)
                          }}
                        >
                          <FormControlLabel disabled value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel disabled value={false} control={<Radio />} label='No' />
                        </RadioGroup>
                      )}
                    />
                  </FormControl>
                </FormControl>
              </Grid>
              {getValues('isMenu')?.toString() === 'true' ? (
                <>
                  <Grid item xs={12}>
                    <TextField
                      inputProps={{ maxLength: 20 }}
                      size='small'
                      className='form-control'
                      label='External ID'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter External ID'
                      InputLabelProps={{ shrink: true }}
                      {...register('externalId')}
                      error={Boolean(get(productDetailErrors, 'externalId.message', ''))}
                      helperText={get(productDetailErrors, 'externalId.message', undefined)}
                      disabled
                    />
                  </Grid>
                </>
              ) : (
                <></>
              )}

              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'end' }}>
                <Button size='large' type='submit' variant='contained'>
                  Next
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      case 1:
        return (
          <form key={0} onSubmit={handleSubmitStep2(onSubmitStep2)}>
            {fields.map((field, index) => (
              <Grid item xs={12} key={field.id} sx={{ mt: 3 }}>
                <Stack direction='row' spacing={5}>
                  <Controller
                    control={controlUOMlv1}
                    name={`listUOMLv1.${index}.uomConversion` as const}
                    rules={{ required: true }}
                    render={({ field: { onChange, ...prop } }) => (
                      <Autocomplete
                        {...prop}
                        disabled
                        options={optionAllUOM || []}
                        getOptionLabel={(options: IOptionsTypeUOM) => options.unitOfMeasureValue || ''}
                        sx={{ width: '100%' }}
                        onChange={(_, value: any) => {
                          handleAutocompleteChange(value, index)
                        }}
                        value={UOMLv1GetValue(`listUOMLv1.${index}.uomConversion`) || null}
                        renderInput={props => (
                          <TextField
                            {...props}
                            type='text'
                            className='form-control'
                            placeholder='Enter UOM Conversion'
                            size='small'
                            label={'UOM Conversion'}
                            error={Boolean(UOMLv1GetValue(`listUOMLv1.${index}.uomConversion`)?.unitOfMeasureId == '')}
                            helperText={
                              UOMLv1GetValue(`listUOMLv1.${index}.uomConversion`)?.unitOfMeasureId == ''
                                ? 'UOM Conversion is required.'
                                : ''
                            }
                            disabled
                            InputProps={{
                              ...props.InputProps,
                              startAdornment: (
                                <InputAdornment position='start' sx={{ marginLeft: 5 }}>
                                  1
                                </InputAdornment>
                              )
                            }}
                          />
                        )}
                      />
                    )}
                  />
                  <SwapHorizOutlined fontSize='large' />
                  <Controller
                    control={controlUOMlv1}
                    name={`listUOMLv1.${index}.conversion` as const}
                    rules={{ required: true }}
                    defaultValue={field.conversion}
                    render={({ field: { value, onChange, ...prop } }) => (
                      <TextField
                        {...prop}
                        onKeyDown={preventNegativeValues}
                        type='text'
                        sx={{ width: '100%' }}
                        disabled
                        onChange={onChange}
                        value={value ? value.toString() : ''}
                        className='form-control'
                        placeholder='Enter Conversion'
                        size='small'
                        label='Conversion'
                        error={Boolean(get(uomLv1Errors, `listUOMLv1.${index}.conversion`, null))}
                        helperText={
                          get(uomLv1Errors, `listUOMLv1.${index}.conversion`, null) ? 'Conversion is required.' : ''
                        }
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position='end'>{getValues('uom')?.unitOfMeasureValue}</InputAdornment>
                          )
                        }}
                      />
                    )}
                  />

                  <Controller
                    control={controlUOMlv1}
                    name={`listUOMLv1.${index}.isActive` as const}
                    render={({ field }) => (
                      <Switch disabled checked={field.value} onChange={e => field.onChange(e.target.checked)} />
                    )}
                  />
                </Stack>
              </Grid>
            ))}
            <Grid item xs={12}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'end', mt: 3, gap: 3 }}>
                <Button size='large' onClick={handleBack} variant='outlined'>
                  Back
                </Button>
                <Button size='large' type='submit' variant='contained'>
                  Next
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      case 2:
        return (
          <form key={0} onSubmit={handleUOMStep3Submit(onSubmitUOMStep3)}>
            {fieldsStep3.map((field, index) => (
              <Grid item xs={12} key={field.id} sx={{ mt: 3 }}>
                <Stack direction='row' spacing={5}>
                  <Controller
                    control={controlUOMStep3}
                    name={`listUOMLv2.${index}.uomConversion` as const}
                    rules={{ required: true }}
                    render={({ field: { onChange, ...prop } }) => (
                      <Autocomplete
                        {...prop}
                        options={optionAllUOM}
                        getOptionLabel={(options: IOptionsTypeUOM) => options.unitOfMeasureValue || ''}
                        sx={{ width: '100%' }}
                        onChange={(_, value: IOptionsTypeUOM | any) => {
                          handleAutocompleteChangeStep3(value, index, 'uomConversion')
                        }}
                        value={UOMStep3GetValue(`listUOMLv2.${index}.uomConversion`) || null}
                        disabled
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter UOM Conversion'
                            size='small'
                            label='UOM Conversion'
                            error={Boolean(UOMStep3GetValue(`listUOMLv2.${index}.uomConversion`).unitOfMeasureId == '')}
                            helperText={
                              UOMStep3GetValue(`listUOMLv2.${index}.uomConversion`).unitOfMeasureId == ''
                                ? 'UOM Conversion is required.'
                                : ''
                            }
                            disabled
                            InputProps={{
                              ...params.InputProps,
                              startAdornment: (
                                <InputAdornment position='start' sx={{ marginLeft: 5 }}>
                                  1
                                </InputAdornment>
                              )
                            }}
                          />
                        )}
                      />
                    )}
                  />
                  <SwapHorizOutlined fontSize='large' />
                  <Controller
                    control={controlUOMStep3}
                    name={`listUOMLv2.${index}.conversion` as const}
                    rules={{ required: true }}
                    defaultValue={field.conversion}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        onKeyDown={preventNegativeValues}
                        type='text'
                        sx={{ width: '100%' }}
                        onChange={onChange}
                        value={value ?? ''}
                        className='form-control'
                        placeholder='Enter Conversion'
                        size='small'
                        label='Conversion'
                        error={
                          Boolean(UOMStep3GetValue(`listUOMLv2.${index}.conversion`) == '0') ||
                          Boolean(UOMStep3GetValue(`listUOMLv2.${index}.conversion`) == '')
                        }
                        helperText={
                          UOMStep3GetValue(`listUOMLv2.${index}.conversion`) == '' ||
                          UOMStep3GetValue(`listUOMLv2.${index}.conversion`) == '0'
                            ? 'Conversion is required.'
                            : ''
                        }
                        disabled
                      />
                    )}
                  />
                  <Controller
                    control={controlUOMStep3}
                    name={`listUOMLv2.${index}.uom` as const}
                    rules={{ required: true }}
                    defaultValue={field.uom}
                    render={({ field: { onChange, ...prop } }) => (
                      <Autocomplete
                        {...prop}
                        options={optionUOMLv1}
                        onFocusCapture={() => {}}
                        getOptionLabel={(options: any) => options.unitOfMeasureValue || ''}
                        sx={{ width: '100%' }}
                        onChange={(_, value: IOptionsTypeUOM | any) => {
                          handleAutocompleteChangeStep3(value, index, 'uom')
                        }}
                        value={UOMStep3GetValue(`listUOMLv2.${index}.uom`) || null}
                        disabled
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter UOM'
                            size='small'
                            label='UOM'
                            disabled
                          />
                        )}
                      />
                    )}
                  />
                  <Controller
                    control={controlUOMStep3}
                    name={`listUOMLv2.${index}.isActive` as const}
                    render={({ field }) => (
                      <Switch disabled checked={field.value} onChange={e => field.onChange(e.target.checked)} />
                    )}
                  />
                </Stack>
              </Grid>
            ))}
            <Grid item xs={12}>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'end', mt: 3, gap: 3 }}>
                <Button size='large' onClick={handleBack} variant='outlined'>
                  Back
                </Button>
                <Button size='large' type='submit' variant='contained'>
                  Next
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      case 3:
        return (
          <form key={0} onSubmit={handleUOMFunctionSubmit(onSubmitUOMFunction)}>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <Typography sx={{ backgroundColor: 'rgba(76, 78, 100, 0.07)', padding: 2, borderRadius: 1 }}>
                  Recipe UOM
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Controller
                  control={controlUOMFunction}
                  name='recipeUOM'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={optionUOMLv1 || []}
                      getOptionLabel={(options: IOptionsTypeUOM) => options.unitOfMeasureValue || ''}
                      sx={{ width: '100%' }}
                      onChange={(_, value: any) => {
                        onChange(value)
                        UOMFunctionSetValue('recipeUOM', value)
                        UOMFunctionSetValue('recipeUOMId', value?.unitOfMeasureId)
                      }}
                      defaultValue={masterData?.recipeUOM}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Recipe UOM'
                          size='small'
                          label='Recipe UOM'
                          error={Boolean(get(uomFunctionErrors, 'listUOMFunction.recipe_uom', null))}
                          helperText={
                            get(uomFunctionErrors, 'listUOMFunction.recipe_uom', null) ? 'Recipe UOM is required.' : ''
                          }
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography sx={{ backgroundColor: 'rgba(76, 78, 100, 0.07)', padding: 2, borderRadius: 1 }}>
                  Report UOM
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Controller
                  control={controlUOMFunction}
                  name='reportUOM'
                  rules={{ required: true }}
                  render={({ field: { onChange } }) => (
                    <Autocomplete
                      options={optionUOMLv1 || []}
                      getOptionLabel={(options: IOptionsTypeUOM) => options.unitOfMeasureValue || ''}
                      sx={{ width: '100%' }}
                      onChange={(_, value: any) => {
                        onChange(value)
                        UOMFunctionSetValue('reportUOM', value)
                        UOMFunctionSetValue('reportUOMId', value?.unitOfMeasureId)
                      }}
                      disabled
                      defaultValue={masterData?.reportUOM}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Report UOM'
                          size='small'
                          label='Report UOM'
                          error={Boolean(get(uomFunctionErrors, 'listUOMFunction.report_uom', null))}
                          helperText={
                            get(uomFunctionErrors, 'listUOMFunction.report_uom', null) ? 'Report UOM is required.' : ''
                          }
                          disabled
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              {getValues('isMenu')?.toString() === 'true' ? (
                <></>
              ) : (
                <>
                  <Grid item xs={12}>
                    <Typography sx={{ backgroundColor: 'rgba(76, 78, 100, 0.07)', padding: 2, borderRadius: 1 }}>
                      Purchase UOM
                    </Typography>
                  </Grid>
                  {UOMFunctionGetValue(`purchasedUOMList`).map((field, index) => (
                    <Grid item xs={12} key={field.unitOfMeasureId} sx={{ mt: 3 }}>
                      <Stack direction='row' spacing={5}>
                        <Checkbox
                          disabled
                          defaultChecked={UOMFunctionGetValue(`purchasedUOMList.${index}.isPurchasedUOM`)}
                          onChange={e => {
                            UOMFunctionSetValue(`purchasedUOMList.${index}.isPurchasedUOM`, e.target.checked)
                          }}
                        />
                        <TextField
                          disabled
                          sx={{ width: '100%' }}
                          className='form-control'
                          placeholder='Enter UOM Conversion'
                          size='small'
                          label={'UOM Conversion'}
                          value={field?.unitOfMeasureValue}
                        />
                      </Stack>
                    </Grid>
                  ))}
                  <Grid item xs={12}>
                    <Typography sx={{ backgroundColor: 'rgba(76, 78, 100, 0.07)', padding: 2, borderRadius: 1 }}>
                      Transfer UOM
                    </Typography>
                  </Grid>
                  {UOMFunctionGetValue(`transferUOMList`).map((field, index) => (
                    <Grid item xs={12} key={field.unitOfMeasureId} sx={{ mt: 3 }}>
                      <Stack direction='row' spacing={5}>
                        <Checkbox
                          disabled
                          defaultChecked={UOMFunctionGetValue(`transferUOMList.${index}.isTransferUOM`)}
                          onChange={e => {
                            UOMFunctionSetValue(`transferUOMList.${index}.isTransferUOM`, e.target.checked)
                          }}
                        />
                        <TextField
                          disabled
                          sx={{ width: '100%' }}
                          className='form-control'
                          placeholder='Enter UOM Conversion'
                          size='small'
                          label={'UOM Conversion'}
                          value={field?.unitOfMeasureValue}
                        />
                      </Stack>
                    </Grid>
                  ))}
                </>
              )}
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'end', gap: 3 }}>
                <Button size='large' onClick={handleBack} variant='outlined'>
                  Back
                </Button>
                <Button size='large' type='submit' variant='contained'>
                  Close
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      default:
        return null
    }
  }

  const renderContent = () => {
    if (activeStep === steps.length) {
      return (
        <Fragment>
          <Typography>All steps are completed!</Typography>
        </Fragment>
      )
    } else {
      return getStepContent(activeStep)
    }
  }

  return (
    <Card>
      <CardHeader title='Detail Item' titleTypographyProps={{ variant: 'h6' }} />
      <CardContent>
        <Stepper activeStep={activeStep}>
          {steps.map((step, index) => {
            const props: {
              error?: boolean
            } = {}
            if (index === activeStep) {
            }

            return (
              <Step key={index}>
                <StepLabel {...props}>
                  <div className='step-label'>
                    <div>
                      <Typography className='step-title'>
                        0{index + 1} {step.title}
                      </Typography>
                    </div>
                  </div>
                </StepLabel>
              </Step>
            )
          })}
        </Stepper>
      </CardContent>

      <Divider sx={{ m: 0 }} />

      <CardContent>{renderContent()}</CardContent>
    </Card>
  )
}

export default DetailItems
