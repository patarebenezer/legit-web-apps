/* React Imports */
import React, { FC, useEffect, useState } from 'react'

/* Mui Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Button,
  Typography,
  Box,
  Autocomplete,
  Paper,
  TableContainer,
  TableBody,
  TableHead,
  TableRow,
  Table,
  Breadcrumbs,
  Stack
} from '@mui/material'
import TableCell, { tableCellClasses } from '@mui/material/TableCell'
import { styled } from '@mui/material/styles'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { Add } from '@mui/icons-material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import get from 'lodash/get'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import Link from 'next/link'
import { useForm, Controller, useFieldArray, FormProvider } from 'react-hook-form'
import { useRouter } from 'next/router'

/* Custom Imports */
import {
  useGetGenerateCode,
  useGetMasterWarehouseBranch,
  useGetDropdownProduct,
  useSubmitPurchaseRequest,
  useSubmitDraftPurchaseRequest
} from 'src/hooks'
import { OrderDetails, ModalConfirmation } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/purchase-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Order Request
    </Typography>
  </Link>,
  <Link passHref href='/wms/purchase-request'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Purchase Request
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add New Purchase Request
  </Typography>
]
interface IFormInput {
  purchaseRequestId: string | null
  purchaseRequestDate: string
  requiredDate: string
  masterWarehouseId: number
  additionalInfo: string
  purchaseRequestCode: string
  warehouse?: IWarehouseList | null
  productList: IProductList[]
}

interface IProductList {
  product?: IProductListDropdown | null
  itemUom?: IItemUom | null
  productId: number
  productCode: string
  productName: string
  qty: string | number
  unitOfMeasure: string
  baseUnitOfMeasure: string
  qtyBaseUnitOfMeasure: number | null
  masterProductId: number
  conversionValue: number
}

interface IItemUom {
  productId: number
  unitOfMeasureName: string
  uOMLevel: number
  conversionValue: number
}

interface IWarehouseList {
  masterWarehouseId: number
  masterWarehouseCode: string
  masterWarehouseName: string
}

interface IProductListDropdown {
  masterProductId: number
  productName: string
  productCode: string
  baseUOM: string
}

type IPropsAdd = {
  dynamicRoute: string
}

const AddUom: FC<IPropsAdd> = props => {
  /* Route Params */
  const { dynamicRoute } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Hook States */
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [isTypeSubmit, setIsTypeSubmit] = useState<string>('')
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [optionsWarehouse, setOptionsWarehouse] = useState<IWarehouseList[]>([])
  const [searchBranch, setSearchBranch] = useState<string>('')
  const [optionsProductMaterial, setOptionsProductMaterial] = useState<IProductListDropdown[]>([])
  const [availableOptionsProductMaterial, setAvailableOptionsProductMaterial] = useState<IProductListDropdown[]>([])
  const [selectedProductMaterialIds, setSelectedProductMaterialIds] = useState<number[]>([])
  const [productListQuery, setProductListQuery] = useState<{ code: string; name: string }>({
    code: '',
    name: ''
  })
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)

  /* Queries */
  const { data: getBranchWarehouse, isSuccess: isSuccessGetBranchWarehouse } = useGetMasterWarehouseBranch({
    search: searchBranch
  })
  const { data: getDropdownProduct, isSuccess: isSuccessGetDropdownProduct } = useGetDropdownProduct(productListQuery)
  const onSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => [...prev, masterProductId])
  }

  /* Mutations */
  const { mutateAsync: mutationGenerateCode, isLoading: loadingGenerateCode } = useGetGenerateCode()
  const { mutateAsync: mutation, isLoading: loadingSubmit } = useSubmitPurchaseRequest()
  const { mutateAsync: mutationDraft, isLoading: loadingSubmitAsDraft } = useSubmitDraftPurchaseRequest()

  /* Stores Useform */
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      purchaseRequestId: null,
      purchaseRequestDate: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      requiredDate: '',
      masterWarehouseId: 0,
      additionalInfo: '',
      purchaseRequestCode: '',
      warehouse: null,
      productList: [
        {
          productId: 0,
          productCode: '',
          productName: '',
          qty: '',
          unitOfMeasure: '',
          baseUnitOfMeasure: '',
          qtyBaseUnitOfMeasure: null,
          masterProductId: 0,
          conversionValue: 0
        }
      ]
    }
  })

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    watch,
    getValues,
    formState: { errors, isValid }
  } = useFormMethods

  const { fields, append, remove } = useFieldArray({
    name: 'productList',
    control
  })

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  /* Side Effects */
  useEffect(() => {
    if (isSuccessGetBranchWarehouse) {
      if (getBranchWarehouse?.data?.data.length === 1) {
        return setValue('warehouse', getBranchWarehouse?.data?.data[0])
      }
      setOptionsWarehouse(
        getBranchWarehouse?.data?.data?.map(
          (branch: IWarehouseList) =>
            ({
              masterWarehouseCode: branch.masterWarehouseCode,
              masterWarehouseId: branch.masterWarehouseId,
              masterWarehouseName: branch.masterWarehouseName
            }) as IWarehouseList
        )
      )
    }
  }, [getBranchWarehouse?.data?.data, isSuccessGetBranchWarehouse, setValue])

  useEffect(() => {
    if (isSuccessGetDropdownProduct) {
      const data = getDropdownProduct.data.data.map(
        (product: IProductListDropdown) =>
          ({
            baseUOM: product.baseUOM,
            productCode: product.productCode,
            masterProductId: product.masterProductId,
            productName: product.productName
          }) as IProductListDropdown
      )

      setOptionsProductMaterial([...data])
      setAvailableOptionsProductMaterial([...data])
    }
  }, [getDropdownProduct?.data.data, isSuccessGetDropdownProduct])

  useEffect(() => {
    setAvailableOptionsProductMaterial(
      optionsProductMaterial.filter(option => !selectedProductMaterialIds.includes(option.masterProductId))
    )
  }, [selectedProductMaterialIds, optionsProductMaterial])

  /* Functions */
  const onToggleModalConfirmation = () => setIsOpenModalConfirmation(prev => !prev)

  const onSubmitData = async () => {
    const purchaseRequestCodeRes = (await mutationGenerateCode()).data.purchaseRequestCode
    setValue('purchaseRequestCode', purchaseRequestCodeRes)
    const action = {
      targetMutation: isTypeSubmit === 'draft' ? mutationDraft : mutation,
      successMessage:
        isTypeSubmit === 'draft' ? 'Purchase Request Saved As Draft' : 'Purchase Request Successfully Added'
    }

    const payload = {
      purchaseRequestId: getValues().purchaseRequestId,
      purchaseRequestDate: getValues().purchaseRequestDate,
      requiredDate: dayjs(new Date(getValues()?.requiredDate)).format('YYYY-MM-DD HH:mm:ss'),
      masterWarehouseId: getValues().warehouse?.masterWarehouseId,
      additionalInfo: getValues().additionalInfo || null,
      purchaseRequestCode: getValues().purchaseRequestCode,
      productList: getValues().productList.map(el => ({
        productId: el.itemUom?.productId,
        productCode: el.product?.productCode,
        productName: el.product?.productName,
        qty: Number(el.qty),
        unitOfMeasure: el.itemUom?.unitOfMeasureName,
        baseUnitOfMeasure: el.product?.baseUOM,
        qtyBaseUnitOfMeasure: el.qtyBaseUnitOfMeasure,
        conversionValue: el.itemUom?.conversionValue
      }))
    }

    await action.targetMutation(payload as IFormInput, {
      onSuccess(value) {
        if (value) {
          onToggleModalConfirmation()
          setSubmitBtn(true)
          router.push('/wms/purchase-request')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: action.successMessage
            })
          )
        }
      }
    })
  }

  const onSubmit = async (type: string) => {
    setIsTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
  }

  const onRemoveSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => prev.filter(id => id !== masterProductId))
  }

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  const handleProductSearch = debounce((type: string, value: string) => {
    setProductListQuery({
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    })
  }, 1000)

  const handleProductSelect = (value: IProductList | null, fieldValue: IProductList | null) => {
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
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Add New Purchase Request'
          action={
            <LoadingButton
              color='secondary'
              loading={isNavigatingBack}
              onClick={() => {
                router.back()
                setIsNavigatingBack(true)
              }}
              variant='outlined'
            >
              Cancel
            </LoadingButton>
          }
        />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>PR Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>PR Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography fontWeight={500}> {dayjs().format('DD MMM YYYY')}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Fullfilment Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={12}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>PR Branch</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {optionsWarehouse.length > 1 ? (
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
                          options={optionsWarehouse || []}
                          onChange={(_, value: any) => {
                            onChange(value)
                            setValue('warehouse', value)
                          }}
                          getOptionLabel={(options: IWarehouseList) => options.masterWarehouseName}
                          sx={{ width: '100%' }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              onChange={e => {
                                setSearchBranch(e.target.value)
                              }}
                              className='form-control'
                              placeholder='Enter Branch Warehouse'
                              label='Branch Warehouse'
                              error={Boolean(get(errors, 'warehouse', null))}
                              helperText={get(errors, 'warehouse', null) ? 'Branch Warehouse is required.' : ''}
                            />
                          )}
                        />
                      )}
                    />
                  ) : (
                    <Typography fontWeight={500}>{watch('warehouse.masterWarehouseName') || '-'}</Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} sm={5}>
                <Controller
                  name='requiredDate'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        views={['day']}
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Required Date'
                        value={value ?? ''}
                        onChange={onChange}
                        inputFormat='DD MMM YYYY'
                        disableMaskedInput
                        disablePast
                        renderInput={params => (
                          <TextField
                            {...params}
                            onMouseDown={e => {
                              setOpenDatePicker(true)
                              e.preventDefault()
                            }}
                            error={Boolean(get(errors, 'requiredDate', null))}
                            helperText={get(errors, 'requiredDate', null) ? 'This Field is required.' : ''}
                            fullWidth
                            onKeyPress={event => {
                              if (!/[]/.test(event.key)) {
                                event.preventDefault()
                              }
                            }}
                          />
                        )}
                      />
                    </LocalizationProvider>
                  )}
                />
              </Grid>

              <Grid item xs={12} sm={12}>
                <TextField
                  label='Additional Info'
                  id='outlined-search'
                  InputLabelProps={{ shrink: true }}
                  className='form-control'
                  {...register('additionalInfo')}
                  fullWidth
                  placeholder='Write Here'
                  error={Boolean(get(errors, 'additionalInfo', null))}
                  helperText={errors.additionalInfo?.message}
                />
              </Grid>
            </Grid>
            {/* Start Table Input */}
            <Grid item xs={12}>
              <Typography variant='h6' mb={3}>
                Order Details
              </Typography>
              <Paper sx={{ width: '100%', overflow: 'scroll' }}>
                <TableContainer sx={{ minWidth: 1200 }}>
                  <Table stickyHeader aria-label='sticky table'>
                    <TableHead>
                      <TableRow>
                        <StyledTableCell>No</StyledTableCell>
                        <StyledTableCell align='center'>Action</StyledTableCell>
                        <StyledTableCell>Item Code</StyledTableCell>
                        <StyledTableCell>Item Name</StyledTableCell>
                        <StyledTableCell style={{ width: 130 }}>Request QTY</StyledTableCell>
                        <StyledTableCell style={{ width: 170 }}>Request UOM</StyledTableCell>
                        <StyledTableCell>QTY Base UOM</StyledTableCell>
                        <StyledTableCell>Base UOM</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <FormProvider {...useFormMethods}>
                        {fields.map((field, index) => (
                          <OrderDetails
                            index={index}
                            key={field.id}
                            options={availableOptionsProductMaterial}
                            onDeleteRow={() => {
                              const masterProductId = getValues().productList[index].masterProductId
                              if (masterProductId) {
                                onRemoveSelectedProductMaterial(masterProductId)
                              }
                              if (fields.length === 1) {
                                return reset(formValues => ({
                                  ...formValues,
                                  productList: [
                                    {
                                      productId: 0,
                                      productCode: '',
                                      productName: '',
                                      qty: '',
                                      unitOfMeasure: '',
                                      baseUnitOfMeasure: '',
                                      qtyBaseUnitOfMeasure: null,
                                      masterProductId: 0,
                                      conversionValue: 0
                                    }
                                  ]
                                }))
                              }
                              remove(index)
                            }}
                            onProductSearchChange={handleProductSearch}
                            onProductSelect={handleProductSelect}
                          />
                        ))}
                      </FormProvider>
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 3 }} mt={5}>
                <Button
                  size='large'
                  type='button'
                  color='secondary'
                  variant='outlined'
                  startIcon={<Add />}
                  onClick={() => {
                    append({
                      productId: 0,
                      productCode: '',
                      productName: '',
                      qty: '',
                      masterProductId: 0,
                      conversionValue: 0,
                      unitOfMeasure: '',
                      baseUnitOfMeasure: '',
                      qtyBaseUnitOfMeasure: null
                    })
                  }}
                >
                  Add More
                </Button>
              </Box>
            </Grid>

            {/* End Table Input */}

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 3, justifyContent: 'end' }}>
                <LoadingButton
                  loading={loadingGenerateCode || loadingSubmitAsDraft}
                  disabled={loadingGenerateCode || loadingSubmit || isSubmitBtn}
                  size='large'
                  color='primary'
                  variant='outlined'
                  onClick={handleSubmit(() => {
                    onSubmit('draft')
                  })}
                >
                  Save As Draft
                </LoadingButton>
                <LoadingButton
                  disabled={loadingGenerateCode || loadingSubmitAsDraft || isSubmitBtn}
                  loading={loadingGenerateCode || loadingSubmit}
                  size='large'
                  type='submit'
                  variant='contained'
                  onClick={handleSubmit(() => {
                    onSubmit('submit')
                  })}
                >
                  Submit
                </LoadingButton>
              </Box>
            </Grid>
          </form>
        </CardContent>
        <ModalConfirmation
          isDisabled={loadingGenerateCode || loadingSubmitAsDraft || isSubmitBtn}
          isLoadingSubmit={loadingGenerateCode || loadingSubmit}
          onClose={onToggleModalConfirmation}
          open={isOpenModalConfirmation}
          onSubmit={onSubmitData}
          type={isTypeSubmit}
        />
      </Card>
    </Stack>
  )
}

export default AddUom
