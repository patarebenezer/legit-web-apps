/* React Imports */
import React, { useEffect, useRef, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Autocomplete,
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  InputAdornment,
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
  Breadcrumbs,
  Divider
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import get from 'lodash/get'
import Link from 'next/link'
import dayjs from 'dayjs'
import numbro from 'numbro'
import debounce from 'lodash/debounce'
import { useRouter } from 'next/router'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { extractData } from 'src/helpers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { renderStatus } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { useReactToPrint } from 'react-to-print'
import { useForm, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { ComponentToPrint, SubmitConfirmationModal, ModalDelete } from 'src/components'
import {
  useAddJobOrder,
  useAddJobOrderAsDraft,
  useGetDetailJobOrder,
  useGetJobOrderPrintData,
  useGetListRecipe,
  useGetRecipeDetail,
  useDeleteDraft
} from 'src/hooks'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IListRecipe, IListSite, IListUOM, IListWarehouse, IUpdateJobOrderFormInput } from 'src/types'

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', ...(configs ? configs : {}) })

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/job-order' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Production</Typography>
  </Link>,
  <Link key='3' href='/wms/job-order' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Job Order</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit Job Order
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

type IProps = {
  jobOrderId: string
}

const EditJobOrder: React.FC<IProps> = props => {
  const { jobOrderId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* Mutations */
  const addMutation = useAddJobOrder()
  const draftMutation = useAddJobOrderAsDraft()
  const { mutate: mutationDelete, isLoading: loadingDelete } = useDeleteDraft()

  /* Refs */
  const componentRef = useRef(null)
  const printButtonRef = useRef<HTMLButtonElement>(null)

  /* States */
  const [isFetchingPrintData, setIsFetchingPrintData] = useState(false)
  const [isSubmitConfirmationModalOpen, setIsSubmitConfirmationModalOpen] = useState(false)
  const [submitSelection, setSubmitSelection] = useState<'add' | 'draft' | null>(null)
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [isOpenDatePicker, setOpenDatePicker] = useState(false)
  const [recipeSearchQueryString, setRecipeSearchQueryString] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [recipeId, setRecipeId] = useState('')
  const [isInitialLoad, setIsInitialLoad] = useState(true)
  const [isOpenModalDelete, setIsOpenModalDelete] = useState<boolean>(false)

  /* RHK */
  const {
    control,
    watch,
    setValue,
    handleSubmit,
    trigger,
    getValues,
    formState: { isValid, dirtyFields }
  } = useForm<IUpdateJobOrderFormInput>({
    defaultValues: {
      jobOrderId,
      jobOrderCode: null,
      item: null,
      uom: null,
      dedicatedLocation: null,
      jobOrderDate: '',
      qtyUomBase: '',
      qtyUomConversion: '',
      additionalInfo: '',
      recipeDetailFormValue: [],
      packagingDetail: []
    },
    mode: 'all'
  })

  const isTypeField =
    dirtyFields?.dedicatedLocation || dirtyFields?.item || dirtyFields?.jobOrderDate || dirtyFields?.packagingDetail

  const [
    jobOrderDate,
    item,
    uom,
    dedicatedLocation,
    qtyUomBase,
    qtyUomConversion,
    recipeDetailFormValue,
    packagingDetail,
    additionalInfo
  ] = watch([
    'jobOrderDate',
    'item',
    'uom',
    'dedicatedLocation',
    'qtyUomBase',
    'qtyUomConversion',
    'recipeDetailFormValue',
    'packagingDetail',
    'additionalInfo'
  ])

  /* Queries */
  const dataDetailJobOrder = useGetDetailJobOrder({ jobOrderId })
  const {
    data: detailJobOrder,
    isSuccess: isDetailJobOrderFetchingSuccess,
    refetch: refetchDetailJobOrder
  } = dataDetailJobOrder

  const dataRecipeList = useGetListRecipe({ search: recipeSearchQueryString, sites: selectedSite?.sitesCode })
  const { data: recipeList, isSuccess: isRecipeListFetchingSuccess } = dataRecipeList

  const dataRecipeDetail = useGetRecipeDetail({ recipeId: item?.recipeId || recipeId })
  const { data: recipeDetail, isSuccess: isRecipeDetailFetchingSuccess } = dataRecipeDetail

  const { data: jobOrderPrintData, mutateAsync: getPrintData } = useGetJobOrderPrintData()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isInitialLoad && isDetailJobOrderFetchingSuccess) {
      setRecipeSearchQueryString(detailJobOrder.data.productName)
    }
  }, [isInitialLoad, isDetailJobOrderFetchingSuccess, detailJobOrder])

  useEffect(() => {
    if (isInitialLoad && isDetailJobOrderFetchingSuccess && isRecipeListFetchingSuccess) {
      const targetItem = recipeList.data.find(item => item.recipeId === detailJobOrder.data.recipeId)
      const targetPackaging = targetItem?.recipePackaging.find(
        packaging => packaging.recipePackagingId === detailJobOrder.data.recipePackagingId
      )
      const targetDedicatedLocation = targetPackaging?.warehouseTypes.find(
        warehouse => warehouse.warehouseTypeId === detailJobOrder.data.dedicatedWarehouseTypeId
      )
      setValue('item', targetItem as IListRecipe)
      setValue('uom', targetPackaging as IListUOM)
      setValue('dedicatedLocation', targetDedicatedLocation as IListWarehouse)
      setValue('jobOrderId', detailJobOrder?.data.jobOrderId)
      setValue('qtyUomConversion', detailJobOrder?.data.expectedQty)
      setValue(
        'qtyUomBase',
        numbro(detailJobOrder?.data.expectedQty || 0)
          .multiply(detailJobOrder?.data.conversionValue || 0)
          .value()
      )
      setValue('additionalInfo', detailJobOrder?.data.additionalInfo)
      setValue(
        'jobOrderDate',
        detailJobOrder?.data.jobOrderDate ? dayjs(detailJobOrder.data.jobOrderDate).format('YYYY-MM-DD') : null
      )
      targetItem && setIsInitialLoad(false)
      targetItem && setRecipeSearchQueryString('')
    }
  }, [
    setValue,
    isInitialLoad,
    isDetailJobOrderFetchingSuccess,
    isRecipeListFetchingSuccess,
    detailJobOrder,
    recipeList
  ])

  useEffect(() => {
    if (isDetailJobOrderFetchingSuccess) {
      const response = detailJobOrder.data
      setRecipeId(response.recipeId)
      trigger()
    }
  }, [trigger, setValue, isDetailJobOrderFetchingSuccess, detailJobOrder])

  useEffect(() => {
    if (isRecipeDetailFetchingSuccess) {
      const formattedData = extractData({
        data: recipeDetail.data.recipeDetail,
        yield: item?.yield,
        expectedQtyBaseUom: qtyUomBase
      })

      setValue('recipeDetailFormValue', formattedData)
    }
  }, [setValue, isRecipeDetailFetchingSuccess, recipeDetail, item, qtyUomBase, qtyUomConversion])

  useEffect(() => {
    if (!uom) {
      setValue('packagingDetail', [])
      return
    }

    if (uom) {
      const data = recipeDetail?.data.recipePackaging.find(
        packaging => packaging.recipePackagingId === uom.recipePackagingId
      )

      const formattedData = extractData({
        data: data?.packagingDetail,
        yield: item?.yield,
        expectedQtyBaseUom: qtyUomBase
      })

      setValue('packagingDetail', formattedData)
    }
  }, [setValue, uom, recipeDetail, item, qtyUomBase, qtyUomConversion])

  /* Functions */
  const debouncedOnRecipeSearch = debounce((search: string) => {
    setRecipeSearchQueryString(search)
  }, 1000)

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  const onToggleModalDelete = () => setIsOpenModalDelete(prev => !prev)

  const onDeleteDraft = useCallback(() => {
    mutationDelete(jobOrderId, {
      onSuccess(data) {
        onToggleModalDelete()
        if (data) {
          router.push('/wms/job-order')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Delete Draft'
            })
          )
        }
      }
    })
  }, [dispatch, jobOrderId, mutationDelete, router])

  const showConfirmationModal = (type: 'add' | 'draft') => {
    setSubmitSelection(type)
    setIsSubmitConfirmationModalOpen(true)
  }

  const onSubmit = (data: IUpdateJobOrderFormInput) => {
    const action = {
      targetMutation: submitSelection === 'draft' ? draftMutation : addMutation,
      successMessage:
        submitSelection === 'draft' ? 'Job Order Successfully Saved As Draft' : 'Job Order Successfully Added'
    }

    const recipeDetail = data.recipeDetailFormValue.map(item => ({
      masterProductId: item.masterProductId?.toString() as string,
      reqQty: format(
        numbro(item.reqQty as number)
          .multiply(item.recipeConversionValue as number)
          .value()
      )
        .toString()
        .replace(/,/g, ''),
      uOM: item.uOM,
      substituteList: item.substitute.map(substituteItem => ({
        masterProductId: substituteItem.masterProductId?.toString() as string,
        reqQty: format(
          numbro(substituteItem.reqQty as number)
            .multiply(substituteItem.recipeConversionValue as number)
            .value()
        )
          .toString()
          .replace(/,/g, ''),
        uOM: substituteItem.uOM,
        seq: substituteItem.seq?.toString() as string
      }))
    }))

    const packagingDetail = data.packagingDetail.map(item => ({
      masterProductId: item.masterProductId?.toString() as string,
      reqQty: format(
        numbro(item.reqQty as number)
          .multiply(item.recipeConversionValue as number)
          .value()
      )
        .toString()
        .replace(/,/g, ''),
      uOM: item.uOM,
      substituteList: item.substitute.map(substituteItem => ({
        masterProductId: substituteItem.masterProductId?.toString() as string,
        reqQty: format(
          numbro(substituteItem.reqQty as number)
            .multiply(substituteItem.recipeConversionValue as number)
            .value()
        )
          .toString()
          .replace(/,/g, ''),
        uOM: substituteItem.uOM,
        seq: substituteItem.seq?.toString() as string
      }))
    }))

    const jobOrderMasterProductList = [...recipeDetail, ...packagingDetail]

    action.targetMutation.mutate(
      {
        jobOrderId: data.jobOrderId,
        productId: data.uom?.productId.toString() as string,
        recipeId: data?.item?.recipeId as string,
        recipePackagingId: data?.uom?.recipePackagingId as string,
        unitOfMeasureId: data.uom?.unitOfMeasureId as string,
        jobOrderDate: data.jobOrderDate,
        additionalInfo: data.additionalInfo || '-',
        expectedQty: data.qtyUomConversion?.toString() as string,
        yield: data.item?.yield.toString() as string,
        dedicatedWarehouseTypeId: data.dedicatedLocation?.warehouseTypeId.toString() as string,
        jobOrderMasterProductList
      },
      {
        onSuccess(data) {
          if (data) {
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: action.successMessage
              })
            )
            submitSelection === 'draft' && router.push('/wms/job-order')
            submitSelection !== 'draft' && refetchDetailJobOrder()
            setIsSubmitted(true)
            setIsSubmitConfirmationModalOpen(false)
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  const renderTableData = (recipeData: any[], isSubstitute?: boolean, forwardedState?: any): any => {
    if (!recipeData) return null

    const localState = forwardedState ? forwardedState : { isMoreThanSoh: false }
    const components: any[] = []

    for (const [index, product] of recipeData.entries()) {
      const isThisItemMoreThanSoh = (product?.reqQty || 0) > (product?.soh || 0)
      if (!localState.isMoreThanSoh && isThisItemMoreThanSoh) localState.isMoreThanSoh = true
      components.push(
        <>
          <TableRow
            key={`${isSubstitute ? 'substitute' : 'material'}-${index}`}
            sx={{
              backgroundColor: isThisItemMoreThanSoh ? '#FFDD83' : undefined
            }}
          >
            <TableCell>{`${isSubstitute ? `${index + 1}. ` : ''}${product.productCode}`}</TableCell>
            <TableCell>{product.productName}</TableCell>
            <TableCell align='center'>{format(product.recipeQty as number)}</TableCell>
            <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
            <TableCell align='center'>{format(product.soh as number)}</TableCell>
            <TableCell align='center'>{product.uOM}</TableCell>
          </TableRow>
          {renderTableData(product.substitute, true, localState)}
        </>
      )
    }

    if (!forwardedState) return { isMoreThanSoh: localState.isMoreThanSoh, components }
    return components
  }

  let isMoreThanSoh = false
  const renderTableBody = (recipeData1: any[], recipeData2: any[]) => {
    const { isMoreThanSoh: isMoreThanSoh1, components: components1 } = renderTableData(recipeData1)
    const { isMoreThanSoh: isMoreThanSoh2, components: components2 } = renderTableData(recipeData2)

    isMoreThanSoh = isMoreThanSoh1 || isMoreThanSoh2
    return (
      <>
        {components1}
        {components2}
      </>
    )
  }

  const handlePrintQrCode = useCallback(async () => {
    try {
      setIsFetchingPrintData(true)
      await getPrintData({ jobOrderId: jobOrderId ?? '' })
      setTimeout(handlePrint, 1000)
    } catch (error) {
      // nothing
    } finally {
      setIsFetchingPrintData(false)
    }
  }, [getPrintData, handlePrint, jobOrderId])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Edit Job Order'
          action={
            <LoadingButton
              size='large'
              variant='outlined'
              color='primary'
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
            <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>JO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {(detailJobOrder?.data.jobOrderCode || addMutation.data?.data.data.jobOrderCode) ?? '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Finish Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobOrder?.data.finishDate || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {isDetailJobOrderFetchingSuccess ? (
                    renderStatus(detailJobOrder.data.status)
                  ) : (
                    <Typography>-</Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Warehouse</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{detailJobOrder?.data.masterWarehouseName || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Yield</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{item ? `${item.yield} ${item.baseUOM || ''}` : '-'}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Grid container columnSpacing={6} rowSpacing={3} marginTop={4}>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='item'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
                      options={recipeList?.data ?? []}
                      getOptionLabel={(option: IListRecipe) => option.productCode || ''}
                      isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('uom', null)
                        setValue('dedicatedLocation', null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipeId}>
                          {option.productCode}
                        </li>
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Item Code'
                          onChange={e => debouncedOnRecipeSearch(e.target.value)}
                          onBlur={() => setRecipeSearchQueryString('')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='item'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
                      options={recipeList?.data ?? []}
                      getOptionLabel={(option: IListRecipe) => option.productName || ''}
                      isOptionEqualToValue={(option, value) => option.productCode === value.productCode}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('uom', null)
                        setValue('dedicatedLocation', null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipeId}>
                          {option.productName}
                        </li>
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Item Name'
                          onChange={e => debouncedOnRecipeSearch(e.target.value)}
                          onBlur={() => setRecipeSearchQueryString('')}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='uom'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      disabled={!Boolean(item) || addMutation.isSuccess || draftMutation.isSuccess}
                      options={item?.recipePackaging ?? []}
                      getOptionLabel={(option: IListUOM) => option.unitOfMeasureName || ''}
                      isOptionEqualToValue={(option, value) => option.recipePackagingId === value.recipePackagingId}
                      onChange={(_, value) => {
                        onChange(value)

                        setValue('dedicatedLocation', value ? value.warehouseTypes[0] : null)
                        setValue('qtyUomBase', '')
                        setValue('qtyUomConversion', '')
                      }}
                      renderOption={(props, option) => (
                        <li {...props} key={option.recipePackagingId}>
                          {option.unitOfMeasureName}
                        </li>
                      )}
                      renderInput={params => <TextField {...params} label='UOM Conversion' />}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  name='jobOrderDate'
                  control={control}
                  rules={{ required: 'This is required', min: dayjs().format('YYYY-MM-DD') }}
                  render={({ field: { value, onChange }, formState: { errors } }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        disabled={addMutation.isSuccess || draftMutation.isSuccess}
                        open={isOpenDatePicker}
                        onOpen={() => setOpenDatePicker(true)}
                        onClose={() => setOpenDatePicker(false)}
                        label='JO Date'
                        value={value ?? ''}
                        onChange={data => onChange(data ? dayjs(new Date(data)).format('YYYY-MM-DD') : data)}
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
                            fullWidth
                            error={Boolean(get(errors, 'jobOrderDate', null))}
                            helperText={
                              get(errors, 'jobOrderDate', null)
                                ? get(errors, 'jobOrderDate.type', '') === 'min'
                                  ? 'Minimal time is today'
                                  : 'This is required'
                                : null
                            }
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
              <Grid item xs={12} md={8} display='flex' gap={1} alignItems='center'>
                <Controller
                  control={control}
                  name='qtyUomBase'
                  defaultValue=''
                  rules={{ required: 'This is required', validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled={!Boolean(uom) || addMutation.isSuccess || draftMutation.isSuccess}
                      decimalScale={5}
                      thousandSeparator=','
                      label='Expected Qty UOM Base'
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue)
                        setValue(
                          'qtyUomConversion',
                          floatValue
                            ? numbro(floatValue)
                                .divide(uom?.conversionValue || 0)
                                .value()
                            : 0
                        )
                      }}
                      {...(item
                        ? {
                            InputProps: {
                              endAdornment: <InputAdornment position='end'>{item.baseUOM}</InputAdornment>
                            }
                          }
                        : {})}
                    />
                  )}
                />
                <Typography alignContent='center'>or</Typography>
                <Controller
                  control={control}
                  name='qtyUomConversion'
                  defaultValue=''
                  rules={{ required: 'This is required', validate: val => Number(val) > 0 }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      customInput={TextField}
                      {...rest}
                      fullWidth
                      disabled={!Boolean(uom) || addMutation.isSuccess || draftMutation.isSuccess}
                      decimalScale={5}
                      thousandSeparator=','
                      label='Expected Qty UOM Conversion'
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue)
                        setValue(
                          'qtyUomBase',
                          floatValue
                            ? numbro(floatValue)
                                .multiply(uom?.conversionValue || 0)
                                .value()
                            : 0
                        )
                      }}
                      {...(uom
                        ? {
                            InputProps: {
                              endAdornment: <InputAdornment position='end'>{uom.unitOfMeasureName}</InputAdornment>
                            }
                          }
                        : {})}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='dedicatedLocation'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      disabled
                      autoHighlight
                      options={uom?.warehouseTypes ?? []}
                      getOptionLabel={(option: IListWarehouse) => option.warehouseTypeName || ''}
                      isOptionEqualToValue={(option, value) => option.warehouseTypeId === value.warehouseTypeId}
                      onChange={(_, value) => onChange(value)}
                      renderOption={(props, option) => (
                        <li {...props} key={option.warehouseTypeId}>
                          {option.warehouseTypeName}
                        </li>
                      )}
                      renderInput={params => <TextField {...params} label='Dedicated Location' />}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <Controller
                  control={control}
                  name='additionalInfo'
                  defaultValue=''
                  render={({ field }) => (
                    <TextField
                      {...field}
                      fullWidth
                      disabled={addMutation.isSuccess || draftMutation.isSuccess}
                      label='Additional Info'
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Box sx={{ mt: 8 }}>
              <Typography variant='h6' sx={{ mb: 3 }}>
                Details
              </Typography>
              {item ? (
                <TableContainer component={Paper}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <StyledTableCell>Material</StyledTableCell>
                        <StyledTableCell>Material Description</StyledTableCell>
                        <StyledTableCell align='center'>Recipe Qty</StyledTableCell>
                        <StyledTableCell align='center'>Req Qty</StyledTableCell>
                        <StyledTableCell align='center'>SOH</StyledTableCell>
                        <StyledTableCell align='center'>UOM</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>{renderTableBody(recipeDetailFormValue, packagingDetail)}</TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography align='center' fontSize={20} fontStyle='italic' sx={{ marginY: 10 }}>
                  Select item first to see details
                </Typography>
              )}
            </Box>
            {isMoreThanSoh ? (
              <Typography sx={{ color: '#FFDD83', fontSize: 'large', textShadow: '0 0 10px 10px gray' }}>
                There are some insufficient items
              </Typography>
            ) : null}
            <Stack direction='row-reverse' spacing={3} sx={{ mt: 5 }}>
              <LoadingButton
                ref={printButtonRef}
                loading={isFetchingPrintData}
                size='large'
                variant='outlined'
                color='primary'
                startIcon={<PrintOutlined />}
                disabled={!isSubmitted}
                onClick={handlePrintQrCode}
              >
                Print JO
              </LoadingButton>
              <Divider orientation='vertical' flexItem />
              <LoadingButton
                size='large'
                variant='contained'
                color='primary'
                loading={addMutation.isLoading}
                disabled={!recipeDetail || !isValid || isMoreThanSoh || isSubmitted || draftMutation.isLoading}
                onClick={handleSubmit(() => showConfirmationModal('add'))}
              >
                Submit
              </LoadingButton>
              <LoadingButton
                size='large'
                variant='outlined'
                color='primary'
                loading={draftMutation.isLoading}
                disabled={!recipeDetail || !!isTypeField || isMoreThanSoh || isSubmitted || addMutation.isLoading}
                onClick={() => showConfirmationModal('draft')}
              >
                Save As Draft
              </LoadingButton>
              {addMutation.isSuccess ? null : (
                <LoadingButton size='large' variant='contained' color='error' onClick={onToggleModalDelete}>
                  Delete Draft
                </LoadingButton>
              )}
            </Stack>
          </form>
          <ComponentToPrint
            isPrintable={isSubmitted}
            ref={componentRef}
            username={detailJobOrder?.data.nameUser || null}
            warehouse={detailJobOrder?.data.masterWarehouseName || null}
            jobOrderCode={detailJobOrder?.data.jobOrderCode || null}
            jobOrderQRCode={jobOrderPrintData?.data.jobOrderQRCode || null}
            jobOrderDate={jobOrderDate}
            recipeDetailFormValue={recipeDetailFormValue}
            packagingDetail={packagingDetail}
            item={item}
            uom={uom}
            dedicatedLocation={dedicatedLocation}
            qtyUomBase={qtyUomBase}
            baseUom={item?.baseUOM || null}
            qtyUomConversion={qtyUomConversion}
            uomConversion={uom?.unitOfMeasureName || null}
            resultQty={detailJobOrder?.data.resultQty?.toString() || null}
            additionalInfo={additionalInfo}
            status={detailJobOrder?.data.status || null}
          />
        </CardContent>
      </Card>
      <SubmitConfirmationModal
        open={isSubmitConfirmationModalOpen}
        onClose={() => setIsSubmitConfirmationModalOpen(false)}
        isConfirmButtonLoading={addMutation.isLoading || draftMutation.isLoading}
        isConfirmButtonDisabled={addMutation.isSuccess || draftMutation.isSuccess}
        onConfirmButtonClick={() => onSubmit(getValues())}
        onExited={() => setSubmitSelection(null)}
        isDraft={submitSelection === 'draft'}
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

export default EditJobOrder
