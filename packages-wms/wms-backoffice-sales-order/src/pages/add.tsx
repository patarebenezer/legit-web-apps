/* React Imports */
import React, { useEffect, useState, useMemo, useCallback } from 'react'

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
  Paper
} from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { Add, NavigateNext } from '@mui/icons-material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { useForm, Controller, FormProvider, useFieldArray } from 'react-hook-form'

/* Custom Imports */
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { OrderDetails, ModalConfirmation, ModalDraftLimit } from 'src/components'
import {
  useGetListCustomer,
  useGetListProduct,
  usePostDraftSubmit,
  usePostSubmit,
  useGetListMasterWarehouseIds
} from 'src/hooks'

/* Type Imports */
import type { IListCustomer, IListProduct, IFormInput, IListSite } from 'src/types'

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
    Add New Sales Order
  </Typography>
]

type IPropsAdd = {
  dynamicRoute: string
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddUom: React.FC<IPropsAdd> = props => {
  const { dynamicRoute } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  // Variables
  const FORM_DEFAULT_VALUES: IFormInput = useMemo(
    () => ({
      masterWarehouseId: null,
      masterWarehouse: null,
      deliveryDate: '',
      poNumber: '',
      additionalInfo: '',
      customer: null,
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
    }),
    []
  )

  // State
  const [typeSubmit, setTypeSubmit] = useState<string>('')
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [customerListQuery, setCustomerListQuery] = useState({ code: '', name: '' })
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: '' as string | undefined
  })
  const [selectedMasterProductIds, setSelectedMasterProductIds] = useState<number[]>([])
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)
  const [isNavigatingBack, setIsNavigatingBack] = useState<boolean>(false)
  const [isOpenModalLimit, setIsOpenModalLimit] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  // Hooks
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const useFormMethods = useForm<IFormInput>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const {
    control,
    getValues,
    handleSubmit,
    setValue,
    reset,
    resetField,
    watch,
    setError,
    clearErrors,
    formState: { errors, isValid, dirtyFields }
  } = useFormMethods

  const { fields, remove, append } = useFieldArray({
    name: 'salesOrderProductList',
    control
  })

  const masterWarehouseId = watch('masterWarehouseId')

  const isTypeField =
    dirtyFields?.masterWarehouseId ||
    dirtyFields?.additionalInfo ||
    dirtyFields?.customer ||
    dirtyFields?.masterWarehouse ||
    dirtyFields?.poNumber ||
    dirtyFields?.salesOrderProductList ||
    dirtyFields?.deliveryDate

  // Queries
  const dataMasterWarehouseList = useGetListMasterWarehouseIds({
    sites: selectedSite?.sitesCode,
    search: searchWarehouseById
  })
  const { data: masterWarehouseIds, isSuccess: successMasterWarehouseIds } = dataMasterWarehouseList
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

  // UseEffect
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (successMasterWarehouseIds) {
      setWarehouseIds(prev =>
        prev.concat(masterWarehouseIds?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [masterWarehouseIds?.data, successMasterWarehouseIds])

  useEffect(() => {
    if (successMasterWarehouseIds && warehouseByIds.length === 1) {
      setValue('masterWarehouseId', masterWarehouseIds.data[0])
    }
  }, [setValue, successMasterWarehouseIds, masterWarehouseIds, warehouseByIds.length])

  // Functions
  const onToggleModalConfirmation = () => setIsOpenModalConfirmation(prev => !prev)

  const onSearchWarehouseById = debounce((text: string) => {
    setSearchWarehouseById(text)
  }, 1000)

  const onToggleModalLimit = useCallback(() => {
    setIsOpenModalLimit(prev => !prev)
  }, [])

  const availableProductOptions = useMemo(() => {
    if (isProductListFetchingSuccess) {
      return productList.data.filter(product => !selectedMasterProductIds.includes(product.masterProductId))
    }
  }, [isProductListFetchingSuccess, selectedMasterProductIds, productList])

  const handleProductSearch = debounce((value: string, type: string) => {
    setProductListQuery(prev => ({
      ...prev,
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    }))
  }, 1000)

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

  const handleCustomerSearch = debounce((value: string, type: string) => {
    setCustomerListQuery({
      code: type === 'code' ? value : '',
      name: type === 'name' ? value : ''
    })
  }, 1000)

  const onSubmitData = () => {
    const payload = {
      salesOrderId: '',
      masterWarehouseId: getValues()?.masterWarehouseId?.masterWarehouseId.toString() as string,
      purchaseOrderNumber: getValues()?.poNumber as string,
      customerId: getValues()?.customer ? (getValues()?.customer?.customerId as string) : '',
      deliveryDate: getValues()?.deliveryDate
        ? (dayjs(new Date(getValues()?.deliveryDate)).format('YYYY-MM-DD') as string)
        : '',
      additionalInfo: (getValues()?.additionalInfo as string) || '',
      salesOrderProductList: dirtyFields?.salesOrderProductList
        ? getValues()?.salesOrderProductList.map(el => ({
            productId: el.unitOfMeasure ? (el.unitOfMeasure?.productId.toString() as string) : '',
            qty: el.qtyUnit.toString() as string,
            price: el.unitPrice?.price.toString() as string,
            masterProductId: el?.product ? el?.masterProductId.toString() : ''
          }))
        : []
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
            onToggleModalLimit()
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

  const onSubmit = (type: string) => {
    setTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
  }

  // Effects
  useEffect(() => {
    reset(FORM_DEFAULT_VALUES)
    setProductListQuery(prev => ({
      ...prev,
      sites: selectedSite?.sitesCode
    }))
  }, [reset, selectedSite, FORM_DEFAULT_VALUES])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Add New Sales Order' />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>SO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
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
                  <Typography>-</Typography>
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
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Delivery Date'
                        value={value || null}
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
                            helperText={get(errors, 'deliveryDate', null) ? 'This Field is required.' : ''}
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
                        {getValues('additionalInfo').length} / 120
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
                      <StyledTableCell sx={{ minWidth: 225 }}>Selling Price</StyledTableCell>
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
        <ModalDraftLimit onClose={onToggleModalLimit} open={isOpenModalLimit} />
      </Card>
    </Stack>
  )
}

export default AddUom
