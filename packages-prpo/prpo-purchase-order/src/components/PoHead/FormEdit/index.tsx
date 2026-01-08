import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { Autocomplete, Box, Button, Divider, FormHelperText, Grid, Tab, TextField, Typography } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddPrHead } from 'src/types'
import moment from 'moment'
import { isVisible, isMandatory, isEnable } from '../../../../common'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { useRouter } from 'next/router'
import { CoreUtilsNumbro } from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

interface IProps {
  data: any
  setFormData: (_val: FormAddPrHead) => void
  masterData: any
  actionBack: (_val: boolean) => void
  dataParams: any
  setForm: any
  btnSaveAction: boolean
}

export function ModalAddUser(props: IProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { setFormData, data, actionBack, masterData, dataParams, setForm, btnSaveAction } = props

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 1)?.auth_object_detail
  )
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PO Head')?.payload

  const [valueTab, setValueTab] = useState<string>('general')
  const [valueTerms, setValueTerms] = useState<string>('')
  const [valueTax, setValueTax] = useState<string>('')
  const [valueStatus, setValueStatus] = useState<string>('')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const {
    // control,
    register,
    handleSubmit,
    setValue,
    // getValues,
    // reset,
    watch,
    formState: { errors }
  } = useForm<FormAddPrHead>({
    defaultValues: {}
  })

  // const statusPO = ['Planned', 'Ordered']
  const statusPO = ['Planned', 'Ordered']
  const statusPOordered = ['Ordered', 'Completed']
  const watchAllFields = watch()

  useEffect(() => {
    if (data) {
      const descTerm = masterData?.msTerm?.find((o: any) => o.term_code === data?.vendor_terms_code)?.term_desc
      const descTax = masterData?.msTaxes?.find((o: any) => o.tax_code === data?.tax_code)?.tax_desc
      const rateTax = masterData?.msTaxes?.find((o: any) => o.tax_code === data?.tax_code)?.tax_rate

      setValue('po_num_desc', data?.po_num_desc)
      setValue(
        'str_po_status',
        activeTabData?.formEditState?.str_po_status
          ? activeTabData?.formEditState?.str_po_status === data?.str_po_status
            ? activeTabData?.formEditState?.str_po_status
            : data?.po_status_name
          : data?.po_status_name
      )
      setValueStatus(
        activeTabData?.formEditState?.str_po_status
          ? activeTabData?.formEditState?.str_po_status === data?.str_po_status
            ? activeTabData?.formEditState?.str_po_status
            : data?.po_status_name
          : data?.po_status_name
      )
      setValue('po_date', moment(data?.po_date).format('YYYY-MM-DD'))
      setValue('vendor_code', data?.vendor_code)
      setValue('vendor_name', data?.vendor_name)
      setValue('remarks', activeTabData?.formEditState?.remarks ? activeTabData?.formEditState?.remarks : data?.remarks)
      setValue(
        'terms',
        activeTabData?.formEditState?.terms
          ? activeTabData?.formEditState?.terms
          : data.vendor_terms_code
          ? `${data?.vendor_terms_code} - ${descTerm}`
          : ''
      )
      setValue(
        'tax_code',
        activeTabData?.formEditState?.tax_code
          ? activeTabData?.formEditState?.tax_code
          : data.tax_code
          ? `${data?.tax_code} - ${descTax}`
          : ''
      )
      setValueTerms(
        activeTabData?.formEditState?.terms
          ? activeTabData?.formEditState?.terms
          : data.vendor_terms_code
          ? `${data?.vendor_terms_code} - ${descTerm}`
          : ''
      )
      setValueTax(
        activeTabData?.formEditState?.tax_code
          ? activeTabData?.formEditState?.tax_code
          : data.tax_code
          ? `${data?.tax_code} - ${descTax}`
          : ''
      )
      setValue('prepaid_amount', CoreUtilsNumbro.default.formatCurrency(data?.po_price?.toFixed(2)))
      setValue(
        'tax_amount',
        activeTabData?.formEditState?.tax_amount
          ? activeTabData?.formEditState?.tax_amount
          : data.tax_code
          ? CoreUtilsNumbro.default.formatCurrency(`${(data?.po_price * rateTax) / 100}`)
          : '0'
      )
      setValue(
        'po_price',
        activeTabData?.formEditState?.po_price
          ? activeTabData?.formEditState?.po_price
          : data.tax_code
          ? CoreUtilsNumbro.default.formatCurrency(
              Number(`${(data?.po_price * rateTax) / 100 + data?.po_price}`)?.toFixed(2)
            )
          : CoreUtilsNumbro.default.formatCurrency(data?.po_price?.toFixed(2))
      )
      setValue('whse_code', data?.whse_code)
      setValue('site_code', data?.site_code)
      setValue('po_type', data?.po_type)
      setValue('category', data?.vendor_category)
      setValue('category_desc', '-')

      setValue('contact', data?.vendor_contact)
      setValue('phone', data?.vendor_phone)
      setValue('fax', data?.vendor_fax)
      setValue('other', '-')
      setValue('address', data?.vendor_address)
      setValue('email', data?.vendor_email)
    }
  }, [data, setValue, setValueTerms, setValueTax, setValueStatus])

  const onSubmit = useCallback(
    (val: FormAddPrHead) => {
      val.tax_amount = val.tax_amount?.toString().replace(/,/g, '')
      val.terms = val?.terms?.split(' - ')[0]
      val.tax_code = val?.tax_code?.split(' - ')[0]
      val.po_num = data?.po_num
      setFormData(val)
    },
    [setFormData, data]
  )

  const listTerms = masterData?.msTerm?.map((object: any) => `${object.term_code} - ${object.term_desc}`)
  const listTaxes = masterData?.msTaxes?.map(
    (object: any) => `${object.tax_code} - ${object.tax_desc} - ${object.tax_rate}%`
  )

  useEffect(() => {
    const data = {
      str_po_status: valueStatus,
      terms: valueTerms,
      remarks: watchAllFields?.remarks,
      tax_code: valueTax,
      tax_amount: watchAllFields?.tax_amount,
      po_price: watchAllFields?.po_price
    }
    setForm(data)
  }, [valueStatus, valueTerms, valueTax, watchAllFields?.remarks, watchAllFields?.tax_amount, watchAllFields?.po_price])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom>
              Form PO Head
            </Typography>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={4}>
                {isVisible(fieldData, 'po_num_desc') && (
                  <>
                    <TextField
                      id='po_num_desc'
                      label='PO Num'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='PO Num'
                      disabled
                      color='primary'
                      {...register('po_num_desc', isMandatory(fieldData, 'po_num_desc'))}
                      error={get(errors, 'po_num_desc.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {isVisible(fieldData, 'str_po_status') && (
                  <>
                    <Autocomplete
                      disableClearable
                      id='str_po_status'
                      // options={statusPO || []}
                      options={
                        data?.po_status_name === 'Ordered' || data?.po_status_name === 'Completed'
                          ? statusPOordered
                          : statusPO || []
                      }
                      value={valueStatus}
                      onChange={(e: any) => {
                        setValueStatus(e.target.textContent)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('str_po_status', isMandatory(fieldData, 'str_po_status'))}
                          className='form-control'
                          placeholder='Status'
                          size='small'
                          color='primary'
                          label='Status'
                          InputLabelProps={{ shrink: true }}
                          error={get(errors, 'str_po_status.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.str_po_status && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.str_po_status.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {isVisible(fieldData, 'po_date') && (
                  <>
                    <TextField
                      id='po_date'
                      label='Date'
                      type='date'
                      size='small'
                      fullWidth
                      disabled
                      InputLabelProps={{ shrink: true }}
                      placeholder='Date'
                      color='primary'
                      {...register('po_date', isMandatory(fieldData, 'po_date'))}
                      error={get(errors, 'po_date.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {isVisible(fieldData, 'vendor_code') && (
                  <>
                    <TextField
                      id='vendor_code'
                      label='Vendor Code'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Vendor Code'
                      InputLabelProps={{ shrink: true }}
                      disabled
                      color='primary'
                      {...register('vendor_code', isMandatory(fieldData, 'vendor_code'))}
                      error={get(errors, 'vendor_code.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={8}>
                {isVisible(fieldData, 'vendor_name') && (
                  <>
                    <TextField
                      id='vendor_name'
                      label='Vendor Name'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Vendor Name'
                      disabled
                      color='primary'
                      {...register('vendor_name', isMandatory(fieldData, 'vendor_name'))}
                      error={get(errors, 'vendor_name.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  className='form-control'
                  label='Notes'
                  placeholder='Write the notes'
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  multiline
                  rows={2}
                  {...register('remarks', isMandatory(fieldData, 'remarks'))}
                  error={get(errors, 'remarks.message', '') === '' ? false : true}
                />
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ mb: 0 }} />
              </Grid>
              <TabContext value={valueTab}>
                <TabList
                  variant='scrollable'
                  scrollButtons={false}
                  onChange={handleTabsChange}
                  sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}`, ml: 3, width: '100%' }}
                >
                  <Tab sx={{ py: 0 }} value='general' label='General' />
                  <Tab sx={{ py: 0 }} value='contact' label='Contact' />
                </TabList>
                <TabPanel value='general' sx={{ p: 0, ml: 3 }}>
                  <Grid container spacing={3} sx={{ my: 2 }}>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'po_type') && (
                        <>
                          <TextField
                            id='po_type'
                            label='PO Type'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='PO Type'
                            InputLabelProps={{ shrink: true }}
                            disabled
                            color='primary'
                            {...register('po_type', isMandatory(fieldData, 'po_type'))}
                            error={get(errors, 'po_type.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={8}>
                      {isVisible(fieldData, 'terms') && (
                        <>
                          <Autocomplete
                            disablePortal
                            id='terms'
                            options={listTerms || []}
                            value={valueTerms}
                            onChange={(e: any) => {
                              setValueTerms(e.target.textContent)
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                {...register('terms', { required: 'Please enter Terms' })}
                                className='form-control'
                                placeholder='Terms'
                                size='small'
                                color='primary'
                                label='Terms'
                                InputLabelProps={{ shrink: true }}
                                error={get(errors, 'terms.message', '') === '' ? false : true}
                              />
                            )}
                          />
                          {errors.terms && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.terms.message}</FormHelperText>
                          )}
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'whse_code') && (
                        <>
                          <TextField
                            id='whse_code'
                            label='WHSE Code'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='WHSE Code'
                            InputLabelProps={{ shrink: true }}
                            disabled
                            color='primary'
                            {...register('whse_code', isMandatory(fieldData, 'whse_code'))}
                            error={get(errors, 'whse_code.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={8}>
                      {isVisible(fieldData, 'tax_code') && (
                        <>
                          <Autocomplete
                            disablePortal
                            id='tax'
                            options={listTaxes || []}
                            value={valueTax}
                            onChange={(e: any) => {
                              const value = e.target.textContent
                                ?.split(' - ')
                                [e.target.textContent?.split(' - ').length - 1].replace('%', '')
                              const taxAmount = (data?.po_price * value) / 100
                              const price = taxAmount + data?.po_price
                              setValue('tax_amount', CoreUtilsNumbro.default.formatCurrency(taxAmount.toString()))
                              setValue('po_price', CoreUtilsNumbro.default.formatCurrency(price.toString()))
                              setValueTax(e.target.textContent)
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                {...register('tax_code', { required: 'Please enter Tax' })}
                                className='form-control'
                                placeholder='Tax'
                                size='small'
                                color='primary'
                                label='Tax'
                                InputLabelProps={{ shrink: true }}
                                error={get(errors, 'tax_code.message', '') === '' ? false : true}
                              />
                            )}
                          />
                          {errors.tax_code && (
                            <FormHelperText sx={{ color: 'error.main' }}>{errors.tax_code.message}</FormHelperText>
                          )}
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'prepaid_amount') && (
                        <>
                          <TextField
                            id='prepaid_amount'
                            label='Prepaid Amount'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Prepaid Amount'
                            disabled
                            color='primary'
                            {...register('prepaid_amount', isMandatory(fieldData, 'prepaid_amount'))}
                            error={get(errors, 'prepaid_amount.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'tax_amount') && (
                        <>
                          <TextField
                            id='tax_amount'
                            label='Tax Amount'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Tax Amount'
                            disabled
                            color='primary'
                            {...register('tax_amount', isMandatory(fieldData, 'tax_amount'))}
                            error={get(errors, 'tax_amount.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'po_price') && (
                        <>
                          <TextField
                            id='po_price'
                            label='Price'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Price'
                            disabled
                            color='primary'
                            {...register('po_price', isMandatory(fieldData, 'po_price'))}
                            error={get(errors, 'po_price.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'category') && (
                        <>
                          <TextField
                            id='category'
                            label='Category'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Category'
                            InputLabelProps={{ shrink: true }}
                            disabled
                            color='primary'
                            {...register('category', isMandatory(fieldData, 'category'))}
                            error={get(errors, 'category.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={8}>
                      {isVisible(fieldData, 'category') && (
                        <>
                          <TextField
                            id='category_desc'
                            label='Category Desc'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Category Desc'
                            InputLabelProps={{ shrink: true }}
                            disabled
                            color='primary'
                            {...register('category_desc', isMandatory(fieldData, 'category_desc'))}
                            error={get(errors, 'category_desc.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                  </Grid>
                </TabPanel>
                <TabPanel value='contact' sx={{ p: 0, ml: 3 }}>
                  <Grid container spacing={3} sx={{ my: 2 }}>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'contact') && (
                        <>
                          <TextField
                            id='contact'
                            label='Contact'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Contact'
                            disabled
                            color='primary'
                            {...register('contact', isMandatory(fieldData, 'contact'))}
                            error={get(errors, 'contact.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'phone') && (
                        <>
                          <TextField
                            id='phone'
                            label='Phone'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Phone'
                            disabled
                            color='primary'
                            {...register('phone', isMandatory(fieldData, 'phone'))}
                            error={get(errors, 'phone.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'fax') && (
                        <>
                          <TextField
                            id='fax'
                            label='Fax'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Fax'
                            disabled
                            color='primary'
                            {...register('fax', isMandatory(fieldData, 'fax'))}
                            error={get(errors, 'fax.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'other') && (
                        <>
                          <TextField
                            id='other'
                            label='Other'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Other'
                            disabled
                            color='primary'
                            {...register('other', isMandatory(fieldData, 'other'))}
                            error={get(errors, 'other.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={8}>
                      {isVisible(fieldData, 'email') && (
                        <>
                          <TextField
                            id='email'
                            label='Email'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Email'
                            disabled
                            color='primary'
                            {...register('email', isMandatory(fieldData, 'email'))}
                            error={get(errors, 'email.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      {isVisible(fieldData, 'address') && (
                        <>
                          <TextField
                            id='address'
                            label='Address'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Address'
                            disabled
                            color='primary'
                            {...register('address', isMandatory(fieldData, 'address'))}
                            error={get(errors, 'address.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                  </Grid>
                </TabPanel>
              </TabContext>
            </Grid>
            <Grid item xs={12}>
              <Divider />
            </Grid>

            <Grid item xs={12} sx={{ marginTop: 3 }}>
              <Grid container direction='row' justifyContent='space-between' alignItems='center'>
                {!btnSaveAction ? (
                  <Button
                    id='btn_update'
                    color='primary'
                    disabled={isEnable(fieldData, 'btn_update')}
                    variant='contained'
                    size='medium'
                    type='submit'
                  >
                    Update
                  </Button>
                ) : (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                )}
                <Button
                  id='btn_lines'
                  color='primary'
                  disabled={isEnable(fieldData, 'btn_lines')}
                  variant='outlined'
                  size='medium'
                  type='button'
                  onClick={() => {
                    const url = `/purchase-order/${data?.po_num}`
                    let tempTab: any = []
                    let obj = dataMultiTab?.find((o: any) => o?.title === 'PO Head')
                    let objExist = dataMultiTab?.find((o: any) => o?.title === `PO Line ${data.po_num_desc}`)

                    let maxId = Math.max.apply(
                      Math,
                      dataMultiTab.map((o: any) => o.id)
                    )

                    dataMultiTab.map((val: any) =>
                      tempTab.push({
                        id: val.id,
                        title: val.title,
                        active: val.title !== `PO Line ${data?.po_num_desc}` ? false : true,
                        link: val.link,
                        payload: obj.title == val.title ? dataParams : val.payload
                      })
                    )

                    const payloadMultitab = [
                      ...tempTab,
                      {
                        id: maxId + 1,
                        title: `PO Line ${data?.po_num_desc}`,
                        link: url,
                        active: true,
                        payload: {}
                      }
                    ]

                    if (objExist === undefined) {
                      dispatch(CoreAuthActions.authSetMultiTab(payloadMultitab))
                      router.push(url)
                    } else {
                      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                      router.push(url)
                    }
                  }}
                >
                  Lines
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    masterData,
    setFormData,
    actionBack,
    data,
    handleTabsChange,
    valueTerms,
    valueTax,
    setValueTerms,
    setValueTax,
    setValueStatus,
    valueStatus,
    dataParams,
    setForm
  ])

  return renderMain
}

export default ModalAddUser
