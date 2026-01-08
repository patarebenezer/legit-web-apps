/* React Imports */
import React, { useState, useEffect, useMemo, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  Grid,
  Box,
  Typography,
  Breadcrumbs,
  Stack,
  CardContent,
  TextField,
  Autocomplete,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  tableCellClasses,
  Paper,
  Chip
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useForm, Controller, useFieldArray, FormProvider } from 'react-hook-form'
import { isFuture, isToday } from 'date-fns'

/* Custom Package Improts */
import {
  useGetListCustomer,
  useGetListProduct,
  usePostDraftSubmit,
  usePostSubmit,
  useGetDetailSalesOrder,
  useDeleteDraft,
  useGetListMasterWarehouseIds
} from 'src/hooks'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import * as Utils from '@backoffice/utils'
import { OrderDetails, ModalConfirmation, ModalDelete, ModalDraftLimit } from 'src/components'

/* Types Imports */
import {
  IListMasterWarehouse,
  IListCustomer,
  IListProduct,
  IListUOM,
  ITypePriceProduct,
  IListSite,
  IListMasterWarehouseId
} from 'src/types'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Sales
    </Typography>
  </Link>,
  <Link passHref href='/wms/sales-order-request'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Sales Order
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Sales Order
  </Typography>
]

interface IProps {
  salesOrderId: string
}

interface ISalesTransferDetail {
  product?: IListProduct | null
  masterProductId: string
  qtyUnit: string
  unitOfMeasure: IListUOM | null
  unitPrice: ITypePriceProduct | null
  totalPrice: string | number
}

type IFormInput = {
  masterWarehouseId: IListMasterWarehouseId | null
  masterWarehouse: IListMasterWarehouse | null
  deliveryDate: string
  salesOrderNumber: string
  poNumber: string | null
  additionalInfo: string
  customer: IListCustomer | null
  salesOrderProductList: ISalesTransferDetail[]
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const EditSalesOrder: React.FC<IProps> = props => {
  const { salesOrderId } = props

  // Variables
  const FORM_DEFAULT_VALUES: IFormInput = useMemo(
    () => ({
      salesOrderNumber: '',
      masterWarehouseId: null,
      masterWarehouse: null,
      deliveryDate: '',
      poNumber: '',
      additionalInfo: '',
      customer: null,
      salesOrderProductList: [
        { masterProductId: '', product: null, qtyUnit: '', unitOfMeasure: null, totalPrice: '', unitPrice: null }
      ]
    }),
    []
  )

  // Hooks
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  // State
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [customerListQuery, setCustomerListQuery] = useState({ code: '', name: '' })
  const [productListQuery, setProductListQuery] = useState({ code: '', name: '', sites: selectedSite?.sitesCode })
  const [selectedMasterProductIds, setSelectedMasterProductIds] = useState<number[]>([])
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [typeSubmit, setTypeSubmit] = useState<string>('')
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false)
  const [isOpenModalLimit, setIsOpenModalLimit] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  // UseForm
  const useFormMethods = useForm<IFormInput>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const {
    setValue,
    control,
    getValues,
    handleSubmit,
    reset,
    resetField,
    watch,
    setError,
    clearErrors,
    formState: { errors, isValid, dirtyFields }
  } = useFormMethods

  const isTypeField =
    dirtyFields?.masterWarehouseId ||
    dirtyFields?.additionalInfo ||
    dirtyFields?.customer ||
    dirtyFields?.masterWarehouse ||
    dirtyFields?.poNumber ||
    dirtyFields?.salesOrderProductList ||
    dirtyFields?.deliveryDate

  const { fields, remove, append } = useFieldArray({
    name: 'salesOrderProductList',
    control
  })

  const masterWarehouseId = watch('masterWarehouseId')

  // Queries
  const dataMasterWarehouseList = useGetListMasterWarehouseIds({
    sites: selectedSite?.sitesCode,
    search: searchWarehouseById
  })
  const { data: masterWarehouseIds, isSuccess: successMasterWarehouseIds } = dataMasterWarehouseList
  const dataDetailSalesOrder = useGetDetailSalesOrder({ salesOrderId })
  const { data: detailSalesOrdeData, isSuccess: isSuccessDetailSalesOrder } = dataDetailSalesOrder
  const dataCustomerList = useGetListCustomer(customerListQuery)
  const { data: customerListData, isSuccess: successCustomerList } = dataCustomerList
  const dataProductList = useGetListProduct({
    ...productListQuery,
    firstMasterWarehouse: masterWarehouseId?.masterWarehouseId
  })
  const { data: productList, isSuccess: isProductListFetchingSuccess } = dataProductList

  // Mutation
  const { mutate: mutationSubmit, isLoading: loadingSubmit } = usePostSubmit()
  const { mutate: mutationDraft, isLoading: loadingDraft } = usePostDraftSubmit()
  const { mutate: mutationDeleteDraft, isLoading: loadingDeleteDraft } = useDeleteDraft()

  // Side Effect
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (successMasterWarehouseIds) {
      setWarehouseIds(prev =>
        prev.concat(masterWarehouseIds?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [masterWarehouseIds?.data, successMasterWarehouseIds])

  useEffect(() => {
    if (isSuccessDetailSalesOrder) {
      const responseData = detailSalesOrdeData.data
      const formatWarehouse = {
        masterWarehouseId: responseData.masterWarehouseId,
        masterWarehouseCode: responseData.masterWarehouseCode,
        masterWarehouseName: responseData.masterWarehouseName,
        persona: responseData.persona,
        isMaintainExpiredDate: true
      }
      setValue('masterWarehouseId', formatWarehouse)
      setValue('salesOrderNumber', responseData.salesOrderNumber)
      setValue('poNumber', responseData.purchaseOrderNumber || '')
      setValue('deliveryDate', responseData.deliveryDate ? dayjs(responseData.deliveryDate).format('YYYY-MM-DD') : '')
      setValue(
        'customer',
        responseData.customerId
          ? {
              customerId: responseData.customerId,
              address: '',
              name: responseData.customerName,
              code: responseData.customerCode
            }
          : null
      )
      setValue('additionalInfo', responseData.additionalInfo === '-' ? '' : responseData.additionalInfo)

      const formattedProductList = responseData.salesOrderProductList.map(el => ({
        masterProductId: el.masterProductId.toString(),
        qtyUnit: el.qty ? el.qty.toString() : '',
        unitPrice: {
          isRegister: true,
          price: el?.price
        } as ITypePriceProduct,
        totalPrice: el.qty * el.price,
        unitOfMeasure: {
          productId: el.productId,
          productName: el.productName,
          unitOfMeasureName: el.uOM,
          conversionValue: 0
        } as IListUOM,
        product: {
          productId: el.productId,
          productName: el.productName,
          productCode: el.productCode,
          baseUOM: el.uOM,
          masterProductId: el.masterProductId
        } as IListProduct
      }))

      const productListEmpty = [
        { masterProductId: '', product: null, qtyUnit: '', unitOfMeasure: null, totalPrice: '', unitPrice: null }
      ]

      setValue(
        'salesOrderProductList',
        responseData.salesOrderProductList.length > 0 ? formattedProductList : productListEmpty
      )
    }
  }, [detailSalesOrdeData?.data, isSuccessDetailSalesOrder, setValue])

  // Functions
  const onToggleModalConfirmation = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleModalDelete = () => setIsOpenModalDelete(prev => !prev)
  const onSearchWarehouseById = debounce((text: string) => {
    setSearchWarehouseById(text)
  }, 1000)

  const onToggleModalLiimit = useCallback(() => {
    setIsOpenModalLimit(prev => !prev)
  }, [])

  const showConfirmationModalDraft = (type: string) => {
    if (errors.salesOrderProductList) {
      return
    }
    if (!getValues()?.masterWarehouseId) {
      setError('masterWarehouseId', {
        type: 'required'
      })
      return
    }
    setTypeSubmit(type)
    onToggleModalConfirmation()
  }

  const handleProductSearch = debounce((value: string, type: string) => {
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

  const handleCustomerSearch = debounce((value: string, type: string) => {
    setCustomerListQuery({
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    })
  }, 1000)

  const availableProductOptions = useMemo(() => {
    if (isProductListFetchingSuccess) {
      return productList.data.filter(product => !selectedMasterProductIds.includes(product.masterProductId))
    }
  }, [isProductListFetchingSuccess, selectedMasterProductIds, productList])

  const handleProductSelect = (value: IListProduct | null, fieldValue: IListProduct | null) => {
    if (value?.masterProductId) {
      if (fieldValue?.masterProductId) {
        setSelectedMasterProductIds(prev => prev.filter(id => id !== fieldValue.masterProductId))
      }
      setSelectedMasterProductIds(prev => [...prev, value.masterProductId])
    } else {
      if (fieldValue?.masterProductId) {
        setSelectedMasterProductIds(prev => prev.filter(id => id !== fieldValue.masterProductId))
      }
    }
  }

  const onSubmitData = () => {
    const payload = {
      salesOrderId: salesOrderId,
      masterWarehouseId: getValues()?.masterWarehouseId?.masterWarehouseId.toString() as string,
      purchaseOrderNumber: getValues()?.poNumber as string,
      customerId: getValues()?.customer ? (getValues()?.customer?.customerId as string) : '',
      deliveryDate: getValues()?.deliveryDate
        ? (dayjs(new Date(getValues()?.deliveryDate)).format('YYYY-MM-DD') as string)
        : '',
      additionalInfo: (getValues()?.additionalInfo as string) || '',
      salesOrderProductList: getValues()?.salesOrderProductList.map(el => ({
        productId: el.unitOfMeasure ? (el.unitOfMeasure?.productId.toString() as string) : '',
        qty: el.qtyUnit.toString() as string,
        price: el.unitPrice?.price.toString() as string,
        masterProductId: el?.product ? el?.masterProductId.toString() : ''
      }))
    }

    const action = {
      targetMutation: typeSubmit === 'draft' ? mutationDraft : mutationSubmit,
      successMessage: typeSubmit === 'draft' ? 'Sales Order Saved as Draft' : 'Sales Order Successfully Added',
      payloadMutation: payload
    }

    action.targetMutation(
      { ...action.payloadMutation },
      {
        onSuccess: (data: any) => {
          onToggleModalConfirmation()
          if (data?.data.data === 'DRAFT_LIMIT_EXCEEDED') {
            onToggleModalLiimit()
            return
          }
          if (data) {
            setSubmitBtn(true)
            router.push('/wms/sales-order-request')
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: action.successMessage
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

  const onDeleteDraft = useCallback(() => {
    mutationDeleteDraft(salesOrderId, {
      onSuccess(data) {
        onToggleModalDelete()
        if (data) {
          router.push('/wms/sales-order-request')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Delete Draft'
            })
          )
        }
      }
    })
  }, [dispatch, mutationDeleteDraft, router, salesOrderId])

  const onSubmit = async (type: string) => {
    setTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
  }

  const renderStatus = (status: string) => {
    const lowerCase = status.toLocaleLowerCase()
    switch (lowerCase) {
      case 'new':
        return <Chip size='small' label='New' color='info' />
      case 'draft':
        return <Chip size='small' label='Draft' color='primary' />
      case 'withdraw':
        return <Chip size='small' label='Withdraw' color='error' />
      case 'authorized':
        return <Chip size='small' label='Authorized' color='success' />
      default:
        return <Chip size='small' label={status} color='secondary' />
    }
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Edit Sales Order'
          action={
            <LoadingButton
              size='large'
              variant='outlined'
              loading={isNavigatingBack}
              onClick={() => {
                router.back()
                setIsNavigatingBack(true)
              }}
            >
              Back
            </LoadingButton>
          }
        />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>SO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{watch('salesOrderNumber') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {isSuccessDetailSalesOrder && renderStatus(dataDetailSalesOrder.data.data.status)}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {warehouseByIds.length === 1 ? (
                    masterWarehouseId?.masterWarehouseName
                  ) : (
                    <Controller
                      control={control}
                      name='masterWarehouseId'
                      defaultValue={null}
                      rules={{ required: true }}
                      render={({ field: { onChange, ...rest } }) => (
                        <Autocomplete
                          {...rest}
                          fullWidth
                          autoHighlight
                          options={masterWarehouseIds?.data ?? []}
                          getOptionLabel={option => option.masterWarehouseName || ''}
                          isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                          onChange={(_, value) => {
                            if (value) {
                              clearErrors('masterWarehouseId')
                            }
                            resetField('salesOrderProductList')
                            onChange(value)
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              size='small'
                              error={!!errors?.masterWarehouseId}
                              onChange={e => onSearchWarehouseById(e.target.value)}
                              onBlur={() => onSearchWarehouseById('')}
                            />
                          )}
                        />
                      )}
                    />
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Sales Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {dataDetailSalesOrder.data?.data.salesDate
                      ? dayjs(dataDetailSalesOrder.data?.data.salesDate).format('DD MMM YYYY')
                      : '-'}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Grid container spacing={2} sx={{ mb: 7 }}>
              <Grid item xs={12} md={3}>
                <Controller
                  name='poNumber'
                  control={control}
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label='Customer PO Number'
                      id='outlined-search'
                      className='form-control'
                      fullWidth
                      error={Boolean(get(errors, 'poNumber', null))}
                      helperText={get(errors, 'poNumber', null) ? 'This field is required' : ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  control={control}
                  name='customer'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      value={fieldValue}
                      options={successCustomerList ? customerListData.data : []}
                      getOptionLabel={(option: IListCustomer) => option.code || ''}
                      isOptionEqualToValue={(option, value) => option.customerId === value.customerId}
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      sx={{ width: '100%' }}
                      renderOption={(props, option) => {
                        return (
                          <li {...props} key={option.customerId}>
                            {option.code}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Customer Code'
                          onChange={e => handleCustomerSearch(e.target.value, 'code')}
                          onBlur={() => handleCustomerSearch('', 'code')}
                          error={Boolean(get(errors, 'customer', null))}
                          helperText={get(errors, 'customer', null) ? 'This field is required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  control={control}
                  name='customer'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      value={fieldValue}
                      options={successCustomerList ? customerListData.data : []}
                      getOptionLabel={(option: IListCustomer) => option.name || ''}
                      isOptionEqualToValue={(option, value) => option.customerId === value.customerId}
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      sx={{ width: '100%' }}
                      renderOption={(props, option) => {
                        return (
                          <li {...props} key={option.customerId}>
                            {option.name}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Customer Name'
                          onChange={e => handleCustomerSearch(e.target.value, 'name')}
                          onBlur={() => handleCustomerSearch('', 'name')}
                          error={Boolean(get(errors, 'customer', null))}
                          helperText={get(errors, 'customer', null) ? 'This field is required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Controller
                  name='deliveryDate'
                  control={control}
                  rules={{
                    required: { value: true, message: 'This Field is required' },
                    validate: {
                      min: date => isToday(new Date(date)) || isFuture(new Date(date)) || 'Invalid Date'
                    }
                  }}
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Delivery Date'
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
                            error={Boolean(get(errors, 'deliveryDate', null))}
                            helperText={get(errors, 'deliveryDate.message', null)}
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
              <Grid item md={12}>
                <Controller
                  name='additionalInfo'
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <>
                      <TextField
                        id='outlined-basic'
                        label='Additional Info'
                        variant='outlined'
                        fullWidth
                        value={value ?? ''}
                        inputProps={{ maxLength: 120 }}
                        onChange={onChange}
                        error={Boolean(get(errors, 'additionalInfo', null))}
                        helperText={get(errors, 'additionalInfo', null) ? 'Additional Info is required.' : ''}
                      />
                      <Typography align='right' marginTop={1}>
                        {getValues('additionalInfo') ? getValues('additionalInfo').length : 0} / 120
                      </Typography>
                    </>
                  )}
                />
              </Grid>
            </Grid>
            <Grid item md={12} mb={5}>
              <Typography mb={3}>Details</Typography>
              <TableContainer component={Paper}>
                <Table aria-label='collapsible table'>
                  <TableHead>
                    <TableRow>
                      <StyledTableCell align='center'>Action</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 225 }}>Item Code</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 300 }}>Item Name</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 225 }}>Order Qty</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 225 }}>UOM</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 225 }}>Unit Price</StyledTableCell>
                      <StyledTableCell sx={{ minWidth: 225 }}>Total Price</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    <FormProvider {...useFormMethods}>
                      {fields.map((field, index) => (
                        <OrderDetails
                          key={field.id}
                          index={index}
                          options={availableProductOptions}
                          onProductSearchChange={handleProductSearch}
                          onProductSelect={handleProductSelect}
                          onDeleteRowClick={() => {
                            if (fields.length === 1) {
                              return reset(formValues => ({
                                ...formValues,
                                salesOrderProductList: [
                                  {
                                    masterProductId: '',
                                    product: null,
                                    qtyUnit: '',
                                    unitOfMeasure: null,
                                    totalPrice: '',
                                    unitPrice: null
                                  }
                                ]
                              }))
                            }
                            const product = getValues(`salesOrderProductList.${index}.product`)
                            if (product) {
                              setSelectedMasterProductIds(prev => prev.filter(id => id !== product.masterProductId))
                            }
                            remove(index)
                          }}
                        />
                      ))}
                    </FormProvider>
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>
            <Grid item display='flex' alignItems='center' justifyContent='center'>
              <Grid item md={6}>
                <Button
                  variant='outlined'
                  color='secondary'
                  startIcon={<Add />}
                  fullWidth
                  sx={{ width: '100%' }}
                  onClick={() =>
                    append({
                      masterProductId: '',
                      product: null,
                      qtyUnit: '',
                      unitOfMeasure: null,
                      totalPrice: '',
                      unitPrice: null
                    })
                  }
                >
                  ADD MORE
                </Button>
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              <Grid item>
                <LoadingButton size='large' variant='contained' color='error' onClick={onToggleModalDelete}>
                  Delete Draft
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='outlined'
                  disabled={loadingSubmit || isSubmitBtn || !isTypeField}
                  loading={loadingDraft}
                  onClick={() => showConfirmationModalDraft('draft')}
                >
                  Save As Draft
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='contained'
                  disabled={loadingDraft || isSubmitBtn}
                  loading={loadingSubmit}
                  onClick={handleSubmit(() => onSubmit('submit'))}
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
        <ModalConfirmation
          isDisabled={isSubmitBtn}
          isLoadingSubmit={loadingSubmit || loadingDraft}
          onClose={onToggleModalConfirmation}
          open={isOpenModalConfirmation}
          onSubmit={onSubmitData}
          type={typeSubmit}
        />
        <ModalDelete
          isLoadingSubmit={loadingDeleteDraft}
          onClose={onToggleModalDelete}
          open={isOpenModalDelete}
          onSubmit={onDeleteDraft}
        />
        <ModalDraftLimit onClose={onToggleModalLiimit} open={isOpenModalLimit} />
      </Card>
    </Stack>
  )
}

export default EditSalesOrder
