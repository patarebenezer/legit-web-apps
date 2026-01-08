import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { get } from 'lodash'
import { Autocomplete, Button, Divider, FormHelperText, Grid, Skeleton, TextField, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { NumericFormat } from 'react-number-format'
import { isMandatory, isEnable } from '../../../../common'
import { FormAddVendorPrice, IListMasterVendor, valueRfq } from 'src/types'
import { useRouter } from 'next/router'
import { CoreUtilsNumbro } from '@prpo/utils'

interface MasterData {
  masterVendor: any
}

interface IProps {
  dataRfq: any
  masterData: MasterData
  isReset: boolean
  setFormData: (_val: FormAddVendorPrice) => void
  setForm: (_val: any) => void
  onClickButtonDeleteLine: (_val: valueRfq) => void
  btnSaveAction: boolean
  approvalStatus: string
  btnDeleteAction: boolean
  rfqStatus: string
}

export function ModalAddUser(props: IProps) {
  const {
    isReset,
    setFormData,
    dataRfq,
    masterData,
    btnSaveAction,
    approvalStatus,
    setForm,
    btnDeleteAction,
    onClickButtonDeleteLine,
    rfqStatus
  } = props
  const {
    watch,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<FormAddVendorPrice>({
    defaultValues: {}
  })
  const router = useRouter()

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)?.payload
    .addVendorPrice

  const [originalPrice, setOriginalPrice] = useState<number>(0)
  const [discount, setDiscount] = useState<number>(0)
  const [isFetching, setIsFetching] = useState<boolean>(false)

  const [values, setValues] = useState<any>('')

  const watchAll = watch()

  useEffect(() => {
    if (dataRfq) {
      setValue(
        'after_discount',
        activeTabData?.afterDiscount ? CoreUtilsNumbro.default.formatCurrency(activeTabData.afterDiscount) : ''
      )
      setValue(
        'subtotal_price',
        activeTabData?.subTotalPrice ? CoreUtilsNumbro.default.formatCurrency(activeTabData?.subTotalPrice) : ''
      )
      setValue('vendor_curr', activeTabData?.vendorCurrency ? activeTabData?.vendorCurrency : '')
      setValue(
        'vendor_price',
        activeTabData?.originalPrice ? CoreUtilsNumbro.default.formatCurrency(activeTabData?.originalPrice) : 0
      )
      setValue('vendor_code', activeTabData?.valueVendor ? activeTabData?.valueVendor?.vendor_code : '')
      setValue('vendor_name', activeTabData?.valueVendor ? activeTabData?.valueVendor?.vendor_name : '')
      setOriginalPrice(activeTabData?.originalPrice ? activeTabData?.originalPrice : 0)
      setDiscount(activeTabData?.discount ? activeTabData?.discount : 0)
      setValues(activeTabData?.valueVendor ? activeTabData?.valueVendor : '')
    }
  }, [setValue, isReset, reset, activeTabData, dataRfq])

  useEffect(() => {
    if (isReset || (!isReset && !activeTabData)) {
      setOriginalPrice(0)
      setDiscount(0)
      reset({
        after_discount: '',
        subtotal_price: '',
        vendor_price: '',
        discount: '',
        vendor_code: '',
        vendor_name: ''
      })
      setIsFetching(true)
    }
    setTimeout(() => {
      setIsFetching(false)
    }, 50)
  }, [activeTabData, isReset, reset])

  const optionCurrency = useMemo(() => ['IDR', 'USD', 'EUR'], [])

  const onSubmit = useCallback(
    (data: FormAddVendorPrice) => {
      data.rfq_num = dataRfq.rfq_num?.toString()
      data.rfq_line = dataRfq.rfq_line?.toString()
      data.vendor_qty = dataRfq.qty?.toString()
      data.vendor_curr = 'IDR'
      data.vendor_price = originalPrice
      data.discount = discount
      data.after_discount = data.after_discount
        ? CoreUtilsNumbro.default.unformatCurrency(data.after_discount.toString())
        : 0
      data.subtotal_price = data.subtotal_price
        ? CoreUtilsNumbro.default.unformatCurrency(data.subtotal_price.toString())
        : 0
      setFormData(data)
    },
    [dataRfq.rfq_num, dataRfq.rfq_line, dataRfq.qty, originalPrice, discount, setFormData]
  )

  const data = useMemo(() => {
    return {
      originalPrice: originalPrice,
      discount: discount,
      afterDiscount: watchAll.after_discount,
      subTotalPrice: watchAll.subtotal_price,
      vendorCurrency: watchAll.vendor_curr,
      valueVendor: values
    }
  }, [discount, originalPrice, values, watchAll.after_discount, watchAll.subtotal_price, watchAll.vendor_curr])

  useEffect(() => {
    setForm(data)
  }, [data, discount, originalPrice, setForm, values])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom sx={{ mb: 0 }}>
              Form Add RFQ Vendor
            </Typography>
            <Grid container>
              <Grid item xs={12}>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  <Grid item xs={12} sm={4}>
                    <>
                      <TextField
                        id='rfq_lines_add_rfq_num'
                        label='RFQ Num'
                        type='text'
                        size='small'
                        value={dataRfq.rfq_num_desc ? dataRfq.rfq_num_desc : ''}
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
                  <Grid item xs={12} sm={4}>
                    <>
                      <TextField
                        id='rfq_lines_add_rfq_line'
                        label='RFQ Line'
                        type='text'
                        size='small'
                        value={dataRfq.rfq_line ? dataRfq.rfq_line : ''}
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
                  <Grid item xs={12} sm={4}>
                    {dataRfq.req_num_desc ? (
                      <>
                        <Autocomplete
                          disableClearable
                          id='rfq_lines_add_vendor_currency'
                          options={optionCurrency}
                          onChange={(e: any, values: string) => {
                            setValue('vendor_curr', values)
                          }}
                          disabled={approvalStatus !== 'Draft'}
                          defaultValue={activeTabData?.vendorCurrency ? activeTabData.vendorCurrency : 'IDR'}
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
                    ) : (
                      <TextField
                        id='currency'
                        label='Currency'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        color='primary'
                      />
                    )}
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <>
                      <TextField
                        id='rfq_lines_add_item_code'
                        label='Item Code'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.item_code ? dataRfq.item_code : ''}
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Item Code'
                        color='primary'
                      />
                    </>
                  </Grid>
                  <Grid item xs={12} sm={8}>
                    <>
                      <TextField
                        id='rfq_lines_add_item_desc'
                        label='Item Desc'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.item_desc ? dataRfq.item_desc : ''}
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Item Desc'
                        color='primary'
                      />
                    </>
                  </Grid>
                  <Grid item xs={12}>
                    {!isFetching && dataRfq.req_num_desc ? (
                      <>
                        <Autocomplete
                          disableClearable
                          limitTags={2}
                          id='rfq_lines_add_vendor_code'
                          disabled={(approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'}
                          options={(masterData?.masterVendor as IListMasterVendor[]) || []}
                          onChange={(e, values) => {
                            setValue('vendor_name', values.vendor_name)
                            setValue('vendor_code', values.vendor_code)
                            setValues(values)
                          }}
                          getOptionLabel={(options: IListMasterVendor) =>
                            `${options.vendor_code} - ${options.vendor_name}`
                          }
                          fullWidth
                          isOptionEqualToValue={(option, value) => option.vendor_code === value.vendor_code}
                          value={
                            values
                              ? values
                              : {
                                  vendor_code: '',
                                  vendor_name: ''
                                }
                          }
                          renderOption={(
                            props: React.HTMLAttributes<HTMLLIElement>,
                            option: Partial<IListMasterVendor>
                          ) => {
                            return (
                              <li {...props} key={option.vendor_code}>
                                {option.vendor_code} - {option.vendor_name}
                              </li>
                            )
                          }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              className='form-control'
                              placeholder='Vendor'
                              size='small'
                              InputLabelProps={{ shrink: true }}
                              label='Vendor'
                              color='primary'
                              error={get(errors, 'vendor_code.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.vendor_code && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_code.message}</FormHelperText>
                        )}
                      </>
                    ) : !dataRfq.req_num_desc ? (
                      <TextField
                        id='rfq_lines_add_vendor_code'
                        label='Vendor'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        color='primary'
                      />
                    ) : (
                      <Grid item xs={12}>
                        <Skeleton variant='rounded' width='100%' height={40} />
                      </Grid>
                    )}
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <>
                      <TextField
                        id='rfq_lines_add_vendor_qty'
                        label='QTY'
                        type='text'
                        size='small'
                        disabled
                        fullWidth
                        value={dataRfq.qty ? dataRfq.qty : '0'}
                        color='primary'
                        {...register('vendor_qty', isMandatory(fieldData, 'vendor_qty'))}
                        error={get(errors, 'vendor_qty.message', '') === '' ? false : true}
                      />
                      {errors.vendor_qty && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_qty.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <>
                      <TextField
                        id='rfq_lines_add_vendor_qty'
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
                      <Grid item xs={6} sm={3}>
                        {dataRfq.qty ? (
                          <>
                            <NumericFormat
                              id='rfq_lines_add_price'
                              size='small'
                              disabled={
                                (approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'
                              }
                              className='form-control field-currency'
                              fullWidth
                              thousandSeparator=','
                              decimalSeparator='.'
                              customInput={TextField}
                              label='Price'
                              placeholder='Price'
                              value={CoreUtilsNumbro.default.formatCurrency(originalPrice?.toString())}
                              onValueChange={(e: any) => {
                                setOriginalPrice(e.floatValue ? e.floatValue : 0)
                                const originalPrice = e.floatValue ? e.floatValue : 0
                                const afterDiscount = originalPrice - discount
                                const subtotalPrice = (originalPrice - discount) * Number(dataRfq.qty)
                                setValue(
                                  'after_discount',
                                  e.floatValue === ''
                                    ? 0
                                    : discount === 0
                                    ? CoreUtilsNumbro.default.formatCurrency(afterDiscount?.toString())
                                    : CoreUtilsNumbro.default.formatCurrency(
                                        Number(afterDiscount.toFixed(2))?.toString()
                                      )
                                )
                                setValue(
                                  'subtotal_price',
                                  e.floatValue === ''
                                    ? 0
                                    : discount === 0
                                    ? CoreUtilsNumbro.default.formatCurrency(subtotalPrice?.toString())
                                    : CoreUtilsNumbro.default.formatCurrency(
                                        Number(subtotalPrice.toFixed(2))?.toString()
                                      )
                                )
                              }}
                              {...register('vendor_price', isMandatory(fieldData, 'vendor_price'))}
                              error={get(errors, 'vendor_price.message', '') === '' ? false : true}
                            />
                            {errors.vendor_price && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.vendor_price.message}
                              </FormHelperText>
                            )}
                          </>
                        ) : (
                          <TextField
                            id='rfq_lines_add_price'
                            value={0}
                            label='Price'
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            inputProps={{ style: { textAlign: 'end' } }}
                          />
                        )}
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        {dataRfq.qty ? (
                          <>
                            <NumericFormat
                              id='rfq_lines_add_discount'
                              size='small'
                              className='form-control field-currency'
                              fullWidth
                              disabled={
                                (approvalStatus !== '' && approvalStatus !== 'Rejected') || rfqStatus !== 'Draft'
                              }
                              customInput={TextField}
                              label='Discount'
                              thousandSeparator=','
                              decimalSeparator='.'
                              // placeholder='Discount'
                              value={CoreUtilsNumbro.default.formatCurrency(discount?.toString())}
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
                              }}
                              {...register('discount', isMandatory(fieldData, 'discount'))}
                              error={get(errors, 'discount.message', '') === '' ? false : true}
                            />
                            {errors.discount && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.discount.message}</FormHelperText>
                            )}
                          </>
                        ) : (
                          <TextField
                            id='rfq_lines_add_discount'
                            value={0}
                            label='Discount'
                            type='text'
                            size='small'
                            disabled
                            fullWidth
                            inputProps={{ style: { textAlign: 'end' } }}
                          />
                        )}
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <>
                          <TextField
                            id='rfq_lines_add_after_discount'
                            label='After Discount'
                            type='text'
                            className='field-currency'
                            size='small'
                            // disabled={isEnable(fieldData, 'after_discount')}
                            disabled
                            fullWidth
                            // placeholder='After Discount'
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
                      <Grid item xs={6} sm={3}>
                        <>
                          <TextField
                            id='rfq_lines_add_subtotal_price'
                            label='Subtotal Price'
                            className='field-currency'
                            type='text'
                            size='small'
                            // disabled={isEnable(fieldData, 'subtotal_price')}
                            disabled
                            fullWidth
                            // placeholder='Subtotal Price'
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
                    {!dataRfq.req_num_desc ? (
                      ''
                    ) : !btnSaveAction ? (
                      <Button
                        id='rfq_lines_add_submit'
                        color='primary'
                        variant='contained'
                        size='medium'
                        disabled={isEnable(fieldData, 'btn_submit')}
                        type='submit'
                        sx={{ my: 2 }}
                      >
                        Submit
                      </Button>
                    ) : (
                      <LoadingButton
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                        sx={{ my: 2 }}
                      >
                        Submit
                      </LoadingButton>
                    )}
                    {!dataRfq.req_num_desc ? (
                      ''
                    ) : !btnDeleteAction ? (
                      <Button
                        id='rfq_lines_add_delete'
                        color='error'
                        variant='contained'
                        size='medium'
                        disabled={isEnable(fieldData, 'btn_submit')}
                        type='button'
                        onClick={() =>
                          onClickButtonDeleteLine({
                            site_code: dataRfq.site_code,
                            rfq_line: dataRfq.rfq_line,
                            rfq_num: dataRfq.rfq_num
                          })
                        }
                        sx={{ my: 2, ml: 2 }}
                      >
                        Delete RFQ Line
                      </Button>
                    ) : (
                      <LoadingButton
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                        sx={{ my: 2, ml: 2 }}
                      >
                        Delete RFQ Line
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
    dataRfq.rfq_num_desc,
    dataRfq.rfq_line,
    dataRfq.req_num_desc,
    dataRfq.item_code,
    dataRfq.item_desc,
    dataRfq.qty,
    dataRfq.uom,
    dataRfq.site_code,
    dataRfq.rfq_num,
    register,
    fieldData,
    errors,
    optionCurrency,
    approvalStatus,
    activeTabData?.vendorCurrency,
    isFetching,
    values,
    // listVendor,
    originalPrice,
    discount,
    btnSaveAction,
    btnDeleteAction,
    setValue,
    masterData?.masterVendor,
    onClickButtonDeleteLine
  ])

  return renderMain
}

export default ModalAddUser
