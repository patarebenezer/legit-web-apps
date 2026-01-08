import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import {
  Autocomplete,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Skeleton,
  Tab,
  TextField,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { NumericFormat } from 'react-number-format'

import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddPrHeadLine, WhseCodeDetailList } from 'src/types'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetListUom, useGetListVendors, useGetRequisitionSource } from 'src/hooks/detailApproval'
import { isVisible, isMandatory, isEnable } from '../../../../common'
import { useRouter } from 'next/router'
import { CoreUtilsNumbro, HttpClient, utilActions } from '@prpo/utils'

import moment from 'moment'
import { Save } from '@mui/icons-material'

interface MasterData {
  masterUom: any
  masterItem: any
}

interface IProps {
  data: any
  masterData: MasterData
  setFormData: (_val: FormAddPrHeadLine) => void
  searchItem: (_val: string) => void
  actionBack: (_val: boolean) => void
  searchItemValue: (_val: string) => void
  isReset: boolean
  btnSaveAction: boolean
  setForm: any
  onRfqGenerateAction: () => void
  isGetVendorPrice: (val: boolean) => void
}

export function FormEditInboxDetail(props: IProps) {
  const dispatch = useAppDispatch()
  const router = useRouter()

  const {
    data,
    setFormData,
    // masterData,
    // searchItem,
    // actionBack,
    searchItemValue,
    isReset,
    btnSaveAction,
    setForm,
    onRfqGenerateAction,
    isGetVendorPrice
  } = props
  const { data: masterVendor, isFetching: masterVendorFetch } = useGetListVendors(
    data?.item_code,
    data?.req_num,
    data?.req_line
  )

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Inbox Detail ${router.query.req}`)?.payload
  const whseCodeData = userData.user_whse.whse_list.filter(
    (e: any) => e.site_code === userData.user_whse.default_site_code
  )

  const { data: reqSourceData } = useGetRequisitionSource()

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormAddPrHeadLine>({
    defaultValues: {}
  })

  const watchfield = watch()

  const obj = masterVendor?.find((o: any) => o.vendor_code === data?.vendor_code)

  const [listWhseCode] = useState<Array<WhseCodeDetailList>>(whseCodeData)

  const [valueItemCode, setValueItemCode] = useState<string>('')
  const [valueUom, setValueUom] = useState<string>(data?.uom)
  const [valueQty, setValueQty] = useState<number | undefined>(0)
  const [valueDiscount, setValueDiscount] = useState<number | undefined>(data?.discount)

  const [reqSource, setReqSource] = useState<string>(data?.req_source)
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [values, setValues] = useState<any>()
  const [newValueVendor, setNewValueVendor] = useState<any>([])
  const [whseCodeForUom, setWhseCodeForUom] = useState<string>('')

  // const [valueKeyDown, setValueKeyDown] = useState<string>('')
  // const [valueVendorCode, setValueVendorCode] = useState<string>('')
  // const [originalPrice, setOriginalPrice] = useState<number>(data?.vendor_price)

  // const { data: priceResult } = useGetListRequisitionPricing(
  //   valueQty ? valueQty : 0,
  //   originalPrice ? originalPrice : 0,
  //   valueDiscount ? valueDiscount : 0
  // )

  const valueSelectedVendor = masterVendor?.find((e: any) => e?.vendor_code === data?.vendor_code)

  const item_code = activeTabData?.formEditState?.item ? activeTabData?.formEditState?.item : data?.item_code
  const useGetUom = useGetListUom({
    paged: true,
    PageNumber: 1,
    PageSize: 200,
    QuerySearch: item_code,
    whseCode: whseCodeForUom ? whseCodeForUom : data?.whse_code
  })
  const { data: getListUomData, isFetching: isUomFetching } = useGetUom

  useEffect(() => {
    if (getListUomData?.data[0]?.uoms.length === undefined && !isUomFetching) {
      dispatch(
        utilActions.UtilsShowAlert({
          type: 'error',
          msg: `The warehouse ${
            whseCodeForUom ? whseCodeForUom : data?.whse_code
          } does not have the item ${data?.item_code}..!!`
        })
      )
      setValue(
        'whse_code',
        listWhseCode.find((item: any) => item.whse_code === data?.whse_code)
      )
      setWhseCodeForUom(data?.whse_code)
    }
  }, [
    data?.item_code,
    data?.whse_code,
    dispatch,
    getListUomData?.data,
    isUomFetching,
    listWhseCode,
    setValue,
    whseCodeForUom
  ])

  useEffect(() => {
    const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
    if (isUomFetching) {
      loadingState.style.display = 'flex'
    } else {
      loadingState.style.display = 'none'
    }
  }, [isUomFetching])

  useEffect(() => {
    if (isReset || !isReset) {
      setIsFetching(true)
    }
    setTimeout(() => {
      setIsFetching(false)
    }, 50)

    if (data) {
      setValue(
        'whse_code',
        activeTabData?.formEditState?.whse_code
          ? activeTabData?.formEditState?.whse_code
          : listWhseCode.find((item: any) => item.whse_code === data?.whse_code)
      )
      setValue('line', activeTabData?.formEditState?.line ? activeTabData?.formEditState?.line : data?.req_line)
      setValue(
        'status_detail',
        activeTabData?.formEditState?.status_detail ? activeTabData?.formEditState?.status_detail : data?.status
      )
      setValue('item', activeTabData?.formEditState?.item ? activeTabData?.formEditState?.item : data?.item_code)
      setValue(
        'due_date',
        activeTabData?.formEditState?.due_date
          ? moment(activeTabData?.formEditState?.due_date).format('YYYY-MM-DD')
          : moment(data?.due_date).format('YYYY-MM-DD')
      )
      setValue(
        'item_desc',
        activeTabData?.formEditState?.item_desc ? activeTabData?.formEditState?.item_desc : data?.item_desc
      )
      setValue(
        'pr_status',
        activeTabData?.formEditState?.pr_status ? activeTabData?.formEditState?.pr_status : data?.req_status
      )
      setValue(
        'req_source',
        activeTabData?.formEditState?.req_source ? activeTabData?.formEditState?.req_source : data?.req_source
      )
      setValue('ordered', activeTabData?.formEditState?.ordered ? activeTabData?.formEditState?.ordered : data?.qty)
      setValue(
        'order_type',
        activeTabData?.formEditState?.order_type ? activeTabData?.formEditState?.order_type : data?.uom
      )
      setValue(
        'last_update_by',
        activeTabData?.formEditState?.last_update_by
          ? activeTabData?.formEditState?.last_update_by
          : data?.last_update_by
      )
      setValue(
        'vendor_code',
        activeTabData?.formEditState?.vendor_code ? activeTabData?.formEditState?.vendor_code : data?.vendor_code
      )
      setValue(
        'original_price_general',
        activeTabData?.formEditState?.original_price_general
          ? CoreUtilsNumbro.default.formatCurrency(
              Number(activeTabData?.formEditState?.original_price_general?.split(',')?.join('')).toFixed(2)
            )
          : CoreUtilsNumbro.default.formatCurrency(Number(data?.vendor_price).toFixed(2))
      )
      setValue(
        'after_discount',
        activeTabData?.formEditState?.after_discount
          ? activeTabData?.formEditState?.after_discount
          : data?.vendor_price - data?.discount
      )
      setValue(
        'subtotal_price',
        activeTabData?.formEditState?.subtotal_price
          ? activeTabData?.formEditState?.subtotal_price
          : data?.subtotal_price
      )
      setValue(
        'discount',
        activeTabData?.formEditState?.discount ? activeTabData?.formEditState?.discount : data?.discount
      )

      //===========================================================================
      setValue('po_first', data?.po_first)
      setValue('po_mid', data?.po_mid)
      setValue('po_last', data?.po_last)
      setValue('quoted', data?.quoted)
      setValue('original_price_costs', data?.original_price_costs)
      setValue('freight', data?.freight)
      setValue('discount_costs', data?.discount_costs)
      setValue('brokerage', data?.brokerage)
      setValue('insurance', data?.insurance)
      setValue('local_freight', data?.local_freight)
      setValue('last_price', data?.last_price)
      setValue('update_job_unit_cost', data?.update_job_unit_cost)
      //===========================================================================
      setValueItemCode(activeTabData?.formEditState?.item ? activeTabData?.formEditState?.item : data?.item_code)
      searchItemValue(activeTabData?.formEditState?.item ? activeTabData?.formEditState?.item : data?.item_code)

      setValueUom(activeTabData?.formEditState?.order_type ? activeTabData?.formEditState?.order_type : data?.uom)
      setValueQty(activeTabData?.formEditState?.ordered ? activeTabData?.formEditState?.ordered : data?.qty)
      setValueDiscount(activeTabData?.formEditState?.discount ? activeTabData?.formEditState?.discount : data?.discount)
      setReqSource(
        activeTabData?.formEditState?.req_source ? activeTabData?.formEditState?.req_source : data?.req_source
      )
      setValues(
        activeTabData?.formEditState?.vendor_code
          ? activeTabData?.formEditState?.vendor_code
          : data?.vendor_code !== ''
          ? `${valueSelectedVendor?.vendor_code} - ${valueSelectedVendor?.vendor_name}`
          : ''
      )
      setNewValueVendor(
        activeTabData?.formEditState?.newValueVendor
          ? activeTabData?.formEditState?.newValueVendor
          : obj?.vendor_code
          ? {
              ...obj,
              vendorLabel: `${obj?.vendor_code} - ${obj?.vendor_name}`
            }
          : null
      )

      // setValueVendorCode(
      //   activeTabData?.formEditState?.vendor_code
      //     ? activeTabData?.formEditState?.vendor_code
      //     : data?.vendor_code !== ''
      //     ? `${data?.vendor_code} - ${data?.vendor_name}`
      //     : ''
      // )
      // setOriginalPrice(
      //   activeTabData?.formEditState?.original_price_general
      //     ? activeTabData?.formEditState?.original_price_general
      //     : data?.vendor_price
      // )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    valueSelectedVendor?.vendor_name,
    valueSelectedVendor?.vendor_code,
    activeTabData?.formEditState,
    data,
    setValue,
    setValueItemCode,
    setValueUom,
    setValueQty,
    setValueDiscount,
    setReqSource,
    obj
    // setOriginalPrice,
    // setValueVendorCode,
  ])

  const onSubmit = useCallback(
    (val: FormAddPrHeadLine) => {
      val.original_price_general = val.original_price_general?.replace(/,/g, '')
      val.order_type = valueUom
      val.discount = valueDiscount
      val.whse_code = watchfield?.whse_code

      setFormData(val)
    },
    [valueUom, valueDiscount, watchfield?.whse_code, setFormData]
  )

  const [valueTab, setValueTab] = useState<string>('general')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const getVendorPrice = useCallback(
    (e: any, type: string) => {
      setValue('original_price_general', '0')
      setValue('discount', 0)
      setValueDiscount(0)
      isGetVendorPrice(e !== undefined ? true : false)

      if (valueItemCode !== '' && valueUom !== '' && valueQty !== 0) {
        const params = {
          item_code: type === 'item' ? e : valueItemCode,
          site_code: userData.user_whse.default_site_code,
          item_qty: type === 'qty' ? e : valueQty,
          uom: type === 'uom' ? e : valueUom,
          doc_date: moment(router?.query?.date).format('YYYY-MM-DD')
        }

        if (data?.rfq_price === null && e !== undefined) {
          const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
          loadingState.style.display = 'flex'

          HttpClient.get(`/api/masterdata/vendors/price/${type === 'vendor' ? e : newValueVendor.vendor_code}`, {
            params
          })
            .then((response: any) => {
              setValue(
                'original_price_general',
                CoreUtilsNumbro.default.formatCurrency(response?.data?.result?.vendor_price)
              )
              setValue('vendor_code', response?.data?.result?.vendor_code)

              const timer = setTimeout(() => {
                loadingState.style.display = 'none'
                isGetVendorPrice(false)
              }, 800)
              return () => {
                clearTimeout(timer)
              }

              // setOriginalPrice(response?.data?.result?.vendor_price)
              // setValue('subtotal_price', response?.data?.result?.subtotal_price)
              // type !== 'uom' && setValueDiscount(valueDiscount !== 0 ? valueDiscount : 0)
              // setValue('discount', 0)
            })
            .catch((err: any) => {
              loadingState.style.display = 'none'
              console.log('error>>getPrice', err)
            })
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      isGetVendorPrice,
      setValue,
      values,
      valueItemCode,
      valueUom,
      valueQty,
      data,
      newValueVendor,
      // setValueVendorCode,
      setValueDiscount,
      setValueItemCode,
      setValueUom,
      setValueQty
    ]
  )

  useEffect(() => {
    const data = {
      line: getValues('line'),
      status_detail: getValues('status_detail'),
      item: getValues('item'),
      due_date: watchfield.due_date,
      item_desc: getValues('item_desc'),
      pr_status: getValues('pr_status'),
      req_source: reqSource,
      ordered: getValues('ordered'),
      order_type: valueUom,
      last_update_by: getValues('last_update_by'),
      vendor_code: watchfield.vendor_code,
      original_price_general: getValues('original_price_general'),
      after_discount: getValues('after_discount'),
      subtotal_price: getValues('subtotal_price'),
      discount: getValues('discount'),
      whse_code: getValues('whse_code'),
      newValueVendor
    }
    setForm(data)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    watchfield.vendor_code,
    newValueVendor,
    getValues('line'),
    getValues('whse_code'),
    getValues('status_detail'),
    getValues('item'),
    watchfield.due_date,
    getValues('item_desc'),
    getValues('pr_status'),
    reqSource,
    getValues('ordered'),
    valueUom,
    getValues('last_update_by'),
    values,
    getValues('original_price_general'),
    getValues('after_discount'),
    getValues('subtotal_price'),
    getValues('discount')
  ])

  useEffect(() => {
    const orignalPrice = watchfield.original_price_general?.split(',')?.join('') ?? 0
    const afterDiscount = Number(orignalPrice) - Number(watchfield.discount ?? 0)
    const qty = Number(watchfield.ordered ?? 0)
    setValue('after_discount', afterDiscount)
    setValue('subtotal_price', (afterDiscount * qty).toString())
  }, [setValue, watchfield.discount, watchfield.ordered, watchfield.original_price_general])

  const renderOptionsWhseCode = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.whse_code}>
        {option.whse_code}
      </li>
    )
  }
  console.log('newValueVendor', newValueVendor)
  const renderMain = useMemo(() => {
    // if (!isFetching) {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Grid container>
              <Grid item xs={12}>
                <Grid container spacing={3} sx={{ mt: 0, mb: 5 }}>
                  <Grid item xs={isVisible(fieldData, 'convert') ? 4 : 8}>
                    <Typography variant='h6' gutterBottom sx={{ mb: 0 }}>
                      Form Vendor
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    {isVisible(fieldData, 'rfq_generate') && (
                      <Button
                        id='rfq_generate'
                        color='primary'
                        disabled={isEnable(fieldData, 'rfq_generate')}
                        variant='contained'
                        size='medium'
                        type='button'
                        fullWidth
                        onClick={() => {
                          onRfqGenerateAction()
                        }}
                      >
                        Rfq Generate
                      </Button>
                    )}
                  </Grid>
                  {isVisible(fieldData, 'convert') && (
                    <Grid item xs={4}>
                      <Button
                        id='convert'
                        color='primary'
                        disabled={isEnable(fieldData, 'convert')}
                        variant='contained'
                        size='medium'
                        type='button'
                        fullWidth
                        onClick={() => {
                          window.open(
                            `/${router.locale}/purchase-requisition/convert/${data?.req_num}?req=${data?.req_num_desc}`,
                            '_blank'
                          )
                        }}
                      >
                        Convert PO
                      </Button>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </Grid>

            <Grid container>
              <Grid item xs={12}>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  {isVisible(fieldData, 'requisition') && (
                    <Grid item xs={4}>
                      <>
                        <TextField
                          id='requisition'
                          label='Req Num'
                          type='text'
                          size='small'
                          value={router?.query?.req}
                          disabled={isEnable(fieldData, 'requisition')}
                          fullWidth
                          placeholder='Req Num'
                          color='primary'
                          {...register('requisition', isMandatory(fieldData, 'requisition'))}
                          error={get(errors, 'requisition.message', '') === '' ? false : true}
                        />
                        {errors.requisition && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.requisition.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'status') && (
                    <Grid item xs={4}>
                      <>
                        <TextField
                          id='status'
                          label='Status Purchasing'
                          type='text'
                          size='small'
                          value={data?.str_line_status_purchasing}
                          // disabled={isEnable(fieldData, 'status')}
                          disabled
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Status Purchasing'
                          color='primary'
                          {...register('status', isMandatory(fieldData, 'status'))}
                          error={get(errors, 'status.message', '') === '' ? false : true}
                        />
                        {errors.status && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'date') && (
                    <Grid item xs={4}>
                      <>
                        <TextField
                          id='date'
                          label='Date'
                          type='date'
                          size='small'
                          value={router?.query?.date}
                          disabled={isEnable(fieldData, 'date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Date'
                          color='primary'
                          {...register('date', isMandatory(fieldData, 'date'))}
                          error={get(errors, 'requester.message', '') === '' ? false : true}
                        />
                        {errors.date && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.date.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                </Grid>
                <Divider sx={{ my: 4 }} />
                <Grid container spacing={3} direction='row' justifyContent='space-between' sx={{ mb: 0 }}>
                  {isVisible(fieldData, 'line') && (
                    <Grid item xs={2}>
                      <>
                        <TextField
                          id='line'
                          label='Req Line'
                          type='text'
                          size='small'
                          // disabled={isEnable(fieldData, 'line')}
                          disabled
                          fullWidth
                          placeholder='Req Line'
                          color='primary'
                          {...register('line', isMandatory(fieldData, 'line'))}
                          error={get(errors, 'line.message', '') === '' ? false : true}
                        />
                        {errors.line && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.line.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'whse_code') && (
                    <Grid item xs={3}>
                      <>
                        <FormControl fullWidth>
                          <Autocomplete
                            size='small'
                            disableClearable
                            options={listWhseCode || []}
                            renderOption={renderOptionsWhseCode}
                            getOptionLabel={(options: WhseCodeDetailList) => options.whse_code}
                            isOptionEqualToValue={(option, value) => option.whse_code === value.whse_code}
                            value={
                              watchfield?.whse_code || {
                                whse_code: ''
                              }
                            }
                            onChange={(_, values) => {
                              setValue('whse_code', values)
                              setWhseCodeForUom(values.whse_code)
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                label='Whse Code'
                                placeholder='Choose Whse Code'
                                color='primary'
                              />
                            )}
                          />
                        </FormControl>
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'status_detail') && (
                    <Grid item xs={5}>
                      <>
                        <TextField
                          id='status_detail'
                          label='Status Purchase'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'status_detail')}
                          fullWidth
                          placeholder='Status Purchase'
                          color='primary'
                          {...register('status_detail', isMandatory(fieldData, 'status_detail'))}
                          error={get(errors, 'status_detail.message', '') === '' ? false : true}
                        />
                        {errors.status_detail && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.status_detail.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'item') && (
                    <Grid item xs={7}>
                      <>
                        <TextField
                          id='item'
                          label='Item Code'
                          type='text'
                          size='small'
                          // disabled={isEnable(fieldData, 'item_desc')}
                          disabled
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('item', isMandatory(fieldData, 'item'))}
                          error={get(errors, 'item.message', '') === '' ? false : true}
                        />
                        {errors.item_desc && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.item_desc.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'due_date') && (
                    <Grid item xs={5}>
                      <>
                        <TextField
                          id='due_date'
                          label='Due Date'
                          type='date'
                          size='small'
                          disabled={isEnable(fieldData, 'due_date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Due Date'
                          color='primary'
                          {...register('due_date', isMandatory(fieldData, 'due_date'))}
                          error={get(errors, 'due_date.message', '') === '' ? false : true}
                        />
                        {errors.due_date && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.due_date.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'item_desc') && (
                    <Grid item xs={7}>
                      <>
                        <TextField
                          id='item_desc'
                          label='Item Name'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'item_desc')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('item_desc', isMandatory(fieldData, 'item_desc'))}
                          error={get(errors, 'item_desc.message', '') === '' ? false : true}
                        />
                        {errors.item_desc && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.item_desc.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_status') && (
                    <Grid item xs={5}>
                      <>
                        <TextField
                          id='pr_status'
                          label='PR Status'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_status')}
                          fullWidth
                          placeholder='PR Status'
                          color='primary'
                          {...register('pr_status', isMandatory(fieldData, 'pr_status'))}
                          error={get(errors, 'pr_status.message', '') === '' ? false : true}
                        />
                        {errors.pr_status && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.pr_status.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <Grid container spacing={3}>
                      {isVisible(fieldData, 'ordered') && (
                        <Grid item xs={5}>
                          <>
                            <NumericFormat
                              id='ordered'
                              size='small'
                              className='form-control'
                              fullWidth
                              customInput={TextField}
                              label='QTY'
                              placeholder='QTY'
                              value={valueQty}
                              onValueChange={val => {
                                setValueQty(val?.floatValue)
                                setValue('ordered', val.floatValue?.toString())
                              }}
                              {...register('ordered', isMandatory(fieldData, 'ordered'))}
                              error={get(errors, 'ordered.message', '') === '' ? false : true}
                            />
                            {errors.ordered && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.ordered.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'order_type') && (
                        <Grid item xs={3}>
                          <FormControl fullWidth>
                            <InputLabel id='demo-simple-select-label' shrink={true}>
                              UoM
                            </InputLabel>
                            {!isUomFetching ? (
                              <>
                                <Select
                                  size='small'
                                  label='UoM'
                                  value={valueUom}
                                  onChange={e => {
                                    setValueUom(e.target.value)
                                    setValue('discount', 0)
                                    setValueDiscount(0)
                                    getVendorPrice(e.target.value, 'uom')
                                  }}
                                >
                                  {getListUomData?.data[0]?.uoms?.map((item: any, idx: number) => (
                                    <MenuItem key={idx} value={item}>
                                      {item}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </>
                            ) : (
                              <Grid item xs={12}>
                                <Skeleton variant='rounded' width='100%' height={40} />
                              </Grid>
                            )}
                          </FormControl>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'req_source') && (
                        <Grid item xs={4}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>Req Source</InputLabel>
                              <Select
                                size='small'
                                label='Req Source'
                                value={reqSource}
                                {...register('req_source', isMandatory(fieldData, 'req_source'))}
                                onChange={e => {
                                  setReqSource(e.target.value)
                                }}
                              >
                                {reqSourceData?.data?.result?.map((item: any, idx: number) => (
                                  <MenuItem key={idx} value={item.code}>
                                    {item.code} - {item.name}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                            {errors.req_source && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.req_source.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>
                  {isVisible(fieldData, 'last_update_by') && (
                    <Grid item xs={5}>
                      <>
                        <TextField
                          id='last_update_by'
                          label='Last Update By'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'last_update_by')}
                          fullWidth
                          placeholder='Last Update By'
                          color='primary'
                          {...register('last_update_by', isMandatory(fieldData, 'last_update_by'))}
                          error={get(errors, 'last_update_by.message', '') === '' ? false : true}
                        />
                        {errors.last_update_by && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.last_update_by.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                </Grid>

                <TabContext value={valueTab}>
                  <TabList
                    variant='scrollable'
                    scrollButtons={false}
                    onChange={handleTabsChange}
                    sx={{
                      borderBottom: theme => `1px solid ${theme.palette.divider}`
                    }}
                  >
                    <Tab sx={{ py: 0 }} value='general' label='General' />
                    {/* <Tab sx={{ py: 0 }} value='costs' label='Costs' /> */}
                  </TabList>
                  <TabPanel value='general' sx={{ p: 0, pb: 5 }}>
                    <Grid container spacing={3} sx={{ my: 2 }}>
                      {isVisible(fieldData, 'vendor_code') && (
                        <Grid item xs={12}>
                          {!masterVendorFetch ? (
                            <>
                              {masterVendor?.length !== 0 ? (
                                <Autocomplete
                                  id='vendor_code'
                                  disablePortal
                                  disableClearable
                                  limitTags={2}
                                  options={
                                    masterVendor?.map((e: any) => ({
                                      ...e,
                                      vendorLabel: `${e?.vendor_code} - ${e?.vendor_name}`
                                    })) || []
                                  }
                                  isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                                  onChange={(_, values) => {
                                    setNewValueVendor(values)
                                    getVendorPrice(values.vendor_code, 'vendor')
                                    setValue('vendor_code', values.vendor_code)
                                  }}
                                  value={newValueVendor || []}
                                  getOptionLabel={(options: any) => options.vendorLabel || options}
                                  renderOption={(props, option) => {
                                    return (
                                      <li {...props} key={option.vendor_code}>
                                        {option.vendorLabel}
                                      </li>
                                    )
                                  }}
                                  fullWidth
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      className='form-control'
                                      placeholder='Vendor'
                                      size='small'
                                      InputLabelProps={{ shrink: true }}
                                      label='Vendor'
                                      color='primary'
                                    />
                                  )}
                                />
                              ) : (
                                <TextField
                                  id='vendor_code'
                                  label='Vendor'
                                  type='text'
                                  size='small'
                                  InputLabelProps={{ shrink: true }}
                                  disabled
                                  fullWidth
                                  placeholder='Vendor'
                                  color='primary'
                                  value={
                                    data.vendor_code !== '' && data.vendor_code !== null
                                      ? `${newValueVendor?.vendor_code} - ${newValueVendor?.vendor_name}`
                                      : ''
                                  }
                                />
                              )}
                            </>
                          ) : (
                            <Grid item xs={12}>
                              <Skeleton variant='rounded' width='100%' height={40} />
                            </Grid>
                          )}
                        </Grid>
                      )}
                      {!masterVendorFetch ? (
                        <>
                          {isVisible(fieldData, 'original_price_general') && (
                            <Grid item xs={3}>
                              <>
                                <TextField
                                  id='original_price_general'
                                  label='Original Price'
                                  className='field-currency'
                                  type='text'
                                  size='small'
                                  disabled
                                  fullWidth
                                  InputLabelProps={{
                                    shrink: true
                                  }}
                                  // onBlurCapture={(e: any) => {
                                  //   if (e !== null) {
                                  //     setOriginalPrice(e.target.value)
                                  //     // getVendorPrice(e.target.value, 'qty')
                                  //   }
                                  // }}
                                  color='primary'
                                  {...register(
                                    'original_price_general',
                                    isMandatory(fieldData, 'original_price_general')
                                  )}
                                  error={get(errors, 'original_price_general.message', '') === '' ? false : true}
                                />
                                {errors.original_price_general && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors.original_price_general.message}
                                  </FormHelperText>
                                )}
                              </>
                            </Grid>
                          )}
                          {isVisible(fieldData, 'discount') && (
                            <Grid item xs={3}>
                              <>
                                <NumericFormat
                                  id='discount'
                                  size='small'
                                  className='form-control field-currency'
                                  fullWidth
                                  customInput={TextField}
                                  label='Discount'
                                  placeholder='Discount'
                                  disabled={masterVendor?.length === 0}
                                  thousandSeparator=','
                                  decimalSeparator='.'
                                  value={valueDiscount}
                                  onValueChange={val => {
                                    setValue('discount', val?.floatValue)
                                    setValueDiscount(val?.floatValue)
                                  }}
                                  {...register('discount', isMandatory(fieldData, 'discount'))}
                                  error={get(errors, 'discount.message', '') === '' ? false : true}
                                />
                                {errors.discount && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors.discount.message}
                                  </FormHelperText>
                                )}
                              </>
                            </Grid>
                          )}
                          {isVisible(fieldData, 'after_discount') && (
                            <Grid item xs={3}>
                              <>
                                <TextField
                                  id='after_discount'
                                  label='After Discount'
                                  className='field-currency'
                                  type='text'
                                  size='small'
                                  // disabled={isEnable(fieldData, 'after_discount')}
                                  value={CoreUtilsNumbro.default.formatCurrency(
                                    Number(watchfield.after_discount ?? 0).toFixed(2)
                                  )}
                                  disabled
                                  fullWidth
                                  InputLabelProps={{ shrink: true }}
                                  placeholder='After Discount'
                                  color='primary'
                                  // {...register('after_discount', isMandatory(fieldData, 'after_discount'))}
                                  error={get(errors, 'after_discount.message', '') === '' ? false : true}
                                />
                                {errors.after_discount && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors.after_discount.message}
                                  </FormHelperText>
                                )}
                              </>
                            </Grid>
                          )}
                          {isVisible(fieldData, 'subtotal_price') && (
                            <Grid item xs={3}>
                              <>
                                <TextField
                                  id='subtotal_price'
                                  label='Subtotal Price'
                                  className='field-currency'
                                  type='text'
                                  size='small'
                                  // disabled={isEnable(fieldData, 'subtotal_price')}
                                  disabled
                                  fullWidth
                                  InputLabelProps={{ shrink: true }}
                                  value={CoreUtilsNumbro.default.formatCurrency(
                                    Number(watchfield.subtotal_price ?? 0).toFixed(2)
                                  )}
                                  placeholder='Subtotal Price'
                                  color='primary'
                                  // {...register('subtotal_price', isMandatory(fieldData, 'subtotal_price'))}
                                  error={get(errors, 'subtotal_price.message', '') === '' ? false : true}
                                />
                                {errors.subtotal_price && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors.subtotal_price.message}
                                  </FormHelperText>
                                )}
                              </>
                            </Grid>
                          )}
                        </>
                      ) : (
                        <Grid item xs={12}>
                          <Skeleton variant='rounded' width='100%' height={40} />
                        </Grid>
                      )}
                    </Grid>
                    {/* <Divider sx={{ my: 5 }} /> */}
                    <Grid container spacing={3}>
                      {isVisible(fieldData, 'po_first') && (
                        <Grid item xs={4}>
                          <>
                            <TextField
                              id='po_first'
                              label='PO'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'po_first')}
                              fullWidth
                              placeholder='PO'
                              color='primary'
                              {...register('po_first', isMandatory(fieldData, 'po_first'))}
                              error={get(errors, 'po_first.message', '') === '' ? false : true}
                            />
                            {errors.po_first && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.po_first.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'po_mid') && (
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='po_mid'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'po_mid')}
                              fullWidth
                              color='primary'
                              {...register('po_mid', isMandatory(fieldData, 'po_mid'))}
                              error={get(errors, 'po_mid.message', '') === '' ? false : true}
                            />
                            {errors.po_mid && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.po_mid.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'po_last') && (
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='po_last'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'po_last')}
                              fullWidth
                              color='primary'
                              {...register('po_last', isMandatory(fieldData, 'po_last'))}
                              error={get(errors, 'po_last.message', '') === '' ? false : true}
                            />
                            {errors.po_last && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.po_last.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'quoted') && (
                        <>
                          <Grid item xs={12}>
                            <FormControlLabel
                              id='quoted'
                              label='Quoted'
                              control={<Checkbox />}
                              sx={{
                                '& .MuiFormControlLabel-label': {
                                  color: 'text.primary'
                                }
                              }}
                            />
                          </Grid>
                        </>
                      )}
                    </Grid>
                  </TabPanel>
                  {/* <Divider sx={{ my: 3 }} /> */}
                </TabContext>

                <Grid item xs={12} sx={{ marginTop: 0 }}>
                  {isVisible(fieldData, 'btn_update') && (
                    <>
                      {!btnSaveAction ? (
                        <Button
                          id='btn_update'
                          color='primary'
                          sx={{ display: 'none' }}
                          disabled={isEnable(fieldData, 'btn_update')}
                          variant='contained'
                          size='medium'
                          type='submit'
                        >
                          Save
                        </Button>
                      ) : (
                        <LoadingButton
                          sx={{ display: 'none' }}
                          loading
                          loadingPosition='start'
                          startIcon={<Save />}
                          variant='contained'
                        >
                          Save
                        </LoadingButton>
                      )}
                    </>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    masterVendorFetch,
    handleSubmit,
    onSubmit,
    fieldData,
    router?.query?.req,
    router?.query?.date,
    router.locale,
    register,
    errors,
    data?.str_line_status_purchasing,
    data.rfq_num,
    data?.req_num,
    data?.req_num_desc,
    listWhseCode,
    watchfield?.whse_code,
    watchfield.after_discount,
    watchfield.subtotal_price,
    valueQty,
    isUomFetching,
    valueUom,
    getListUomData?.data,
    reqSource,
    reqSourceData?.data?.result,
    valueTab,
    masterVendor,
    newValueVendor,
    valueDiscount,
    btnSaveAction,
    onRfqGenerateAction,
    setValue,
    getVendorPrice
  ])

  return renderMain
}

export default FormEditInboxDetail
