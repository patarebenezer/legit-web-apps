/* React Imports */
import React, { useEffect, useState, useMemo, useCallback } from 'react'

/* MUI Imports */
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { Add, NavigateNext } from '@mui/icons-material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  Button,
  Chip,
  TextField,
  Autocomplete,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  styled,
  Paper,
  Breadcrumbs,
  Stack
} from '@mui/material'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { isFuture, isToday } from 'date-fns'
import { useForm, useFieldArray, Controller, FormProvider } from 'react-hook-form'

/* Custom Imports */
import * as Utils from '@backoffice/utils'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { TableRowOrderDetails, ModalConfirmation, ModalDelete, ModalDraftLimit } from 'src/components'
import {
  useGetDetailInhouseTransferReq,
  useGetWarehouseLocation,
  useGetListProduct,
  useSubmitAsDraftInhouse,
  useSubmitInhouse,
  useDeleteDraft,
  useGetWarehouse
} from 'src/hooks'

/* Type Imports */
import type { IListLocationWarehouse, IListProduct, IListSite } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/in-house-transfer-request'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      In House Transfer
    </Typography>
  </Link>,
  <Link passHref href='/wms/in-house-transfer-request'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      In House Transfer Request
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit In House Transfer Request
  </Typography>
]

type IProps = {
  inHouseTransferReqId: string
}

interface ITransferRequestDetail {
  product?: IListProduct | null
  masterProductId: number
  qtyUnit: string
  unitOfMeasure: string
}

interface IFormInput {
  transferInhouseRequestId: string
  transferInhouseCode: string
  transferDate: string
  additionalInfo: string
  status: string
  masterWarehouse: {
    masterWarehouseId: number
    masterWarehouseCode: string
    masterWarehouseName: string
  } | null
  warehouseLocationFrom: IListLocationWarehouse | null
  warehouseLocationTo: IListLocationWarehouse | null
  transferRequestDetail: ITransferRequestDetail[]
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const EditInhouseTransferReq: React.FC<IProps> = props => {
  /* Route Params */
  const { inHouseTransferReqId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* Hooks State */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: selectedSite?.sitesCode,
    isMenu: false
  })
  const [locationWarehouseQueryString, setLocationWarehouseQueryString] = useState('')
  const [selectedLocationIds, setSelectedLocationIds] = useState<number[]>([])
  const [selectedMasterProductIds, setSelectedMasterProductIds] = useState<number[]>([])
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)
  const [typeSubmit, setTypeSubmit] = useState<string>('')
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false)
  const [isOpenModalLimit, setIsModalLimit] = useState<boolean>(false)
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])

  /* Mutations */
  const { mutate: mutationSubmit, isLoading: loadingSubmit } = useSubmitInhouse()
  const { mutate: mutationSubmitDraft, isLoading: loadingDraft } = useSubmitAsDraftInhouse()
  const { mutate: mutationDelete, isLoading: loadingDelete } = useDeleteDraft()

  /* Stores */
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      additionalInfo: '',
      transferRequestDetail: [
        {
          masterProductId: 0,
          product: null,
          qtyUnit: '',
          unitOfMeasure: ''
        }
      ]
    }
  })

  const {
    watch,
    setValue,
    control,
    handleSubmit,
    getValues,
    reset,
    resetField,
    clearErrors,
    formState: { errors, isValid, dirtyFields }
  } = useFormMethods

  const [transferInhouseCode, masterWarehouse] = watch(['transferInhouseCode', 'masterWarehouse'])

  const { fields, append, remove } = useFieldArray({
    name: 'transferRequestDetail',
    control
  })

  const isTypeField =
    dirtyFields?.additionalInfo ||
    dirtyFields?.warehouseLocationFrom ||
    dirtyFields?.warehouseLocationTo ||
    dirtyFields?.transferDate ||
    dirtyFields?.transferRequestDetail

  /* Queries */
  const dataWarehouse = useGetWarehouse({ sites: selectedSite?.sitesCode, search: searchWarehouseById })
  const { data: warehouseList, isSuccess: isSuccessFetchingWarehouse } = dataWarehouse
  const dataDetailInhouseTransferReq = useGetDetailInhouseTransferReq({ inHouseTransferReqId })
  const { data: detailIhTransferReq, isSuccess: isSuccessGetDetailInhouseReq } = dataDetailInhouseTransferReq
  const dataDropdownWarehouseList = useGetWarehouseLocation({
    search: locationWarehouseQueryString,
    masterWarehouseId: masterWarehouse?.masterWarehouseId
  })
  const { data: dropdownMasterWarehouseList, isSuccess: isSuccessFetchingDropdownWarehouseList } =
    dataDropdownWarehouseList
  const dataProductList = useGetListProduct({
    ...productListQuery,
    firstMasterWarehouse: masterWarehouse?.masterWarehouseId
  })
  const { data: productList, isSuccess: isProductListFetchingSuccess } = dataProductList

  const availableProductOptions = useMemo(() => {
    if (isProductListFetchingSuccess) {
      return productList.data.filter(product => !selectedMasterProductIds.includes(product.masterProductId))
    }
  }, [isProductListFetchingSuccess, selectedMasterProductIds, productList])

  const availableLocationOptions = useMemo(() => {
    if (isSuccessFetchingDropdownWarehouseList) {
      return dropdownMasterWarehouseList.data.filter(product => !selectedLocationIds.includes(product.warehouseId))
    }
  }, [isSuccessFetchingDropdownWarehouseList, dropdownMasterWarehouseList, selectedLocationIds])

  /* Side Effects */
  useEffect(() => {
    if (isSuccessFetchingWarehouse) {
      setWarehouseIds(prev =>
        prev.concat(warehouseList?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [warehouseList?.data, isSuccessFetchingWarehouse])

  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isSuccessGetDetailInhouseReq) {
      const res = detailIhTransferReq?.data?.data
      setValue('transferInhouseCode', res.transferInhouseCode)
      setValue('transferDate', res.transferDate)
      setValue('status', res.status)
      setValue('additionalInfo', res.additionalInfo || '')
      setValue('masterWarehouse', {
        masterWarehouseCode: res.masterWarehouseCode,
        masterWarehouseId: res.masterWarehouseId,
        masterWarehouseName: res.masterWarehouseName
      })

      setValue('warehouseLocationFrom', {
        warehouseId: res.warehouseLocationFromId,
        warehouseName: res.warehouseLocationFromName,
        warehouseLocation: '',
        warehouseLocationName: '',
        warehouseTypeId: -99
      })
      setValue('warehouseLocationTo', {
        warehouseId: res.warehouseLocationToId,
        warehouseName: res.warehouseLocationToName,
        warehouseLocation: '',
        warehouseLocationName: '',
        warehouseTypeId: -99
      })
      setValue('transferInhouseRequestId', res.transferInhouseRequestId)

      const productList = res.products.map(el => ({
        masterProductId: el.masterProductId,
        qtyUnit: el.transferQty.toString(),
        unitOfMeasure: el.unifOfMeasure,
        product: {
          productId: el.masterProductId,
          productName: el.masterProductName,
          productCode: el.masterProductCode,
          baseUOM: el.unifOfMeasure,
          masterProductId: el.masterProductId
        } as IListProduct
      }))

      setValue(
        'transferRequestDetail',
        productList?.length > 0
          ? productList
          : [
              {
                masterProductId: 0,
                product: null,
                qtyUnit: '',
                unitOfMeasure: ''
              }
            ]
      )
      setSelectedMasterProductIds(res.products.map(product => product.masterProductId))
      setSelectedLocationIds(prev => [...prev, res.warehouseLocationFromId, res.warehouseLocationToId])
    }
  }, [detailIhTransferReq, isSuccessGetDetailInhouseReq, setValue])

  /* Functions */
  const onToggleModalConfirmation = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleModalDelete = () => setIsOpenModalDelete(prev => !prev)
  const onToggleModalLimit = useCallback(() => {
    setIsModalLimit(prev => !prev)
  }, [])
  const onSearchWarehouseById = debounce((text: string) => {
    setSearchWarehouseById(text)
  }, 1000)

  const showConfirmationModalDraft = (type: string) => {
    setTypeSubmit(type)
    onToggleModalConfirmation()
  }

  const handleLocationSelect = (value: IListLocationWarehouse | null, fieldValue: IListLocationWarehouse | null) => {
    if (value?.warehouseId) {
      if (fieldValue?.warehouseId) {
        setSelectedLocationIds(prev => prev.filter(id => id !== fieldValue.warehouseId))
      }
      setSelectedLocationIds(prev => [...prev, value.warehouseId])
    } else {
      if (fieldValue?.warehouseId) {
        setSelectedLocationIds(prev => prev.filter(id => id !== fieldValue.warehouseId))
      }
    }
  }

  const handleOriginWarehouseSearch = debounce((value: string) => {
    setLocationWarehouseQueryString(value)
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

  const onAppendTransrequestDetail = () => {
    append({
      masterProductId: 0,
      product: null,
      qtyUnit: '',
      unitOfMeasure: ''
    })
  }

  const onSubmitData = () => {
    const payload = {
      transferInhouseRequestId: getValues()?.transferInhouseRequestId,
      transferInhouseCode: getValues()?.transferInhouseCode,
      warehouseLocationFromId: getValues()?.warehouseLocationFrom?.warehouseId.toString() || null,
      warehouseLocationToId: getValues()?.warehouseLocationTo?.warehouseId.toString() || null,
      transferDate: getValues()?.transferDate ? dayjs(new Date(getValues()?.transferDate)).format('YYYY-MM-DD') : null,
      additionalInfo: getValues()?.additionalInfo || null,
      products: getValues()?.transferRequestDetail.map((el: ITransferRequestDetail) => ({
        masterProductId: el.product?.masterProductId || null,
        transferQty: el.qtyUnit || null
      }))
    }
    const action = {
      targetMutation: typeSubmit === 'draft' ? mutationSubmitDraft : mutationSubmit,
      successMessage:
        typeSubmit === 'draft'
          ? 'Inhouse Transfer Request Saved As Draft'
          : 'Inhouse Transfer Request Successfully Added'
    }

    action.targetMutation(
      { ...payload },
      {
        onSuccess: (data: any) => {
          onToggleModalConfirmation()
          if (data?.data.data === 'DRAFT_LIMIT_EXCEEDED') {
            onToggleModalLimit()
            return
          }
          if (data) {
            setSubmitBtn(true)
            router.push('/wms/in-house-transfer-request')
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
    mutationDelete(inHouseTransferReqId, {
      onSuccess(data) {
        onToggleModalDelete()
        if (data) {
          router.push('/wms/in-house-transfer-request')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Delete Draft'
            })
          )
        }
      }
    })
  }, [dispatch, inHouseTransferReqId, mutationDelete, router])

  const onSubmit = async (type: string) => {
    setTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
  }

  if (!isSuccessGetDetailInhouseReq) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Edit In House Transfer Request'
          action={
            <LoadingButton
              variant='outlined'
              loading={isNavigateBack}
              onClick={() => {
                setIsNavigateBack(true)
                router.back()
              }}
            >
              Back
            </LoadingButton>
          }
        />
        <CardContent>
          <Box>
            <form>
              <Grid container spacing={5} sx={{ mb: 5 }}>
                <Grid item md={2}>
                  <Typography mb={3}>IH Number </Typography>
                  <Typography mb={3}>Warehouse </Typography>
                </Grid>
                <Grid item md={3}>
                  <Grid display='flex' gap={3}>
                    <Typography mb={3}>{':'}</Typography>
                    <Typography fontWeight={600} mb={3}>
                      {transferInhouseCode || '-'}
                    </Typography>
                  </Grid>
                  <Grid display='flex' gap={3}>
                    <Typography mb={3}>{':'}</Typography>
                    {warehouseByIds.length === 1 ? (
                      <Typography fontWeight={600} mb={3}>
                        {masterWarehouse?.masterWarehouseName ?? '-'}
                      </Typography>
                    ) : (
                      <Controller
                        control={control}
                        name='masterWarehouse'
                        defaultValue={null}
                        rules={{ required: true }}
                        render={({ field: { onChange, ...rest } }) => (
                          <Autocomplete
                            {...rest}
                            fullWidth
                            autoHighlight
                            options={warehouseList?.data.filter(el => el.persona === 'WAREHOUSE') ?? []}
                            getOptionLabel={option => option.masterWarehouseName || ''}
                            isOptionEqualToValue={(option, value) =>
                              option.masterWarehouseId === value.masterWarehouseId
                            }
                            onChange={(_, value) => {
                              if (value) {
                                clearErrors('masterWarehouse')
                              }
                              setValue('warehouseLocationTo', null)
                              setSelectedLocationIds([])
                              setSelectedMasterProductIds([])
                              resetField('transferRequestDetail')
                              onChange(value)
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                size='small'
                                label='Choose Warehouse'
                                error={!!errors?.masterWarehouse}
                                onChange={e => onSearchWarehouseById(e.target.value)}
                                onBlur={() => onSearchWarehouseById('')}
                              />
                            )}
                          />
                        )}
                      />
                    )}
                  </Grid>
                </Grid>
                <Grid item md={2}>
                  <Typography mb={3}>Status</Typography>
                </Grid>
                <Grid item md={3}>
                  <Grid display='flex' gap={3}>
                    <Typography mb={3}>{':'}</Typography>
                    <Typography fontWeight={600} mb={3}>
                      <Chip label={watch('status') || '-'} color='primary' />
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid container spacing={5}>
                <Grid item md={6}>
                  <Controller
                    control={control}
                    name='warehouseLocationFrom'
                    rules={{ required: 'Origin This is required' }}
                    defaultValue={null}
                    render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        autoHighlight
                        id='lorem'
                        value={fieldValue}
                        options={availableLocationOptions || []}
                        getOptionLabel={(options: IListLocationWarehouse) => options.warehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.warehouseId === value.warehouseId}
                        onChange={(_, value) => {
                          onChange(value)
                          handleLocationSelect(value, fieldValue)
                        }}
                        fullWidth
                        renderOption={(props, option) => {
                          return (
                            <li {...props} key={option.warehouseId}>
                              {option.warehouseName}
                            </li>
                          )
                        }}
                        disabled={detailIhTransferReq?.data?.data.warehouseLocationFromName.includes('MAIN')}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Origin'
                            label='Origin'
                            onChange={e => handleOriginWarehouseSearch(e.target.value)}
                            error={Boolean(get(errors, 'warehouseLocationFrom', null))}
                            helperText={get(errors, 'warehouseLocationFrom.message', '')}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item md={6}>
                  <Controller
                    control={control}
                    name='warehouseLocationTo'
                    rules={{ required: 'Destination This is required' }}
                    defaultValue={null}
                    render={({ field: { onChange, value: fieldValue, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        autoHighlight
                        value={fieldValue}
                        options={availableLocationOptions || []}
                        getOptionLabel={(options: IListLocationWarehouse) => options.warehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.warehouseId === value.warehouseId}
                        onChange={(_, value) => {
                          onChange(value)
                          handleLocationSelect(value, fieldValue)
                        }}
                        fullWidth
                        renderOption={(props, option) => {
                          return (
                            <li {...props} key={option.warehouseId}>
                              {option.warehouseName}
                            </li>
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Destination'
                            label='Destination'
                            onChange={e => handleOriginWarehouseSearch(e.target.value)}
                            error={Boolean(get(errors, 'warehouseLocationTo', null))}
                            helperText={get(errors, 'warehouseLocationTo.message', '')}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item md={6}>
                  <Controller
                    name='transferDate'
                    control={control}
                    rules={{
                      required: {
                        value: true,
                        message: 'Transfer Date is required'
                      },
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
                          views={['day']}
                          label='Transfer Date'
                          value={value ?? ''}
                          onChange={onChange}
                          inputFormat='DD MMMM YYYY'
                          disablePast
                          disableMaskedInput
                          renderInput={params => (
                            <TextField
                              {...params}
                              onMouseDown={e => {
                                setOpenDatePicker(true)
                                e.preventDefault()
                              }}
                              onKeyPress={event => {
                                if (!/[]/.test(event.key)) {
                                  event.preventDefault()
                                }
                              }}
                              error={Boolean(get(errors, 'transferDate', null))}
                              helperText={get(errors, 'transferDate.message', null)}
                              fullWidth
                            />
                          )}
                        />
                      </LocalizationProvider>
                    )}
                  />
                </Grid>
                <Grid item md={6} />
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
                          InputLabelProps={{ shrink: true }}
                          inputProps={{ maxLength: 120 }}
                          onChange={onChange}
                        />
                        <Typography align='right' marginTop={1}>
                          {watch('additionalInfo').length} / 120
                        </Typography>
                      </>
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='h6' mb={3}>
                    Details
                  </Typography>
                  <TableContainer component={Paper}>
                    <Table aria-label='simple table'>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>ACTION</StyledTableCell>
                          <StyledTableCell>ITEM CODE </StyledTableCell>
                          <StyledTableCell>ITEM NAME </StyledTableCell>
                          <StyledTableCell>TRANSFER QTY</StyledTableCell>
                          <StyledTableCell>UOM</StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <FormProvider {...useFormMethods}>
                          {fields.map((field, index) => (
                            <TableRowOrderDetails
                              key={field.id}
                              index={index}
                              options={availableProductOptions}
                              onProductSearchChange={handleProductSearch}
                              onProductBlur={() => setProductListQuery(prev => ({ ...prev, code: '', name: '' }))}
                              onProductSelect={handleProductSelect}
                              onDeleteRowClick={() => {
                                if (fields.length === 1) {
                                  return reset(formValues => ({
                                    ...formValues,
                                    transferRequestDetail: [
                                      {
                                        masterProductId: 0,
                                        product: null,
                                        qtyUnit: '',
                                        unitOfMeasure: ''
                                      }
                                    ]
                                  }))
                                }
                                const product = getValues(`transferRequestDetail.${index}.product`)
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
                <Grid item md={12} display='flex' alignItems='center' justifyContent='center'>
                  <Grid item md={5}>
                    <Button
                      variant='outlined'
                      color='secondary'
                      startIcon={<Add />}
                      fullWidth
                      onClick={onAppendTransrequestDetail}
                    >
                      ADD MORE
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
              <Box display='flex' justifyContent='flex-end' columnGap={4} mt={5}>
                <LoadingButton size='large' variant='contained' color='error' onClick={onToggleModalDelete}>
                  Delete Draft
                </LoadingButton>
                <LoadingButton
                  loading={loadingDraft}
                  disabled={loadingSubmit || isSubmitBtn || !isTypeField}
                  variant='outlined'
                  onClick={() => {
                    showConfirmationModalDraft('draft')
                  }}
                >
                  Save as Draft
                </LoadingButton>
                <LoadingButton
                  loading={loadingSubmit}
                  disabled={loadingDraft || isSubmitBtn}
                  type='submit'
                  variant='contained'
                  onClick={handleSubmit(() => onSubmit('submit'))}
                >
                  Submit
                </LoadingButton>
              </Box>
            </form>
          </Box>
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
          isLoadingSubmit={loadingDelete}
          onClose={onToggleModalDelete}
          open={isOpenModalDelete}
          onSubmit={onDeleteDraft}
        />
        <ModalDraftLimit open={isOpenModalLimit} onClose={onToggleModalLimit} />
      </Card>
    </Stack>
  )
}

export default EditInhouseTransferReq
