/* React Imports */
import React, { useState, useEffect, useMemo, useCallback } from 'react'

/* MUI Imports */
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { NavigateNext, Add } from '@mui/icons-material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Paper,
  Stack,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  Breadcrumbs
} from '@mui/material'

/* Third Party Imports */
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useForm, useFieldArray, Controller, FormProvider } from 'react-hook-form'

/* Custom Imports */
import * as Utils from '@backoffice/utils'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { TableRowOrderDetails, ModalConfirmation, ModalDraftLimit } from 'src/components'
import {
  useGetGenerateCode,
  useGetWarehouse,
  useGetListProduct,
  useGetWarehouseLocation,
  useSubmitAsDraftInhouse,
  useSubmitInhouse
} from 'src/hooks'

/* Type Imports */
import type { IListProduct, IListLocationWarehouse, IListSite, IListMasterWarehouse } from 'src/types'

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
    Add New In House Transfer Request
  </Typography>
]

interface ITransferRequestDetail {
  product?: IListProduct | null
  masterProductId: string
  qtyUnit: string
  unitOfMeasure: string
}

interface IFormInput {
  fromLocation: IListLocationWarehouse | null
  toLocation: IListLocationWarehouse | null
  transferDate: string
  additionalInfo: string
  transferInhouseCode: string
  warehouse: IListMasterWarehouse | null
  transferRequestDetail: ITransferRequestDetail[]
}

type IProps = {
  dynamicRoute: string
}

const AddInHouseTrasnferRequest: React.FC<IProps> = props => {
  /* Route Params */
  const { dynamicRoute } = props

  /* Variables */
  const FORM_DEFAULT_VALUES: IFormInput = useMemo(
    () => ({
      transferInhouseCode: '',
      transferDate: '',
      additionalInfo: '',
      fromLocation: null,
      toLocation: null,
      warehouse: null,
      transferRequestDetail: [
        {
          masterProductId: '',
          product: null,
          qtyUnit: '',
          unitOfMeasure: ''
        }
      ]
    }),
    []
  )

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* State Hooks */
  const [isNavigateBack, setIsNavigateBack] = useState<boolean>(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState<boolean>(false)
  const [isSubmitBtn, setSubmitBtn] = useState<boolean>(false)
  const [productListQuery, setProductListQuery] = useState({
    code: '',
    name: '',
    sites: '' as string | undefined,
    isMenu: false
  })
  const [selectedMasterProductIds, setSelectedMasterProductIds] = useState<number[]>([])
  const [selectedLocationIds, setSelectedLocationIds] = useState<number[]>([])
  const [locationWarehouseQueryString, setLocationWarehouseQueryString] = useState('')
  const [typeSubmit, setTypeSubmit] = useState<string>('')
  const [isOpenModalConfirmation, setIsOpenModalConfirmation] = useState<boolean>(false)
  const [isOpenModalLimit, setIsOpenModalLimit] = useState<boolean>(false)
  const [isDisabledMain, setIsDisabledMain] = useState<boolean>(false)
  const [warehouseByIds, setWarehouseIds] = useState<number[]>([])
  const [searchWarehouseById, setSearchWarehouseById] = useState<string>('')

  /* Mutations */
  const { mutateAsync: mutationSubmitAsync, isLoading: loadingSubmit } = useSubmitInhouse()
  const { mutateAsync: mutationSubmitDraftAsync, isLoading: loadingDraft } = useSubmitAsDraftInhouse()
  const { mutateAsync: mutationGenCodeAsync, isLoading: loadingGenCode } = useGetGenerateCode()

  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  /* Stores */
  const useFormMethods = useForm<IFormInput>({
    defaultValues: FORM_DEFAULT_VALUES
  })

  const {
    control,
    setValue,
    handleSubmit,
    getValues,
    watch,
    reset,
    resetField,
    clearErrors,
    formState: { errors, isValid, dirtyFields }
  } = useFormMethods

  const warehouse = watch('warehouse')

  const { fields, append, remove } = useFieldArray({
    name: 'transferRequestDetail',
    control
  })

  const isTypeField =
    dirtyFields?.additionalInfo ||
    dirtyFields?.fromLocation ||
    dirtyFields?.toLocation ||
    dirtyFields?.transferDate ||
    dirtyFields?.transferRequestDetail

  /* Queries */
  const dataWarehouse = useGetWarehouse({ sites: selectedSite?.sitesCode, search: searchWarehouseById })
  const { data: warehouseList, isSuccess: isSuccessFetchingWarehouse } = dataWarehouse
  const dataDropdownWarehouseList = useGetWarehouseLocation({
    search: locationWarehouseQueryString,
    masterWarehouseId: warehouse?.masterWarehouseId
  })
  const { data: dropdownMasterWarehouseList, isSuccess: isSuccessFetchingDropdownWarehouseList } =
    dataDropdownWarehouseList

  const dataProductList = useGetListProduct({ ...productListQuery, firstMasterWarehouse: warehouse?.masterWarehouseId })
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
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    reset(FORM_DEFAULT_VALUES)
    setProductListQuery(prev => ({
      ...prev,
      sites: selectedSite?.sitesCode
    }))
  }, [reset, selectedSite, FORM_DEFAULT_VALUES])

  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccessFetchingWarehouse) {
      setWarehouseIds(prev =>
        prev.concat(warehouseList?.data.map(el => el?.masterWarehouseId).filter(elm => !prev.includes(elm)))
      )
    }
  }, [warehouseList?.data, isSuccessFetchingWarehouse])

  useEffect(() => {
    if (isSuccessFetchingWarehouse) {
      if (warehouseByIds.length === 1) {
        setValue('warehouse', warehouseList.data[0])
      } else {
        const selectedWarehouse = warehouseList.data.find((warehouse: any) => warehouse.persona === 'WAREHOUSE')
        setValue('warehouse', selectedWarehouse ?? null)
      }
    }
  }, [isSuccessFetchingWarehouse, setValue, warehouseByIds.length, warehouseList?.data])

  useEffect(() => {
    if (isSuccessFetchingDropdownWarehouseList) {
      const sortByWarehouseLocationMain = (arr: any) => {
        const mainElements = arr.filter((item: any) => item.warehouseLocation === 'MAIN')
        const sortedArray = arr.filter((item: any) => item.warehouseLocation !== 'MAIN')
        sortedArray.unshift(...mainElements)
        return sortedArray
      }

      const sortedData = sortByWarehouseLocationMain(dropdownMasterWarehouseList.data)
      if (sortedData[0].warehouseName.includes('MAIN')) {
        setValue('fromLocation', sortedData[0])
        setIsDisabledMain(true)
        handleLocationSelect(sortedData[0], sortedData[0])
      }
    }
  }, [dropdownMasterWarehouseList?.data, isSuccessFetchingDropdownWarehouseList, setValue])

  /* Functions */
  const onSearchWarehouseById = debounce((text: string) => {
    setSearchWarehouseById(text)
  }, 1000)

  const onToggleModalConfirmation = () => setIsOpenModalConfirmation(prev => !prev)
  const onToggleModalLimit = useCallback(() => {
    setIsOpenModalLimit(prev => !prev)
  }, [])

  const onSubmitData = async () => {
    const generateCode = (await mutationGenCodeAsync()).data.code
    setValue('transferInhouseCode', generateCode)
    const payload = {
      transferInhouseRequestId: null,
      transferInhouseCode: getValues().transferInhouseCode,
      warehouseLocationFromId: getValues().fromLocation?.warehouseId.toString() || null,
      warehouseLocationToId: getValues().toLocation?.warehouseId.toString() || null,
      transferDate: getValues()?.transferDate ? dayjs(new Date(getValues()?.transferDate)).format('YYYY-MM-DD') : null,
      additionalInfo: getValues().additionalInfo || null,
      products: dirtyFields.transferRequestDetail
        ? getValues().transferRequestDetail.map((el: ITransferRequestDetail) => ({
            masterProductId: el.product?.masterProductId || null,
            transferQty: el.qtyUnit || null
          }))
        : []
    }
    const action = {
      targetMutation: typeSubmit === 'draft' ? mutationSubmitDraftAsync : mutationSubmitAsync,
      successMessage:
        typeSubmit === 'draft'
          ? 'Inhouse Transfer Request Saved As Draft'
          : 'Inhouse Transfer Request Successfully Added'
    }

    await action.targetMutation(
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

  const showConfirmationModalDraft = (type: string) => {
    setTypeSubmit(type)
    onToggleModalConfirmation()
  }

  const onSubmit = async (type: string) => {
    setTypeSubmit(type)
    if (isValid) {
      onToggleModalConfirmation()
      return
    }
    onSubmitData()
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

  const onAppendTransrequestDetail = () => {
    append({
      masterProductId: '',
      product: null,
      qtyUnit: '',
      unitOfMeasure: ''
    })
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Add New In House Transfer Request'
          action={
            <LoadingButton
              loading={isNavigateBack}
              onClick={() => {
                setIsNavigateBack(true)
                router.back()
              }}
            >
              Cancel
            </LoadingButton>
          }
        />
        <CardContent>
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
                    {'-'}
                  </Typography>
                </Grid>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  {warehouseByIds.length === 1 ? (
                    <Typography fontWeight={600} mb={3}>
                      {warehouse?.masterWarehouseName ?? '-'}
                    </Typography>
                  ) : (
                    <Controller
                      control={control}
                      name='warehouse'
                      defaultValue={null}
                      rules={{ required: true }}
                      render={({ field: { onChange, ...rest } }) => (
                        <Autocomplete
                          {...rest}
                          fullWidth
                          autoHighlight
                          options={warehouseList?.data.filter(el => el.persona === 'WAREHOUSE') ?? []}
                          getOptionLabel={option => option.masterWarehouseName || ''}
                          isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                          onChange={(_, value) => {
                            if (value) {
                              clearErrors('warehouse')
                            }
                            onChange(value)
                            setValue('toLocation', null)
                            resetField('transferRequestDetail')
                            setSelectedLocationIds([])
                            setSelectedMasterProductIds([])
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              size='small'
                              label='Choose Warehouse'
                              error={!!errors?.warehouse}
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
                    {'-'}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Box>
              <Grid container spacing={5}>
                <Grid item md={6}>
                  <Controller
                    control={control}
                    name='fromLocation'
                    rules={{ required: 'This is required' }}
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
                        disabled={isDisabledMain}
                        renderInput={params => (
                          <TextField
                            {...params}
                            disabled={isDisabledMain}
                            className='form-control'
                            placeholder='Origin'
                            label='Origin'
                            onChange={e => handleOriginWarehouseSearch(e.target.value)}
                            error={Boolean(get(errors, 'fromLocation', null))}
                            helperText={get(errors, 'fromLocation.message', '')}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item md={6}>
                  <Controller
                    control={control}
                    name='toLocation'
                    rules={{ required: 'This is required' }}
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
                            error={Boolean(get(errors, 'toLocation', null))}
                            helperText={get(errors, 'toLocation.message', '')}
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
                      }
                    }}
                    render={({ field: { value, onChange } }) => (
                      <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                          open={isOpenDatePicker}
                          onOpen={() => setOpenDatePicker(true)}
                          onClose={() => setOpenDatePicker(false)}
                          label='Transfer Date'
                          value={value ?? ''}
                          onChange={onChange}
                          inputFormat='DD MMMM YYYY'
                          disableMaskedInput
                          disablePast
                          renderInput={params => (
                            <TextField
                              {...params}
                              onMouseDown={e => {
                                setOpenDatePicker(true)
                                e.preventDefault()
                              }}
                              error={Boolean(get(errors, 'transferDate', null))}
                              helperText={get(errors, 'transferDate.message', null)}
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
                <Grid item md={12}>
                  <Typography>Details</Typography>
                  <TableContainer component={Paper}>
                    <Table aria-label='simple table'>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>ACTION</StyledTableCell>
                          <StyledTableCell>ITEM CODE</StyledTableCell>
                          <StyledTableCell>ITEM NAME</StyledTableCell>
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
                                        masterProductId: '',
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
                <Stack direction='row' spacing={3} justifyContent='flex-end' width='100%' marginTop={12}>
                  <LoadingButton
                    variant='outlined'
                    loading={loadingGenCode || loadingDraft}
                    disabled={loadingSubmit || isSubmitBtn || !isTypeField}
                    onClick={() => {
                      showConfirmationModalDraft('draft')
                    }}
                  >
                    Save as Draft
                  </LoadingButton>
                  <LoadingButton
                    variant='contained'
                    loading={loadingGenCode || loadingSubmit}
                    disabled={loadingDraft || isSubmitBtn}
                    type='submit'
                    onClick={handleSubmit(() => {
                      onSubmit('submit')
                    })}
                  >
                    Submit
                  </LoadingButton>
                </Stack>
              </Grid>
            </Box>
          </form>
        </CardContent>
        <ModalConfirmation
          isDisabled={isSubmitBtn}
          isLoadingSubmit={loadingGenCode || loadingSubmit || loadingDraft}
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

export default AddInHouseTrasnferRequest
