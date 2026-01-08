/* React Imports */
import React, { useMemo, useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Button,
  Typography,
  TextField,
  Autocomplete,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  tableCellClasses,
  Paper,
  Chip,
  Box,
  Breadcrumbs,
  Stack,
  Tooltip,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add, DeleteOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { formatData } from 'src/helpers/formatData'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { formatNumber } from 'src/utils'
import { NumericFormat } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { isFuture, isToday } from 'date-fns'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, FormProvider, Controller } from 'react-hook-form'
import { EnhancedTableRow, SubmitConfirmationModal, ModalDelete } from 'src/components'
import {
  useGetListMasterWarehouseForDestination,
  useAddTransferRequestAsDraft,
  useGetListMasterWarehouseForOrigin,
  useGetListProduct,
  useGetDetailTransferRequest,
  useUpdateTransferRequest,
  useAddTransferRequest,
  useCheckItemsAvailability,
  useDeleteDraft
} from 'src/hooks'

/* Type Imports */
import type { IListMasterWarehouse, IListProduct, IListSite, IListUOM, IPropsAddTransferRequest } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Order Request</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-request' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Request</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Transfer Request
  </Typography>
]

interface IProps {
  transferRequestId: string
}

interface IFormInput {
  deliveryDate: string
  originMasterWarehouse: IListMasterWarehouse | null
  destinationMasterWarehouse: IListMasterWarehouse | null
  transferRequestCode: string | null
  transferRequestId: string | null
  notes?: string | null
  notesBy?: string | null
  notesDate?: string | null
  productList: Array<{
    product: IListProduct | null
    uom?: IListUOM | null
    qty: number | ''
    qtyBaseUnitOfMeasure: number | null
    isRegistered: boolean
    /** @default false */
    isWithdraw?: boolean
  }>
}

const EditTransferRequest: React.FC<IProps> = props => {
  const { transferRequestId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      deliveryDate: '',
      originMasterWarehouse: null,
      destinationMasterWarehouse: null,
      transferRequestCode: null,
      productList: [
        {
          product: null,
          uom: null,
          qty: '',
          qtyBaseUnitOfMeasure: null,
          isRegistered: true
        }
      ]
    }
  })

  const {
    control,
    handleSubmit,
    getValues,
    setValue,
    watch,
    resetField,
    formState: { errors }
  } = useFormMethods

  const [transferRequestCode, productListFormValue, destinationMasterWarehouse, originMasterWarehouse] = watch([
    'transferRequestCode',
    'productList',
    'destinationMasterWarehouse',
    'originMasterWarehouse'
  ])

  const { fields, append, remove } = useFieldArray({ control, name: 'productList' })

  /* States */
  const [isEverSearchDestination, setIsEverSearchDestination] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [submitSelection, setSubmitSelection] = useState('')
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [unregisteredProductList, setUnregisteredProductList] = useState<string[]>([])
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [isWithdrawn, setIsWithdrawn] = useState(false)
  const [originWarehouseSearchQuery, setOriginWarehouseSearchQuery] = useState({
    search: '',
    sites: selectedSite?.sitesCode
  })
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode
  })
  const [selectedMasterProductIds, setSelectedMasterProductIds] = useState<number[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGoingToSubmitDraft, setIsGoingToSubmitDraft] = useState(false)
  const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')

  /* Queries */
  const dataDetailTransferRequest = useGetDetailTransferRequest({ transferRequestId })
  const { data: detailTransferRequest, isSuccess: isDetailTransferRequestFetchingSuccess } = dataDetailTransferRequest

  const dataDestinationMasterWarehouseList = useGetListMasterWarehouseForDestination({
    sites: selectedSite?.sitesCode,
    search: searchWarehouseById
  })
  const { data: destinationMasterWarehouseList, isSuccess: isDestinationMasterWarehouseListFetchingSuccess } =
    dataDestinationMasterWarehouseList

  const dataOriginMasterWarehouseList = useGetListMasterWarehouseForOrigin(originWarehouseSearchQuery)
  const { data: originMasterWarehouseList } = dataOriginMasterWarehouseList

  const dataProductList = useGetListProduct({
    ...productListQuery,
    firstMasterWarehouse: destinationMasterWarehouse?.masterWarehouseId,
    secondMasterWarehouse: originMasterWarehouse?.masterWarehouseId
  })
  const { data: productList, isSuccess: isProductListFetchingSuccess } = dataProductList

  /* Mutations */
  const { mutateAsync: checkItemsAvailability } = useCheckItemsAvailability()
  const { mutateAsync: addTransferRequest, isSuccess: isSuccessRegisteringTransferRequest } = useAddTransferRequest()
  const { mutateAsync: addTransferRequestAsDraft, isSuccess: isSuccessRegisteringTransferRequestAsDraft } =
    useAddTransferRequestAsDraft()
  const { mutateAsync: updateTransferRequest, isSuccess: isSuccessUpdatingTransferRequest } = useUpdateTransferRequest({
    transferRequestId
  })
  const { mutate: mutationDelete, isLoading: loadingDelete } = useDeleteDraft()

  /* Variables */
  const availableOriginMasterWarehouseOptions = useMemo(() => {
    return originMasterWarehouseList?.data.filter(warehouse => {
      if (destinationMasterWarehouse) {
        return warehouse.masterWarehouseId !== destinationMasterWarehouse.masterWarehouseId
      }
      return true
    })
  }, [originMasterWarehouseList, destinationMasterWarehouse])

  const availableProductOptions = useMemo(() => {
    if (isProductListFetchingSuccess) {
      return productList.data.filter(product => !selectedMasterProductIds.includes(product.masterProductId))
    }
  }, [isProductListFetchingSuccess, selectedMasterProductIds, productList])

  /* Functions */
  const handleSearchWarehouse = debounce((value: string) => setSearchWarehouseById(value), 1000)

  const handleOriginWarehouseSearch = debounce((value: string) => {
    setOriginWarehouseSearchQuery(prev => ({
      ...prev,
      search: value
    }))
  }, 1000)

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
  const onToggleModalDelete = () => setIsOpenModalDelete(prev => !prev)

  const showConfirmationModal = (type: 'add' | 'draft') => {
    setSubmitSelection(type)
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = async () => {
    setIsSubmitting(true)
    setIsGoingToSubmitDraft(submitSelection === 'draft')
    try {
      if (submitSelection !== 'draft') {
        const result = (
          await checkItemsAvailability(formatData(getValues(), submitSelection === 'draft') as IPropsAddTransferRequest)
        ).data
        if (!result?.isAllRegistered) {
          const tempUnregisteredProductList = result.productList
            .filter((product: any) => !product.isRegistered)
            .map((product: any) => product.productName)
          const formattedProductList = result.productList.map((product: any) => ({
            product: {
              productId: product.productId,
              productCode: product.productCode,
              productName: product.productName,
              baseUOM: product.baseUnitOfMeasure,
              masterProductId: product.masterProductId
            } as IListProduct,
            uom: {
              productId: product.productId,
              productName: product.productName,
              unitOfMeasureName: product.unitOfMeasure,
              conversionValue: product.conversionValue
            } as IListUOM,
            qty: product.qty.toString(),
            qtyBaseUnitOfMeasure: product.qtyBaseUnitOfMeasure,
            isRegistered: product.isRegistered
          }))
          setValue('productList', formattedProductList)
          setUnregisteredProductList(tempUnregisteredProductList)
          throw new Error('Items Not Registered')
        }
      }
      const action = {
        targetMutation:
          submitSelection === 'draft'
            ? addTransferRequestAsDraft
            : isWithdrawn
            ? updateTransferRequest
            : addTransferRequest,
        successMessage:
          submitSelection === 'draft'
            ? 'Transfer Request Saved As Draft'
            : isWithdrawn
            ? 'Transfer Request Successfully Edited'
            : 'Transfer Request Successfully Added'
      }
      await action.targetMutation({
        ...(formatData(getValues(), submitSelection === 'draft') as IPropsAddTransferRequest),
        sites: submitSelection === 'draft' ? selectedSite?.sitesCode : undefined
      })
      router.push(`/wms/transfer-request`)
      setIsSubmitConfirmationModalOpen(false)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: action.successMessage
        })
      )
    } catch (err: any) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: err.message
        })
      )
    } finally {
      setIsSubmitting(false)
      setIsGoingToSubmitDraft(false)
    }
  }

  const onDeleteDraft = useCallback(() => {
    mutationDelete(transferRequestId, {
      onSuccess(data) {
        onToggleModalDelete()
        if (data) {
          router.push('/wms/transfer-request')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Delete Draft'
            })
          )
        }
      }
    })
  }, [dispatch, transferRequestId, mutationDelete, router])

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isDestinationMasterWarehouseListFetchingSuccess && !isEverSearchDestination) {
      if (destinationMasterWarehouseList.data.length === 1) {
        setValue('destinationMasterWarehouse', destinationMasterWarehouseList.data[0])
      }
    }
  }, [
    setValue,
    destinationMasterWarehouseList,
    isDestinationMasterWarehouseListFetchingSuccess,
    isEverSearchDestination
  ])

  useEffect(() => {
    if (isDetailTransferRequestFetchingSuccess) {
      const responseData = detailTransferRequest.data
      setValue('deliveryDate', responseData.deliveryDate ? dayjs(responseData.deliveryDate).format('YYYY-MM-DD') : '')
      setValue('transferRequestCode', responseData.transferRequestCode)
      setValue('transferRequestId', responseData.transferRequestId)
      setValue('originMasterWarehouse', responseData.originMasterWarehouse)
      setValue('destinationMasterWarehouse', responseData.destinationMasterWarehouse)
      responseData.notes && setValue('notes', responseData.notes)
      responseData.notesBy && setValue('notesBy', responseData.notesBy)
      responseData.notesDate && setValue('notesDate', responseData.notesDate)

      const formattedProductList = responseData.productList.map(product => ({
        product: {
          productId: product.productId,
          productCode: product.productCode,
          productName: product.productName,
          baseUOM: product.baseUnitOfMeasure,
          masterProductId: product.masterProductId
        } as IListProduct,
        uom: {
          productId: product.productId,
          productName: product.productName,
          unitOfMeasureName: product.unitOfMeasure,
          conversionValue: product.conversionValue
        } as IListUOM,
        qty: product.qty,
        qtyBaseUnitOfMeasure: product.qtyBaseUnitOfMeasure,
        isRegistered: true,
        isWithdraw: product.isWithdraw
      }))

      const productEmpty = [
        {
          product: null,
          uom: null,
          qty: '' as number | '',
          qtyBaseUnitOfMeasure: null,
          isRegistered: true
        }
      ]

      setSelectedMasterProductIds(responseData.productList.map(product => product.masterProductId))
      setValue('productList', responseData.productList.length > 0 ? formattedProductList : productEmpty)
      if (responseData.transferRequestStatus === 'WITHDRAW') setIsWithdrawn(true)
      setProductListQuery(prev => ({
        ...prev,
        secondMasterWarehouse: responseData.originMasterWarehouse?.masterWarehouseId
      }))
    }
  }, [setValue, isDetailTransferRequestFetchingSuccess, detailTransferRequest])

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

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

  const renderNotes = () => {
    if (!detailTransferRequest?.data?.notes) {
      return <Typography flexBasis='70%'>-</Typography>
    }

    return (
      <Typography display='inline' marginLeft={3}>
        {detailTransferRequest?.data?.notesDate} This request has been withdrawn by{' '}
        {detailTransferRequest?.data?.notesBy} note that: {detailTransferRequest?.data?.notes}
      </Typography>
    )
  }

  const renderDestinationList = (destinationMasterWarehouseList?: IListMasterWarehouse[]) => {
    if ((destinationMasterWarehouseList?.length === 1 && !isEverSearchDestination) || isWithdrawn) {
      return <Typography>{destinationMasterWarehouse?.masterWarehouseName ?? '-'}</Typography>
    }

    return (
      <Controller
        control={control}
        name='destinationMasterWarehouse'
        defaultValue={null}
        rules={{ required: 'Destination is required' }}
        render={({ field: { onChange, value: fieldValue, ...rest } }) => (
          <Autocomplete
            {...rest}
            autoHighlight
            value={fieldValue}
            options={destinationMasterWarehouseList || []}
            getOptionLabel={(option: IListMasterWarehouse) => option.masterWarehouseName || ''}
            isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
            fullWidth
            sx={{ maxWidth: '75%' }}
            onChange={(_, value) => {
              onChange(value)
              setValue('originMasterWarehouse', null)
              resetField('productList')
              setSelectedMasterProductIds([])
            }}
            renderInput={params => (
              <TextField
                {...params}
                placeholder='Destination'
                size='small'
                onChange={e => {
                  if (!isEverSearchDestination) setIsEverSearchDestination(true)
                  handleSearchWarehouse(e.target.value)
                }}
                onBlur={() => setSearchWarehouseById('')}
                error={!!errors.destinationMasterWarehouse}
                helperText={errors.destinationMasterWarehouse?.message}
              />
            )}
          />
        )}
      />
    )
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Edit Transfer Request'
          action={
            <LoadingButton
              loading={isNavigatingBack}
              onClick={() => {
                router.back()
                setIsNavigatingBack(true)
              }}
            >
              Cancel
            </LoadingButton>
          }
        />
        <CardContent>
          <form>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 5 }}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TR Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{transferRequestCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {isDetailTransferRequestFetchingSuccess &&
                    renderStatus(detailTransferRequest.data.transferRequestStatus)}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Revision Note</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {renderNotes()}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Destination</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {renderDestinationList(destinationMasterWarehouseList?.data || [])}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Submit Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dayjs().format('DD MMM YYYY')}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Grid container spacing={2} sx={{ mb: 7 }}>
              <Grid item xs={12} md={6}>
                <Controller
                  name='deliveryDate'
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
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='Delivery Date'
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
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='originMasterWarehouse'
                  rules={{ required: 'This is required' }}
                  defaultValue={null}
                  render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      value={fieldValue}
                      options={availableOriginMasterWarehouseOptions || []}
                      getOptionLabel={(options: IListMasterWarehouse) => options.masterWarehouseName || ''}
                      isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                      onChange={(_, value) => {
                        onChange(value)
                        resetField('productList')
                        setSelectedMasterProductIds([])
                      }}
                      fullWidth
                      disabled={isWithdrawn || !destinationMasterWarehouse}
                      renderOption={(props, option) => {
                        return (
                          <li {...props} key={option.masterWarehouseId}>
                            {option.masterWarehouseName}
                          </li>
                        )
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Select Origin'
                          label='Origin'
                          onChange={e => handleOriginWarehouseSearch(e.target.value)}
                          error={Boolean(get(errors, 'originMasterWarehouse', null))}
                          helperText={get(errors, 'originMasterWarehouse.message', '')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Typography variant='h6' mb={3}>
              Order Details
            </Typography>
            <TableContainer component={Paper} sx={{ mb: 4 }}>
              <Table aria-label='collapsible table'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell>No</StyledTableCell>
                    <StyledTableCell align='center'>Action</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 225 }}>Item Code</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 300 }}>Item Name</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 175 }}>Request Qty</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 225 }}>Request UOM</StyledTableCell>
                    <StyledTableCell align='center' sx={{ minWidth: 150 }}>
                      Qty Base UOM
                    </StyledTableCell>
                    <StyledTableCell align='center' sx={{ minWidth: 100 }}>
                      Base UOM
                    </StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <FormProvider {...useFormMethods}>
                    {fields.map((field, index) => {
                      if (!isWithdrawn) {
                        return (
                          <EnhancedTableRow
                            key={field.id}
                            index={index}
                            options={availableProductOptions}
                            onProductSearchChange={handleProductSearch}
                            onProductSelect={handleProductSelect}
                            showDeleteButton={!isWithdrawn}
                            onDeleteRowClick={() => {
                              const product = getValues(`productList.${index}.product`)
                              if (product) {
                                setSelectedMasterProductIds(prev => prev.filter(id => id !== product.masterProductId))
                              }
                              if (fields.length === 1) {
                                resetField('productList')
                                setSelectedMasterProductIds([])
                                return
                              }
                              remove(index)
                            }}
                          />
                        )
                      }

                      return (
                        <TableRow
                          sx={{ '& > *': { borderBottom: 'unset', color: field.isWithdraw ? 'red' : undefined } }}
                          key={field.id}
                        >
                          <TableCell align='center'>{index + 1}</TableCell>
                          <TableCell align='center'>
                            <Tooltip title='Delete'>
                              <IconButton onClick={() => remove(index)}>
                                <DeleteOutlined />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                          <TableCell style={{ width: 250 }}>
                            {productListFormValue?.[index]?.product?.productCode || '-'}
                          </TableCell>
                          <TableCell style={{ width: 250 }}>
                            {productListFormValue?.[index]?.product?.productName || '-'}
                          </TableCell>
                          <TableCell style={{ width: 250 }}>
                            {isWithdrawn && field.isWithdraw ? (
                              <Controller
                                control={control}
                                name={`productList.${index}.qty`}
                                rules={{ required: true }}
                                defaultValue=''
                                render={({ field: { onChange, ...rest } }) => (
                                  <NumericFormat
                                    {...rest}
                                    size='small'
                                    placeholder='0'
                                    customInput={TextField}
                                    thousandSeparator=','
                                    decimalSeparator='.'
                                    decimalScale={3}
                                    onValueChange={({ floatValue }) => {
                                      onChange(floatValue ?? '')
                                      setValue(
                                        `productList.${index}.qtyBaseUnitOfMeasure`,
                                        (floatValue ?? 0) * (productListFormValue?.[index]?.uom?.conversionValue || 0)
                                      )
                                    }}
                                    error={!!errors.productList?.[index]?.qty}
                                  />
                                )}
                              />
                            ) : field.qty == null ? (
                              '-'
                            ) : (
                              formatNumber(field.qty as number)
                            )}
                          </TableCell>
                          <TableCell align='center'>
                            {productListFormValue?.[index]?.uom?.unitOfMeasureName || '-'}
                          </TableCell>
                          <TableCell align='center'>
                            {formatNumber(productListFormValue?.[index]?.qtyBaseUnitOfMeasure || 0)}
                          </TableCell>
                          <TableCell style={{ width: 250 }}>
                            {productListFormValue?.[index]?.product?.baseUOM || '-'}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </FormProvider>
                </TableBody>
              </Table>
            </TableContainer>
            {!isWithdrawn && (
              <Button
                size='large'
                type='button'
                variant='outlined'
                color='secondary'
                startIcon={<Add />}
                onClick={() =>
                  append({ product: null, uom: null, qty: '', qtyBaseUnitOfMeasure: null, isRegistered: true })
                }
              >
                Add More
              </Button>
            )}
            {unregisteredProductList.length ? (
              <Box sx={{ mt: 3 }}>
                <Typography>{unregisteredProductList.length} Item(s) are not registered:</Typography>
                <Typography>{unregisteredProductList.join(', ')}</Typography>
              </Box>
            ) : null}
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              {!isWithdrawn && (
                <>
                  <Grid item>
                    <LoadingButton size='large' variant='contained' color='error' onClick={onToggleModalDelete}>
                      Delete Draft
                    </LoadingButton>
                  </Grid>
                  <Grid item>
                    <LoadingButton
                      size='large'
                      variant='outlined'
                      disabled={
                        !destinationMasterWarehouse ||
                        (isSubmitting && !isGoingToSubmitDraft) ||
                        isSuccessRegisteringTransferRequest ||
                        isSuccessRegisteringTransferRequestAsDraft ||
                        isSuccessUpdatingTransferRequest
                      }
                      loading={isGoingToSubmitDraft}
                      onClick={() => showConfirmationModal('draft')}
                    >
                      Save As Draft
                    </LoadingButton>
                  </Grid>
                </>
              )}
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='contained'
                  disabled={
                    isGoingToSubmitDraft ||
                    isSuccessRegisteringTransferRequest ||
                    isSuccessRegisteringTransferRequestAsDraft ||
                    isSuccessUpdatingTransferRequest
                  }
                  loading={isSubmitting && !isGoingToSubmitDraft}
                  onClick={handleSubmit(() => showConfirmationModal('add'))}
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        isDraft={submitSelection === 'draft'}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={isSubmitting}
        isConfirmButtonDisabled={isSuccessRegisteringTransferRequest || isSuccessRegisteringTransferRequestAsDraft}
        onConfirmButtonClick={onSubmit}
        onExited={() => setSubmitSelection('')}
      />
      <ModalDelete
        isLoadingSubmit={loadingDelete}
        onClose={onToggleModalDelete}
        open={isOpenModalDelete}
        onSubmit={onDeleteDraft}
      />
    </Stack>
  )
}

export default EditTransferRequest
