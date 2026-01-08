import { useCallback, useEffect, useMemo, useState } from 'react'
import { Autocomplete, Button, Divider, FormHelperText, Grid, Skeleton, TextField, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddVendorPrice } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { isMandatory, isEnable } from '../../../../common'
import { useRouter } from 'next/router'
import { CoreUtilsNumbro } from '@prpo/utils'

interface MasterData {
  masterVendor: any
}

interface IProps {
  data: any
  dataRfq: any
  masterData: MasterData
  setFormData: (_val: FormAddVendorPrice) => void
  searchVendor: (_val: string) => void
  actionBack: (_val: boolean) => void
  actionDelete: (_val: number) => void
  setForm: (_val: any) => void
  requisitionID?: string
  isReset: boolean
  btnSaveAction: boolean
  btnDeleteAction: boolean
  approvalStatus: string
  rfqStatus: string
}

export function ModalAddUser(props: IProps) {
  const router = useRouter()
  const {
    setFormData,
    data,
    dataRfq,
    actionBack,
    requisitionID,
    masterData,
    searchVendor,
    isReset,
    btnSaveAction,
    actionDelete,
    btnDeleteAction,
    approvalStatus,
    rfqStatus,
    setForm
  } = props
  const optionCurrency = useMemo(() => ['IDR', 'USD', 'EUR'], [])
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )

  const {
    control,
    getValues,
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors }
  } = useForm<FormAddVendorPrice>({
    defaultValues: {}
  })
  const listVendor = masterData?.masterVendor?.map((object: any) => object)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)?.payload
    .editVendorPrice

  const [originalPrice, setOriginalPrice] = useState<number>(0)
  const [firstFetch, setFirstFetch] = useState<boolean>(true)
  const [discount, setDiscount] = useState<number>(0)
  const [isFetching, setIsFetching] = useState<boolean>(true)
  const [valueKeyDown, setValueKeyDown] = useState<string>('')
  const [values, setValues] = useState<any>()

  const watchAll = watch()

  useEffect(() => {
    if (isReset || !isReset) {
      setIsFetching(true)
      setFirstFetch(true)
    }
    setTimeout(() => {
      setIsFetching(false)
    }, 50)
  }, [isReset])

  useEffect(() => {
    if (data && firstFetch) {
      const obj = masterData?.masterVendor?.find((o: any) => o.vendor_code === data?.vendor_code)
      setValues(activeTabData?.valueVendor ? activeTabData?.valueVendor : `${data?.vendor_code} - ${data?.vendor_name}`)
      setValue('rfq_line', data.rfq_line)
      setValue('vendor_code', activeTabData?.vendorCode ? activeTabData?.vendorCode : data?.vendor_code)
      setValue('vendor_curr', data?.vendor_curr)
      setValue('vendor_qty', data?.vendor_qty)
      setValue(
        'vendor_price',
        activeTabData?.originalPrice
          ? activeTabData?.originalPrice
          : CoreUtilsNumbro.default.formatCurrency(data?.vendor_price)
      )
      setOriginalPrice(activeTabData?.originalPrice ? activeTabData?.originalPrice : data?.vendor_price)
      setValue('vendor_name', activeTabData?.vendorName ? activeTabData?.vendorName : obj ? obj.vendor_name : '')
      setValue(
        'after_discount',
        activeTabData?.afterDiscount
          ? CoreUtilsNumbro.default.formatCurrency(activeTabData.afterDiscount)
          : data.discount
          ? CoreUtilsNumbro.default.formatCurrency(
              parseFloat(Number(data?.vendor_price - data?.discount).toFixed(2)).toString()
            )
          : CoreUtilsNumbro.default.formatCurrency(data?.vendor_price)
      )
      setValue(
        'subtotal_price',
        activeTabData?.subTotalPrice
          ? CoreUtilsNumbro.default.formatCurrency(activeTabData?.subTotalPrice)
          : data.subtotal_price
          ? CoreUtilsNumbro.default.formatCurrency(data.subtotal_price)
          : CoreUtilsNumbro.default.formatCurrency(data?.vendor_price)
      )
      setValue(
        'discount',
        activeTabData?.discount
          ? activeTabData?.discount
          : data.discount
          ? CoreUtilsNumbro.default.formatCurrency(data.discount)
          : 0
      )
      setValue('rfq_num', data.rfq_num_desc)
      setDiscount(activeTabData?.discount ? activeTabData?.discount : data.discount ? data.discount : 0)
    }
  }, [data, isReset, masterData?.masterVendor, activeTabData, firstFetch, setValue])

  const onSubmit = useCallback(
    (data: FormAddVendorPrice) => {
      data.subtotal_price = data.subtotal_price?.toString().replace(/,/g, '')
      data.vendor_price = originalPrice !== data?.vendor_price ? originalPrice : data?.vendor_price
      data.discount = discount !== (data?.discount === null ? 0 : data?.discount) ? discount : data?.discount
      const returnVendor = masterData.masterVendor.find(
        (o: any) => o.vendor_code === data?.vendor_code?.split(' - ')[0]
      )
      if (valueKeyDown !== 'Enter' && returnVendor) {
        setFormData(data)
      } else {
        searchVendor('')
      }
    },
    [setFormData, searchVendor, valueKeyDown, discount, originalPrice, masterData]
  )

  const dataEditVendor = useMemo(() => {
    return {
      originalPrice: originalPrice,
      discount: discount,
      afterDiscount: watchAll.after_discount,
      subTotalPrice: watchAll.subtotal_price,
      valueVendor: values,
      vendorCode: watchAll.vendor_code,
      vendorName: watchAll.vendor_name
    }
  }, [
    discount,
    originalPrice,
    values,
    watchAll.after_discount,
    watchAll.subtotal_price,
    watchAll.vendor_code,
    watchAll.vendor_name
  ])

  useEffect(() => {
    setForm(dataEditVendor)
  }, [data, dataEditVendor, discount, getValues, originalPrice, setForm])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom sx={{ mb: 0 }}>
              Form Detail RFQ Vendor
            </Typography>
            <Grid container>
              <Grid item xs={12}>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  <Grid item xs={4}>
                    <>
                      <TextField
                        id='rfq_lines_edit_rfq_num'
                        label='RFQ Num'
                        type='text'
                        size='small'
                        value={data.rfq_num_desc ? data.rfq_num_desc : ''}
                        disabled
                        fullWidth
                        placeholder='RFQ Num'
                        color='primary'
                        {...register('rfq_num', isMandatory(fieldData, 'rfq_num'))}
                        error={get(errors, 'rfq_num.message', '') === '' ? false : true}
                      />
                      {errors.rfq_num && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.rfq_num.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <TextField
                        id='rfq_lines_edit_rfq_line'
                        label='RFQ Line'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        placeholder='RFQ Line'
                        color='primary'
                        {...register('rfq_line', isMandatory(fieldData, 'rfq_line'))}
                        error={get(errors, 'rfq_line.message', '') === '' ? false : true}
                      />
                      {errors.rfq_line && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.rfq_line.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <Autocomplete
                        disableClearable
                        id='rfq_lines_edit_vendor_currency'
                        options={optionCurrency}
                        defaultValue={'IDR'}
                        disabled
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('vendor_curr', isMandatory(fieldData, 'vendor_curr'))}
                            className='form-control'
                            placeholder='Currency'
                            size='small'
                            color='primary'
                            InputLabelProps={{ shrink: true }}
                            label='Currency'
                            error={get(errors, 'vendor_curr.message', '') === '' ? false : true}
                          />
                        )}
                      />
                      {errors.vendor_curr && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_curr.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={4}>
                    <>
                      <TextField
                        id='rfq_lines_edit_item_code'
                        label='Item Code'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.item_code}
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Item Code'
                        color='primary'
                      />
                    </>
                  </Grid>
                  <Grid item xs={8}>
                    <>
                      <TextField
                        id='rfq_lines_edit_item_desc'
                        label='Item Desc'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.item_desc}
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Item Desc'
                        color='primary'
                      />
                    </>
                  </Grid>
                  <Grid item xs={12}>
                    <>
                      {!isFetching ? (
                        <>
                          <Autocomplete
                            disablePortal
                            id='rfq_lines_edit_vendor_code'
                            disabled={(approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'}
                            defaultValue={
                              activeTabData?.vendorCode
                                ? activeTabData.vendorCode
                                : data?.vendor_code !== '' && data?.vendor_name !== null
                                ? `${data?.vendor_code} - ${data?.vendor_name}`
                                : ''
                            }
                            value={values}
                            options={listVendor?.map((e: any) => e?.vendor_code + ' - ' + e?.vendor_name) || []}
                            onChange={(e: any, newValue) => {
                              setValue('vendor_name', newValue ? e.target.textContent.split('-')[1].trim() : '')
                              setValue('vendor_code', newValue ? e.target.textContent.split('-')[0].trim() : '')
                              setValues(newValue)
                              setFirstFetch(false)
                            }}
                            // onChange={(e: any) => {
                            //   const value = e.target.textContent?.split(' - ')[0]
                            //   const obj = masterData.masterVendor.find((o: any) => o.vendor_code === value)
                            //   setValueVendorCode(e.target.textContent)
                            // }}
                            // onSelect={(e: any) => {
                            //   const value = e.target.value?.split(' - ')[0]
                            //   const obj = masterData.masterVendor.find((o: any) => o.vendor_code === value)
                            //   obj && getVendorPrice(value, 'vendor')
                            // }}
                            onKeyDown={(e: any) => setValueKeyDown(e.key)}
                            onBlur={() => setValueKeyDown('')}
                            onInputChange={(e: any) => {
                              if (e !== null) {
                                searchVendor(e.target.value)
                              }
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                {...register('vendor_code', isMandatory(fieldData, 'vendor_code'))}
                                className='form-control'
                                placeholder='Vendor'
                                size='small'
                                color='primary'
                                error={get(errors, 'vendor_code.message', '') === '' ? false : true}
                              />
                            )}
                          />
                          {errors.vendor_code && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_code.message}</FormHelperText>
                          )}
                        </>
                      ) : (
                        <Grid item xs={12}>
                          <Skeleton variant='rounded' width='100%' height={40} />
                        </Grid>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={3}>
                    <>
                      <TextField
                        id='rfq_lines_edit_vendor_qty'
                        label='QTY'
                        type='text'
                        size='small'
                        disabled
                        value={dataRfq.qty ? dataRfq.qty : ''}
                        fullWidth
                        placeholder='QTY'
                        color='primary'
                        {...register('vendor_qty', isMandatory(fieldData, 'vendor_qty'))}
                        error={get(errors, 'vendor_qty.message', '') === '' ? false : true}
                      />
                      {errors.vendor_qty && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_qty.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={3}>
                    <>
                      <TextField
                        id='rfq_lines_edit_vendor_qty'
                        label='UoM'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.uom ? dataRfq.uom : ''}
                        color='primary'
                      />
                    </>
                  </Grid>
                </Grid>
                <Divider sx={{ mt: 4 }} textAlign='center'>
                  Price
                </Divider>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  <Grid item xs={12}>
                    <Grid container spacing={3}>
                      <Grid item xs={3}>
                        <>
                          <NumericFormat
                            id='rfq_lines_edit_price'
                            size='small'
                            className='form-control field-currency'
                            fullWidth
                            customInput={TextField}
                            label='Price'
                            placeholder='Price'
                            value={originalPrice}
                            disabled={(approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'}
                            thousandSeparator=','
                            decimalSeparator='.'
                            onValueChange={(e: any) => {
                              const originalPrice = e.floatValue ? e.floatValue : 0
                              const afterDiscount = originalPrice - discount
                              const subtotalPrice = (originalPrice - discount) * Number(dataRfq.qty)
                              setValue(
                                'after_discount',
                                e.floatValue === ''
                                  ? 0
                                  : discount === 0
                                  ? CoreUtilsNumbro.default.formatCurrency(afterDiscount?.toString())
                                  : CoreUtilsNumbro.default.formatCurrency(Number(afterDiscount.toFixed(2))?.toString())
                              )
                              setValue(
                                'subtotal_price',
                                e.floatValue === ''
                                  ? 0
                                  : discount === 0
                                  ? CoreUtilsNumbro.default.formatCurrency(subtotalPrice?.toString())
                                  : CoreUtilsNumbro.default.formatCurrency(Number(subtotalPrice.toFixed(2))?.toString())
                              )
                              setOriginalPrice(originalPrice)
                              setFirstFetch(false)
                            }}
                            {...register('vendor_price', isMandatory(fieldData, 'vendor_price'))}
                            error={get(errors, 'vendor_price.message', '') === '' ? false : true}
                          />
                          {errors.vendor_price && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_price.message}</FormHelperText>
                          )}
                        </>
                      </Grid>
                      <Grid item xs={3}>
                        <>
                          <NumericFormat
                            id='rfq_lines_edit_discount'
                            size='small'
                            className='form-control field-currency'
                            fullWidth
                            customInput={TextField}
                            label='Discount'
                            disabled={(approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'}
                            thousandSeparator=','
                            decimalSeparator='.'
                            value={discount}
                            onValueChange={(e: any) => {
                              const valueDiscount = e.floatValue ? e.floatValue : 0
                              const valueAfterDisc = originalPrice - valueDiscount
                              const valueSubtotal = valueAfterDisc * dataRfq.qty
                              setValue(
                                'after_discount',
                                CoreUtilsNumbro.default.formatCurrency(valueAfterDisc.toFixed(2))
                              )
                              setValue(
                                'subtotal_price',
                                CoreUtilsNumbro.default.formatCurrency(valueSubtotal.toFixed(2))
                              )
                              setDiscount(valueDiscount)
                              setFirstFetch(false)
                            }}
                            {...register('discount', isMandatory(fieldData, 'discount'))}
                            error={get(errors, 'discount.message', '') === '' ? false : true}
                          />
                          {errors.discount && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.discount.message}</FormHelperText>
                          )}
                        </>
                      </Grid>
                      <Grid item xs={3}>
                        <>
                          <TextField
                            id='rfq_lines_edit_after_discount'
                            label='After Discount'
                            className='field-currency'
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            placeholder='After Discount'
                            InputLabelProps={{ shrink: true }}
                            color='primary'
                            {...register('after_discount', isMandatory(fieldData, 'after_discount'))}
                            error={get(errors, 'after_discount.message', '') === '' ? false : true}
                          />
                          {errors.after_discount && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors.after_discount.message}
                            </FormHelperText>
                          )}
                        </>
                      </Grid>
                      <Grid item xs={3}>
                        <>
                          <TextField
                            id='rfq_lines_edit_subtotal_price'
                            label='Subtotal Price'
                            className='field-currency'
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            placeholder='Subtotal Price'
                            InputLabelProps={{ shrink: true }}
                            color='primary'
                            {...register('subtotal_price', isMandatory(fieldData, 'subtotal_price'))}
                            error={get(errors, 'subtotal_price.message', '') === '' ? false : true}
                          />
                          {errors.subtotal_price && (
                            <FormHelperText sx={{ color: 'error.main' }}>
                              {errors.subtotal_price.message}
                            </FormHelperText>
                          )}
                        </>
                      </Grid>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
              {(approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft' ? (
                ''
              ) : (
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <Divider />
                  <>
                    <Button
                      id='rfq_lines_edit_back'
                      color='primary'
                      variant='contained'
                      size='medium'
                      disabled={isEnable(fieldData, 'btn_back')}
                      type='button'
                      onClick={() => actionBack(false)}
                      sx={{ my: 2 }}
                    >
                      Back
                    </Button>
                    {!btnSaveAction ? (
                      <Button
                        id='rfq_lines_edit_update'
                        color='primary'
                        variant='contained'
                        size='medium'
                        disabled={isEnable(fieldData, 'btn_submit')}
                        type='submit'
                        sx={{ my: 2, ml: 2 }}
                      >
                        Update
                      </Button>
                    ) : (
                      <LoadingButton
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                        sx={{ my: 2, ml: 2 }}
                      >
                        Update
                      </LoadingButton>
                    )}
                    {!btnDeleteAction ? (
                      <Button
                        id='rfq_lines_edit_delete'
                        color='error'
                        variant='contained'
                        size='medium'
                        disabled={isEnable(fieldData, 'btn_submit')}
                        type='button'
                        onClick={() => actionDelete(data.id)}
                        sx={{ my: 2, ml: 2 }}
                      >
                        Delete Vendor
                      </Button>
                    ) : (
                      <LoadingButton
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                        sx={{ my: 2, ml: 2 }}
                      >
                        Delete Vendor
                      </LoadingButton>
                    )}
                  </>
                </Grid>
              )}
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    rfqStatus,
    handleSubmit,
    onSubmit,
    data.rfq_num_desc,
    data?.vendor_code,
    data?.vendor_name,
    data.id,
    register,
    fieldData,
    errors,
    optionCurrency,
    dataRfq.item_code,
    dataRfq.item_desc,
    dataRfq.qty,
    dataRfq.uom,
    isFetching,
    approvalStatus,
    activeTabData?.vendorCode,
    values,
    listVendor,
    originalPrice,
    discount,
    btnSaveAction,
    btnDeleteAction,
    setValue,
    searchVendor,
    actionBack,
    actionDelete
  ])

  return renderMain
}

export default ModalAddUser
