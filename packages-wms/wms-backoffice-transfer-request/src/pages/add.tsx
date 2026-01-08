/* React Imports */
import React, { useMemo, useEffect, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Button,
  Box,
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
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Add } from '@mui/icons-material'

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
import { LoadingButton } from '@mui/lab'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, FormProvider, Controller } from 'react-hook-form'
import { EnhancedTableRow, SubmitConfirmationModal, ModalDraftLimit } from 'src/components'
import {
  useGetListMasterWarehouseForDestination,
  useAddTransferRequest,
  useAddTransferRequestAsDraft,
  useGetListMasterWarehouseForOrigin,
  useGetListProduct,
  useGetTransferRequestCode,
  useCheckItemsAvailability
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
    Add New Transfer Request
  </Typography>
]

interface IFormInput {
  deliveryDate: string | null
  originMasterWarehouse: IListMasterWarehouse | null
  destinationMasterWarehouse: IListMasterWarehouse | null
  transferRequestCode: string | null
  productList: Array<{
    product: IListProduct | null
    uom: IListUOM | null
    qty: string | null
    qtyBaseUnitOfMeasure: number | null
    isRegistered: boolean
  }>
}

type IProps = {
  dynamicRoute: string
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddTransferRequest: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [isEverSearchDestination, setIsEverSearchDestination] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [submitSelection, setSubmitSelection] = useState('')
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [unregisteredProductList, setUnregisteredProductList] = useState<string[]>([])
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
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
  const [isOpenModalLimit, setIsOpenModalLimit] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [formDefaultValues, setFormDefaultValues] = useState<IFormInput>({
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
  })

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const useFormMethods = useForm<IFormInput>({
    defaultValues: formDefaultValues
  })

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    resetField,
    formState: { errors, dirtyFields }
  } = useFormMethods

  const isTypeField =
    dirtyFields?.deliveryDate ||
    dirtyFields?.destinationMasterWarehouse ||
    dirtyFields?.originMasterWarehouse ||
    dirtyFields?.productList

  const [destinationMasterWarehouse, originMasterWarehouse] = watch([
    'destinationMasterWarehouse',
    'originMasterWarehouse'
  ])

  const { fields, append, remove } = useFieldArray({ control, name: 'productList' })

  /* Queries */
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
  const { mutateAsync: getTransferRequestCode } = useGetTransferRequestCode()
  const { mutateAsync: checkItemsAvailability } = useCheckItemsAvailability()
  const { mutateAsync: addTransferRequest, isSuccess: isSuccessRegisteringTransferRequest } = useAddTransferRequest()
  const { mutateAsync: addTransferRequestAsDraft, isSuccess: isSuccessRegisteringTransferRequestAsDraft } =
    useAddTransferRequestAsDraft()

  /* Functions */
  const onToggleModalLimit = useCallback(() => {
    setIsOpenModalLimit(prev => !prev)
  }, [])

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
  const handleSearchWarehouse = debounce((value: string) => setSearchWarehouseById(value), 1000)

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
      const transferRequestCode = (await getTransferRequestCode()).data.transferRequestCode
      setValue('transferRequestCode', transferRequestCode)
      const action = {
        targetMutation: submitSelection === 'draft' ? addTransferRequestAsDraft : addTransferRequest,
        successMessage:
          submitSelection === 'draft' ? 'Transfer Request Saved As Draft' : 'Transfer Request Successfully Added'
      }
      await action.targetMutation(
        {
          ...(formatData(getValues(), submitSelection === 'draft') as IPropsAddTransferRequest),
          sites: submitSelection === 'draft' ? selectedSite?.sitesCode : undefined
        },
        {
          onSuccess(data) {
            setIsSubmitConfirmationModalOpen(false)
            if (data?.data.data === 'DRAFT_LIMIT_EXCEEDED') {
              onToggleModalLimit()
              return
            }
            if (data) {
              router.push('/wms/transfer-request')
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: action.successMessage
                })
              )
            }
          }
        }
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

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isDestinationMasterWarehouseListFetchingSuccess && !isEverSearchDestination) {
      if (destinationMasterWarehouseList.data.length === 1) {
        let newFormDefaultValues = {
          ...formDefaultValues,
          destinationMasterWarehouse: destinationMasterWarehouseList.data[0]
        }

        setFormDefaultValues(prev => ({
          ...prev,
          destinationMasterWarehouse: destinationMasterWarehouseList.data[0]
        }))

        reset(newFormDefaultValues)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    reset,
    setValue,
    isDestinationMasterWarehouseListFetchingSuccess,
    destinationMasterWarehouseList,
    isEverSearchDestination
  ])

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

  /* Render Functions */
  const renderDestinationList = (destinationMasterWarehouseList?: IListMasterWarehouse[]) => {
    if (destinationMasterWarehouseList?.length === 1 && !isEverSearchDestination) {
      return <Typography>{destinationMasterWarehouseList[0].masterWarehouseName}</Typography>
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
            onChange={(_, value) => {
              onChange(value)
              setValue('originMasterWarehouse', null)
              resetField('productList')
              setSelectedMasterProductIds([])
            }}
            sx={{ width: '50%' }}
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
          title='Add New Transfer Request'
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
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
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
                    <Typography color='#4C4E64AD'>Revision Note</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>-</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Destination</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {renderDestinationList(destinationMasterWarehouseList?.data)}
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
                  rules={{ required: true }}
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
                            helperText={get(errors, 'deliveryDate', null) ? 'This is required' : ''}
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
                      disabled={!destinationMasterWarehouse}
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
                          onBlur={() =>
                            setOriginWarehouseSearchQuery(prev => ({
                              ...prev,
                              search: ''
                            }))
                          }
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
            <TableContainer component={Paper}>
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
                    {fields.map((field, index) => (
                      <EnhancedTableRow
                        key={field.id}
                        index={index}
                        options={availableProductOptions}
                        onProductSearchChange={handleProductSearch}
                        onProductSelect={handleProductSelect}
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
                    ))}
                  </FormProvider>
                </TableBody>
              </Table>
            </TableContainer>
            <Button
              sx={{ mt: 4 }}
              size='large'
              type='button'
              variant='outlined'
              color='secondary'
              startIcon={<Add />}
              onClick={() =>
                append({ product: null, uom: null, qty: null, qtyBaseUnitOfMeasure: null, isRegistered: true })
              }
            >
              Add More
            </Button>
            {unregisteredProductList.length ? (
              <Box sx={{ mt: 3 }}>
                <Typography>{unregisteredProductList.length} Item(s) are not registered:</Typography>
                <Typography>{unregisteredProductList.join(', ')}</Typography>
              </Box>
            ) : null}
            <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='outlined'
                  disabled={
                    !destinationMasterWarehouse ||
                    (isSubmitting && !isGoingToSubmitDraft) ||
                    isSuccessRegisteringTransferRequest ||
                    isSuccessRegisteringTransferRequestAsDraft ||
                    !isTypeField
                  }
                  loading={isGoingToSubmitDraft}
                  onClick={() => showConfirmationModal('draft')}
                >
                  Save As Draft
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton
                  size='large'
                  variant='contained'
                  disabled={
                    isGoingToSubmitDraft ||
                    isSuccessRegisteringTransferRequest ||
                    isSuccessRegisteringTransferRequestAsDraft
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
      <ModalDraftLimit open={isOpenModalLimit} onClose={onToggleModalLimit} />
    </Stack>
  )
}

export default AddTransferRequest
