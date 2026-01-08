import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetRequisitionSource } from 'src/hooks/detailApproval'
import { get } from 'lodash'
import * as utils from '@prpo/utils'

import {
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  FormHelperText,
  Grid,
  Tab,
  TextField,
  Typography
} from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'

import { isVisible, isMandatory, isEnable } from '../../../../common'
import { FormAddPrHeadLine } from 'src/types'
import { useRouter } from 'next/router'

interface MasterData {
  masterUom: any
  masterItem: any
}

interface IProps {
  masterData: MasterData
  isReset: boolean
  setFormData: (_val: FormAddPrHeadLine) => void
  searchVendor: (_val: string) => void
  searchItem: (_val: string) => void
  searchItemValue: (_val: string) => void
  searchUom: (_val: string) => void
  searchWhseCode: (_val: string) => void
  requisitionID: string
}

export function ModalAddUser(props: IProps) {
  const {
    isReset,
    setFormData,
    requisitionID,
    masterData,
    searchVendor,
    searchItem,
    searchItemValue,
    searchUom,
    searchWhseCode
  } = props

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const userWhseCodeList = userData.user_whse.whse_list
    .filter((e: any) => e.site_code === userData.user_whse.default_site_code)
    .map((e: any) => e.whse_code)

  const { data } = useGetRequisitionSource()

  const listReqSource = {
    code: data?.data?.result?.map((e: any) => e?.code + ' - ' + e?.name)
  }

  const router = useRouter()
  const listUom = masterData.masterUom.map((object: any) => (object.uom ? object.uom : object.uom_to))
  const listItem = masterData.masterItem.map((object: any) => `${object.item_code} - ${object.item_desc}`)

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    watch,
    formState: { errors }
  } = useForm<FormAddPrHeadLine>({
    defaultValues: {}
  })
  const watchAllFields = watch()

  const [defaultWhseCode, setDefaultWhseCode] = useState<string>(userData.user_whse.default_whse_code)
  const [valueVendorCode, setValueVendorCode] = useState<string>('')
  const [valueItemCode, setValueItemCode] = useState<string>('')
  const [valueUom, setValueUom] = useState<string>('')
  const [valueQty, setValueQty] = useState<string>('')

  useEffect(() => {
    // if (isReset || !isReset) {
    reset({
      status: '',
      date: '',
      line: '',
      status_detail: '',
      item: '',
      due_date: '',
      item_desc: '',
      pr_status: '',
      ordered: '',
      order_type: '',
      last_update_by: '',
      vendor_code: '',
      vendor_name: '',
      original_price_general: '',
      discount: 0,
      po_first: '',
      po_mid: '',
      po_last: '',
      quoted: '',
      original_price_costs: '',
      freight: '',
      discount_costs: '',
      brokerage: '',
      insurance: '',
      local_freight: '',
      last_price: '',
      update_job_unit_cost: ''
    })
    // }
  }, [isReset, reset, setValue])

  const onSubmit = useCallback(
    (data: FormAddPrHeadLine) => {
      data.requisition = requisitionID
      setFormData(data)
    },
    [setFormData]
  )

  const [valueTab, setValueTab] = useState<string>('general')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const getVendorPrice = useCallback(
    (e: any, type: string) => {
      if (valueItemCode !== '' && valueUom !== '' && valueQty !== '') {
        const params = {
          item_code: type === 'item' ? e : valueItemCode,
          site_code: 'KNL',
          item_qty: type === 'qty' ? e : valueQty,
          uom: type === 'uom' ? e : valueUom
        }
        console.log('params', params)

        utils.HttpClient.get(`/api/masterdata/vendors/price/${type === 'vendor' ? e : valueVendorCode}`, { params })
          .then(response => {
            console.log('response', response?.data?.result)
            setValue('original_price_general', response?.data?.result?.vendor_price)
            setValue('subtotal_price', response?.data?.result?.subtotal_price)
          })
          .catch(err => {
            console.log('error>>getPrice', err)
          })
      }
    },
    [
      setValue,
      valueVendorCode,
      valueItemCode,
      valueUom,
      valueQty,
      setValueVendorCode,
      setValueItemCode,
      setValueUom,
      setValueQty
    ]
  )

  const renderMain = useMemo(() => {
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
                        disabled
                        variant='contained'
                        size='medium'
                        type='button'
                        fullWidth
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
                        disabled
                        variant='contained'
                        size='medium'
                        type='button'
                        fullWidth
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
                          label='Req Status'
                          type='text'
                          size='small'
                          value={router?.query?.status}
                          // disabled={isEnable(fieldData, 'status')}
                          disabled
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Req Status'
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
                          disabled={isEnable(fieldData, 'line')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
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
                        <TextField
                          id='whse_code'
                          label='WHSE Code'
                          placeholder='WHSE Code'
                          type='text'
                          size='small'
                          disabled
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                        />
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
                          placeholder='Item Code'
                          type='text'
                          size='small'
                          disabled
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                        />
                        {errors.item && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.item.message}</FormHelperText>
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
                          disabled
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
                            <TextField
                              id='ordered'
                              label='QTY'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              onBlurCapture={(e: any) => {
                                if (e !== null) {
                                  setValueQty(e.target.value)
                                  getVendorPrice(e.target.value, 'qty')
                                }
                              }}
                              placeholder='QTY'
                              color='primary'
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
                          <>
                            <TextField
                              id='order_type'
                              label='UoM'
                              placeholder='UoM'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                            />
                            {errors.order_type && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.order_type.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'req_source') && (
                        <Grid item xs={4}>
                          <>
                            <TextField
                              id='req_source'
                              label='Req Source'
                              placeholder='Req Source'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                            />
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
                    sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
                  >
                    <Tab sx={{ py: 0 }} value='general' label='General' />
                    {/* <Tab sx={{ py: 0 }} value='costs' label='Costs' /> */}
                  </TabList>
                  <TabPanel value='general' sx={{ p: 0, pb: 5 }}>
                    <Grid container spacing={3} sx={{ my: 2 }}>
                      {isVisible(fieldData, 'vendor_code') && (
                        <Grid item xs={12}>
                          <>
                            <TextField
                              id='vendor_code'
                              label='Vendor'
                              placeholder='Vendor'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                            />
                            {errors.vendor_code && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_code.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'original_price_general') && (
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='original_price_general'
                              label='Original Price'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              color='primary'
                              placeholder='Orignal Price'
                              value={''}
                              // {...register('original_price_general', isMandatory(fieldData, 'original_price_general'))}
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
                            <TextField
                              id='discount'
                              label='Discount'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              placeholder='Discount'
                              color='primary'
                              // {...register('discount', isMandatory(fieldData, 'discount'))}
                              value={''}
                              error={get(errors, 'discount.message', '') === '' ? false : true}
                            />
                            {errors.discount && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.discount.message}</FormHelperText>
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
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              placeholder='After Discount'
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
                      )}
                      {isVisible(fieldData, 'subtotal_price') && (
                        <Grid item xs={3}>
                          <>
                            <TextField
                              id='subtotal_price'
                              label='Subtotal Price'
                              type='text'
                              size='small'
                              disabled
                              fullWidth
                              InputLabelProps={{ shrink: true }}
                              placeholder='Subtotal Price'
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
                              sx={{ '& .MuiFormControlLabel-label': { color: 'text.primary' } }}
                            />
                          </Grid>
                        </>
                      )}
                    </Grid>
                  </TabPanel>
                  {/* <TabPanel value='costs'>
                    <Grid container spacing={3}>
                      {isVisible(fieldData, 'original_price_costs') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='original_price_costs'
                              label='Original Price'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'original_price_costs')}
                              fullWidth
                              placeholder='Original Price'
                              color='primary'
                              {...register('original_price_costs', isMandatory(fieldData, 'original_price_costs'))}
                              error={get(errors, 'original_price_costs.message', '') === '' ? false : true}
                            />
                            {errors.original_price_costs && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.original_price_costs.message}
                              </FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'freight') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='freight'
                              label='Freight'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'freight')}
                              fullWidth
                              placeholder='Freight'
                              color='primary'
                              {...register('freight', isMandatory(fieldData, 'freight'))}
                              error={get(errors, 'freight.message', '') === '' ? false : true}
                            />
                            {errors.freight && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.freight.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'discount_costs') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='discount_costs'
                              label='Discount'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'discount_costs')}
                              fullWidth
                              placeholder='Discount'
                              color='primary'
                              {...register('discount_costs', isMandatory(fieldData, 'discount_costs'))}
                              error={get(errors, 'discount_costs.message', '') === '' ? false : true}
                            />
                            {errors.discount_costs && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.discount_costs.message}
                              </FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'brokerage') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='brokerage'
                              label='Brokerage'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'brokerage')}
                              fullWidth
                              placeholder='Brokerage'
                              color='primary'
                              {...register('brokerage', isMandatory(fieldData, 'brokerage'))}
                              error={get(errors, 'brokerage.message', '') === '' ? false : true}
                            />
                            {errors.brokerage && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.brokerage.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'insurance') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='insurance'
                              label='Insurance'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'insurance')}
                              fullWidth
                              placeholder='Insurance'
                              color='primary'
                              {...register('insurance', isMandatory(fieldData, 'insurance'))}
                              error={get(errors, 'insurance.message', '') === '' ? false : true}
                            />
                            {errors.insurance && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.insurance.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'local_freight') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='local_freight'
                              label='Local Freight'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'local_freight')}
                              fullWidth
                              placeholder='Local Freight'
                              color='primary'
                              {...register('local_freight', isMandatory(fieldData, 'local_freight'))}
                              error={get(errors, 'local_freight.message', '') === '' ? false : true}
                            />
                            {errors.local_freight && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {errors.local_freight.message}
                              </FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'last_price') && (
                        <Grid item xs={5}>
                          <>
                            <TextField
                              id='last_price'
                              label='Last Price'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'last_price')}
                              fullWidth
                              placeholder='Last Price'
                              color='primary'
                              {...register('last_price', isMandatory(fieldData, 'last_price'))}
                              error={get(errors, 'last_price.message', '') === '' ? false : true}
                            />
                            {errors.last_price && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.last_price.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      <Grid item xs={7}>
                        <FormControlLabel
                          id='update_job_unit_cost'
                          label='Update Job Material Unit Cost'
                          control={<Checkbox />}
                          sx={{ '& .MuiFormControlLabel-label': { color: 'text.primary' } }}
                        />
                      </Grid>
                    </Grid>
                  </TabPanel> */}
                  {/* <Divider sx={{ my: 3 }} /> */}
                </TabContext>

                <Grid item xs={12} sx={{ marginTop: 0 }}>
                  {isVisible(fieldData, 'btn_save') && (
                    <Button
                      color='primary'
                      disabled={isEnable(fieldData, 'btn_save')}
                      variant='contained'
                      size='medium'
                      type='submit'
                    >
                      Save
                    </Button>
                  )}
                </Grid>
              </Grid>
              {/* <Grid item xs={3} sx={{ pl: 5 }}>
                <Grid container spacing={3} sx={{ mt: 2 }}>
                  <Grid item xs={12}>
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
                          window.open(`/${router.locale}/rfq`, '_blank')
                        }}
                      >
                        Rfq Generate
                      </Button>
                    )}
                  </Grid>
                  <Grid item xs={12}>
                    {isVisible(fieldData, 'convert') && (
                      <Button
                        id='convert'
                        color='primary'
                        disabled={isEnable(fieldData, 'convert')}
                        variant='contained'
                        size='medium'
                        type='button'
                        fullWidth
                        onClick={() => {
                          window.open(`/${router.locale}/purchase-requisition/convert`, '_blank')
                        }}
                      >
                        Convert PO
                      </Button>
                    )}
                  </Grid>
                </Grid>
              </Grid> */}
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    isReset,
    setFormData,
    handleTabsChange,
    setValue,
    getVendorPrice,
    watchAllFields,
    searchVendor,
    searchItem,
    masterData,
    listItem,
    setValueVendorCode,
    searchItemValue,
    setValueItemCode,
    setValueUom,
    setValueQty,
    valueVendorCode,
    valueItemCode,
    valueUom,
    valueQty,
    searchUom,
    defaultWhseCode,
    setDefaultWhseCode,
    searchWhseCode
  ])

  return renderMain
}

export default ModalAddUser
