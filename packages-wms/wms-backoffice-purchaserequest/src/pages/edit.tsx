/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Box,
  Button,
  Grid,
  Typography,
  TextField,
  Paper,
  TableContainer,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Table,
  Chip,
  Autocomplete,
  debounce,
  Breadcrumbs,
  Stack,
  tableCellClasses,
  styled
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add } from '@mui/icons-material'

/* Third Party Imports */
import { isFuture, isToday } from 'date-fns'
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { useForm, Controller, useFieldArray, FormProvider } from 'react-hook-form'
import { OrderDetails, ModalConfirmation } from 'src/components'
import {
  useGetDetailPurchaseRequest,
  useGetMasterWarehouseBranch,
  useGetDropdownProduct,
  useSubmitPurchaseRequest,
  useSubmitDraftPurchaseRequest
} from 'src/hooks'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/purchase-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Order Request</Typography>
  </Link>,
  <Link key='3' href='/wms/purchase-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Purchase Request</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Purchase Request
  </Typography>
]

type IProps = {
  purchaseRequestId: string
}

interface IFormInput {
  purchaseRequestId: string
  purchaseRequestCode: string
  purchaseRequestDate: string
  requiredDate: string
  additionalInfo: string
  masterWarehouseId: number
  purchaseRequestStatus: string
  notes: string | null
  notesDate: string | null
  notesBy: string | null
  masterWarehouse?: IWarehouseList | null
  productList: IProductList[]
  conversionValue: number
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

const EditPurchaseRequest: React.FC<IProps> = props => {
  /* Route Params */
  const { purchaseRequestId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Hooks State */
  const [typeSubmit, setTypeSubmit] = useState<string>('')
  const [isModalConfirmation, setIsModalConfirmation] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [optionsWarehouse, setOptionsWarehouse] = useState<IWarehouseList[]>([])
  const [searchBranch, setSearchBranch] = useState<string>('')
  const [productListQuery, setProductListQuery] = useState<{ code: string; name: string }>({
    code: '',
    name: ''
  })
  const [isWithdrawn, setIsWithdrawn] = useState<boolean>(false)
  const [optionsProductMaterial, setOptionsProductMaterial] = useState<IProductListDropdown[]>([])
  const [availableOptionsProductMaterial, setAvailableOptionsProductMaterial] = useState<IProductListDropdown[]>([])
  const [selectedProductMaterialIds, setSelectedProductMaterialIds] = useState<number[]>([])
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)

  /* Queries */
  const dataDetailPurchaseRequest = useGetDetailPurchaseRequest({ purchaseRequestId })
  const { data: detailPurchaseRequest, isSuccess: isGetDetailPurchaseRequestSuccess } = dataDetailPurchaseRequest
  const { data: getBranchWarehouse, isSuccess: isSuccessGetBranchWarehouse } = useGetMasterWarehouseBranch({
    search: searchBranch
  })
  const { data: getDropdownProduct, isSuccess: isSuccessGetDropdownProduct } = useGetDropdownProduct(productListQuery)

  /* Mutations */
  const { mutate: mutationSubmit, isLoading: loadingSubmit } = useSubmitPurchaseRequest()
  const { mutate: mutationDraft, isLoading: loadingDraft } = useSubmitDraftPurchaseRequest()

  /* Stores Useform */
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      purchaseRequestStatus: '',
      productList: [
        {
          productId: 0,
          productCode: '',
          productName: '',
          qty: 0,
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
    setValue,
    watch,
    control,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isValid }
  } = useFormMethods

  const { fields, append, remove } = useFieldArray({
    name: 'productList',
    control
  })

  const [masterWarehouse, purchaseRequestStatus, notesBy, notes, notesDate, productList] = watch([
    'masterWarehouse',
    'purchaseRequestStatus',
    'notesBy',
    'notes',
    'notesDate',
    'productList'
  ])

  /* Side Effects */
  useEffect(() => {
    if (isGetDetailPurchaseRequestSuccess) {
      const res = detailPurchaseRequest?.data?.data
      if (res.purchaseRequestStatus.toLocaleLowerCase() === 'withdraw') {
        setIsWithdrawn(true)
      }
      setValue('purchaseRequestId', res.purchaseRequestId)
      setValue('purchaseRequestCode', res.purchaseRequestCode)
      setValue('masterWarehouse', res.masterWarehouse)
      setValue('purchaseRequestStatus', res.purchaseRequestStatus)
      setValue('notes', res.notes)
      setValue('notesBy', res.notesBy)
      setValue('notesDate', res.notesDate)
      setValue('purchaseRequestDate', res.purchaseRequestDate)
      setValue('additionalInfo', res.additionalInfo)
      setValue('requiredDate', dayjs(res.requiredDate).format('YYYY-MM-DD'))
      setValue('productList', res.productList)
      res.productList.forEach((el, idx) => {
        setValue(`productList.${idx}.product`, {
          masterProductId: el.masterProductId,
          productCode: el.productCode,
          productName: el.productName,
          baseUOM: el.baseUnitOfMeasure
        })
        setValue(`productList.${idx}.itemUom`, {
          productId: el.productId,
          conversionValue: el.conversionValue,
          unitOfMeasureName: el.unitOfMeasure,
          uOMLevel: 1
        })
      })
      setSelectedProductMaterialIds(res.productList.map(product => product.masterProductId))
    }
    if (isSuccessGetBranchWarehouse) {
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
  }, [
    detailPurchaseRequest,
    getBranchWarehouse?.data?.data,
    isGetDetailPurchaseRequestSuccess,
    isSuccessGetBranchWarehouse,
    setValue
  ])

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
  const onToggleModalConfirmation = () => setIsModalConfirmation(prev => !prev)

  const onSubmitData = async () => {
    const action = {
      targetMutation: typeSubmit === 'draft' ? mutationDraft : mutationSubmit,
      successMessage: typeSubmit === 'draft' ? 'Purchase Request Saved As Draft' : 'Purchase Request Successfully Added'
    }

    const payload = {
      purchaseRequestId: getValues().purchaseRequestId,
      purchaseRequestDate: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      requiredDate: dayjs(new Date(getValues()?.requiredDate)).format('YYYY-MM-DD HH:mm:ss'),
      masterWarehouseId: getValues().masterWarehouse?.masterWarehouseId,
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
        conversionValue: el.conversionValue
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

  const onSubmit = (type: string) => {
    setTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
  }

  const onSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => [...prev, masterProductId])
  }

  const onRemoveSelectedProductMaterial = (masterProductId: number) => {
    setSelectedProductMaterialIds(prev => prev.filter(id => id !== masterProductId))
  }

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

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  if (!isGetDetailPurchaseRequestSuccess) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Purchase Request Edit'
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
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>PR Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography fontWeight={500}>{watch('purchaseRequestCode') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={isWithdrawn ? 3 : 8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Chip size='small' label={purchaseRequestStatus} color={isWithdrawn ? 'error' : 'primary'} />
                </Box>
              </Grid>
              {isWithdrawn && (
                <Grid item xs={12} md={5}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Revision Note</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>
                      {' '}
                      {notes !== '' && notesDate !== '' && notesBy !== ''
                        ? `${dayjs(notesDate).format(
                            'DD MMM YYYY'
                          )} This Request has been ${purchaseRequestStatus} by ${notesBy} note that : ${notes}`
                        : '-'}
                    </Typography>
                  </Box>
                </Grid>
              )}
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>PR Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography fontWeight={500}> {dayjs().format('DD MMM YYYY')}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={3}>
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
                  {optionsWarehouse.length > 1 && !isWithdrawn ? (
                    <Controller
                      control={control}
                      name='masterWarehouse'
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
                            setValue('masterWarehouse', value)
                          }}
                          getOptionLabel={(options: IWarehouseList) => options.masterWarehouseName}
                          isOptionEqualToValue={(options, value) =>
                            options.masterWarehouseId === value.masterWarehouseId
                          }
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
                    <Typography fontWeight={500}>{masterWarehouse?.masterWarehouseName}</Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} sm={5}>
                <Controller
                  name='requiredDate'
                  control={control}
                  rules={{
                    required: { value: true, message: 'This field is required' },
                    validate: {
                      min: date => isToday(new Date(date)) || isFuture(new Date(date)) || 'Invalid Date'
                    }
                  }}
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
                        disabled={isWithdrawn}
                        renderInput={params => (
                          <TextField
                            {...params}
                            disabled={isWithdrawn}
                            onMouseDown={() => setOpenDatePicker(true)}
                            error={Boolean(get(errors, 'requiredDate', null))}
                            helperText={get(errors, 'requiredDate.message', null)}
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
                <Controller
                  name='additionalInfo'
                  control={control}
                  defaultValue={''}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label='Additional Info'
                      id='outlined-search'
                      InputLabelProps={{ shrink: true }}
                      className='form-control'
                      fullWidth
                      disabled={isWithdrawn}
                      placeholder='Write Here'
                      error={Boolean(get(errors, 'additionalInfo', null))}
                      helperText={errors.additionalInfo?.message}
                    />
                  )}
                />
              </Grid>
            </Grid>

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
                        {!isWithdrawn && <StyledTableCell>Action</StyledTableCell>}
                        <StyledTableCell>Item Code</StyledTableCell>
                        <StyledTableCell>Item Name</StyledTableCell>
                        <StyledTableCell>Request QTY</StyledTableCell>
                        <StyledTableCell>Request UOM</StyledTableCell>
                        <StyledTableCell>QTY Base UOM</StyledTableCell>
                        <StyledTableCell>Base UOM</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {isWithdrawn ? (
                        productList.map((el, idx) => (
                          <TableRow>
                            <TableCell>{idx + 1}</TableCell>
                            <TableCell>{el.productCode}</TableCell>
                            <TableCell>{el.productName}</TableCell>
                            <TableCell style={{ width: 200 }}>
                              <Controller
                                control={control}
                                name={`productList.${idx}.qty`}
                                defaultValue={0}
                                rules={{ required: true }}
                                render={({ field: { onChange, ...rest } }) => (
                                  <TextField
                                    {...rest}
                                    InputLabelProps={{ shrink: true }}
                                    size='small'
                                    label='Quantity'
                                    className='form-control'
                                    placeholder='Enter Quantity'
                                    fullWidth
                                    onChange={e => {
                                      onChange(e.target.value)
                                      setValue(
                                        `productList.${idx}.qtyBaseUnitOfMeasure`,
                                        Number(e.target.value) * el?.conversionValue
                                      )
                                    }}
                                    error={Boolean(get(errors, `productList.${idx}.qty`, ''))}
                                  />
                                )}
                              />
                            </TableCell>
                            <TableCell>{el.unitOfMeasure}</TableCell>
                            <TableCell>{el.qtyBaseUnitOfMeasure}</TableCell>
                            <TableCell>{el.baseUnitOfMeasure}</TableCell>
                          </TableRow>
                        ))
                      ) : (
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
                                        qty: 0,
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
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
            {!isWithdrawn && (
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
                        masterProductId: 0,
                        productId: 0,
                        productCode: '',
                        productName: '',
                        qty: 0,
                        unitOfMeasure: '',
                        baseUnitOfMeasure: '',
                        qtyBaseUnitOfMeasure: null,
                        conversionValue: 0
                      })
                    }}
                  >
                    Add More
                  </Button>
                </Box>
              </Grid>
            )}
            <Box>
              <Box display='flex' justifyContent='flex-end' columnGap={4} mt={5}>
                {!isWithdrawn && (
                  <LoadingButton
                    loading={loadingDraft}
                    disabled={loadingSubmit || isSubmitBtn}
                    size='large'
                    variant='outlined'
                    onClick={handleSubmit(() => {
                      onSubmit('draft')
                    })}
                  >
                    Save as Draft
                  </LoadingButton>
                )}
                <LoadingButton
                  loading={loadingSubmit}
                  disabled={loadingDraft || isSubmitBtn}
                  size='large'
                  variant='contained'
                  onClick={handleSubmit(() => {
                    onSubmit('submit')
                  })}
                >
                  Submit
                </LoadingButton>
              </Box>
            </Box>
          </form>
        </CardContent>
        <ModalConfirmation
          isDisabled={loadingDraft || isSubmitBtn || loadingSubmit}
          isLoadingSubmit={loadingSubmit || loadingDraft}
          onClose={onToggleModalConfirmation}
          open={isModalConfirmation}
          onSubmit={onSubmitData}
          type={typeSubmit}
        />
      </Card>
    </Stack>
  )
}

export default EditPurchaseRequest
