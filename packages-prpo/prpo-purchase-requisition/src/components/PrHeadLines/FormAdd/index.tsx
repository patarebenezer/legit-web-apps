import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as utils from '@prpo/utils'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetRequisitionSource } from 'src/hooks/prHead'
import { get } from 'lodash'

import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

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
  Tab,
  TextField,
  Typography
} from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'

import { isVisible, isMandatory, isEnable } from '../../../../common'
import { FormAddPrHeadLine } from 'src/types'
import { useRouter } from 'next/router'
import moment from 'moment'

import { NumericFormat } from 'react-number-format'

interface MasterData {
  masterUom: any
  masterItem: any
}

interface IProps {
  masterData: MasterData
  isReset: boolean
  btnSaveAction: boolean
  setFormData: (_val: FormAddPrHeadLine) => void
  searchVendor: (_val: string) => void
  searchItem: (_val: string) => void
  searchUom: (_val: string) => void
  searchWhseCode: (_val: string) => void
  requisitionID: string
  uomIsFetching: any
  setForm: (_val: any) => any
  nextLineRefetch: boolean
}

export function ModalAddUser(props: IProps) {
  const {
    isReset,
    setFormData,
    requisitionID,
    masterData,
    searchVendor,
    searchItem,
    searchUom,
    searchWhseCode,
    btnSaveAction,
    uomIsFetching,
    setForm,
    nextLineRefetch
  } = props

  const router = useRouter()
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `PR Line ${router.query.req}`)?.payload

  const userWhseCodeList = userData.user_whse.whse_list
    .filter((e: any) => e.site_code === userData.user_whse.default_site_code)
    .map((e: any) => e)
  const listWhseDefault = userData.user_whse.whse_list
    .filter((e: any) => e.whse_code === userData.user_whse.default_whse_code)
    .map((e: any) => e)
  const listItem = masterData.masterItem.map((object: any) => `${object.item_code} - ${object.item_desc}`)

  const tabGeneral =
    isVisible(fieldData, 'vendor_code') &&
    isVisible(fieldData, 'vendor_name') &&
    isVisible(fieldData, 'original_price_general') &&
    isVisible(fieldData, 'discount')
  const tabCost =
    isVisible(fieldData, 'original_price_costs') &&
    isVisible(fieldData, 'freight') &&
    isVisible(fieldData, 'discount_costs') &&
    isVisible(fieldData, 'brokerage') &&
    isVisible(fieldData, 'insurance') &&
    isVisible(fieldData, 'last_price') &&
    isVisible(fieldData, 'update_job_unit_cost')

  const tabButton =
    isVisible(fieldData, 'btn_po_req') &&
    isVisible(fieldData, 'btn_po_req_report') &&
    isVisible(fieldData, 'btn_convert_po_req') &&
    isVisible(fieldData, 'btn_recalculate_cost') &&
    isVisible(fieldData, 'btn_submit_pr')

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

  const { data } = useGetRequisitionSource()

  const [defaultUom, setDefaultUom] = useState<string>('')
  const [listUom, setListUom] = useState<[string]>([''])
  const [reqSourceDefault, setReqSourceDefault] = useState<any>('')
  const [itemDefault, setItemDefault] = useState<string>('')
  const [itemDesc, setItemDesc] = useState<string>('')
  const [valueQty, setValueQty] = useState<string>('')
  const [valueKeyDown, setValueKeyDown] = useState<string>('')
  const [defaultWhseCode, setDefaultWhseCode] = useState<any>(listWhseDefault[0])
  const [isFetching, setIsFetching] = useState<boolean>(true)

  useEffect(() => {
    if (nextLineRefetch || !nextLineRefetch) {
      setIsFetching(true)
    }
    setTimeout(() => {
      setIsFetching(false)
    }, 50)

    utils.HttpClient.get(`/api/requisitions/details/nextline/${requisitionID}`)
      .then(response => {
        setValue('line', response?.data?.result?.next_line)
      })
      .catch(err => {
        console.log('error>>getLine', err)
      })
  }, [nextLineRefetch, requisitionID, setValue])

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValueQty(activeTabData?.formAddState?.valueQty)
      searchUom(activeTabData?.formAddState?.itemDefault?.split(' - ')[0])
      setDefaultWhseCode(activeTabData?.formAddState?.defaultWhseCode)
      setItemDefault(activeTabData?.formAddState?.itemDefault)
      setValue('item', activeTabData?.formAddState?.itemDefault?.split(' - ')[0])
      setValue('item_desc', activeTabData?.formAddState?.itemDesc)
      setItemDesc(activeTabData?.formAddState?.itemDesc)
      setDefaultUom(activeTabData?.formAddState?.defaultUom)
      setReqSourceDefault(activeTabData?.formAddState?.reqSourceDefault)
      setValue('due_date', activeTabData?.formAddState?.dueDate)
      setValue('order_type', activeTabData?.formAddState?.defaultUom)
      setValue('remarks', activeTabData?.formAddState?.remarks)
      setListUom(activeTabData?.formAddState?.listUom)
    } else {
      setReqSourceDefault(router?.query?.req_source?.toString())
      setDefaultWhseCode(listWhseDefault[0])
      setItemDefault('')
      setDefaultUom('')
      setValue('order_type', '')
      setValueQty('')
      reset({
        status: '',
        date: '',
        line: '',
        status_detail: '',
        remarks: '',
        req_source: '',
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
        discount: '',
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
    }
  }, [
    activeTabData,
    router,
    isReset,
    reset,
    setValue,
    setValueQty,
    setDefaultUom,
    setReqSourceDefault,
    setItemDefault,
    setDefaultWhseCode,
    setListUom
  ])

  const onSubmit = useCallback(
    (data: FormAddPrHeadLine) => {
      data.requisition = requisitionID
      data.order_type = defaultUom
      data.ordered = valueQty
      data.item = itemDefault
      data.req_source = reqSourceDefault
      data.item_desc = itemDesc

      if (valueKeyDown !== 'Enter') {
        setFormData(data)
        if (defaultUom === '') {
          setValue('ordered', '')
        }
      }
    },
    [
      setFormData,
      setValue,
      setValueQty,
      reqSourceDefault,
      defaultUom,
      valueKeyDown,
      itemDefault,
      setDefaultUom,
      itemDesc
    ]
  )

  const [valueTab, setValueTab] = useState<string>(tabGeneral ? 'general' : 'costs')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const getVendorPrice = useCallback(
    (e: any, type: string) => {
      if (watchAllFields.item && watchAllFields.vendor_code && watchAllFields.ordered && watchAllFields.order_type) {
        const params = {
          site_code: userData.user_whse.default_site_code,
          item_code: type === 'item' ? e.target.textContent : watchAllFields.item,
          item_qty: type === 'qty' ? e.target.value : watchAllFields.ordered,
          uom: type === 'uom' ? e.target.textContent : watchAllFields.order_type
        }
        utils.HttpClient.get(
          `/api/masterdata/vendors/price/${type === 'vendor' ? e.target.textContent : watchAllFields.vendor_code}`,
          { params }
        )
          .then(response => {
            setValue('original_price_general', response?.data?.result?.vendor_price)
          })
          .catch(err => {
            console.log('error>>getPrice', err)
          })
      }
    },
    [setValue, watchAllFields]
  )

  const renderOptionsOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.whse_code + ' - ' + option.whse_name}
      </li>
    )
  }

  useEffect(() => {
    const data = {
      defaultWhseCode,
      itemDefault,
      defaultUom,
      reqSourceDefault,
      valueQty,
      itemDesc,
      dueDate: watchAllFields.due_date,
      remarks: watchAllFields.remarks,
      listUom: listUom
    }
    setForm(data)
  }, [
    itemDesc,
    valueQty,
    defaultWhseCode,
    itemDefault,
    defaultUom,
    reqSourceDefault,
    watchAllFields.ordered,
    watchAllFields.due_date,
    watchAllFields.remarks,
    listUom
  ])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom sx={{ mb: 0 }}>
              Form Add PR Lines
            </Typography>
            <Grid container>
              <Grid item xs={tabButton ? 9 : 12}>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  {isVisible(fieldData, 'pr_line_add_req_num') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_add_req_num'
                          label='Req Num'
                          type='text'
                          size='small'
                          value={router?.query?.req}
                          disabled={isEnable(fieldData, 'pr_line_add_req_num')}
                          fullWidth
                          placeholder='Req Num'
                          color='primary'
                          {...register('requisition', isMandatory(fieldData, 'pr_line_add_req_num'))}
                          error={get(errors, 'requisition.message', '') === '' ? false : true}
                        />
                        {errors.requisition && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.requisition.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_req_status') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_add_req_status'
                          label='Req Status'
                          type='text'
                          size='small'
                          disabled
                          fullWidth
                          value={router?.query?.status}
                          placeholder='Req Status'
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('status', isMandatory(fieldData, 'pr_line_add_req_status'))}
                          error={get(errors, 'status.message', '') === '' ? false : true}
                        />
                        {errors.status && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_doc_date') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_add_doc_date'
                          label='Document Date'
                          type='date'
                          size='small'
                          value={router?.query?.date}
                          disabled={isEnable(fieldData, 'pr_line_add_doc_date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Document Date'
                          color='primary'
                          {...register('date', isMandatory(fieldData, 'pr_line_add_doc_date'))}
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
                  {isVisible(fieldData, 'pr_line_add_line') && (
                    <Grid item xs={12} sm={2}>
                      <>
                        <TextField
                          id='pr_line_add_line'
                          label='Req Line'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_line_add_line')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Req Line'
                          color='primary'
                          {...register('line', isMandatory(fieldData, 'pr_line_add_line'))}
                          error={get(errors, 'line.message', '') === '' ? false : true}
                        />
                        {errors.line && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.line.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_whse_code') && (
                    <Grid item xs={12} sm={2}>
                      <>
                        <Autocomplete
                          disableClearable
                          id='pr_line_add_whse_code'
                          options={userWhseCodeList || []}
                          renderOption={renderOptionsOutlet}
                          getOptionLabel={(options: any) => options.whse_code}
                          value={defaultWhseCode}
                          onChange={(e: any, values: any) => {
                            searchWhseCode(values.whse_code)
                            setDefaultWhseCode(values)
                            setValueKeyDown('')
                          }}
                          onBlur={(val: any) => setValueKeyDown('')}
                          onKeyDown={(e: any) => setValueKeyDown(e.key)}
                          // onBlur={(e: any) => {
                          //   if (e !== null) {
                          //     searchWhseCode(e.target.value)
                          //   }
                          // }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              // {...register('whse_code', isMandatory(fieldData, 'whse_code'))}
                              className='form-control'
                              placeholder='WHSE Code'
                              size='small'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              label='WHSE Code'
                              error={get(errors, 'whse_code.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.whse_code && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.whse_code.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_status') && (
                    <Grid item xs={12} sm={5}>
                      <>
                        <TextField
                          id='pr_status'
                          label='Status Purchase'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_status')}
                          fullWidth
                          placeholder='Status Purchase'
                          color='primary'
                          {...register('status_detail', isMandatory(fieldData, 'pr_status'))}
                          error={get(errors, 'status_detail.message', '') === '' ? false : true}
                        />
                        {errors.status_detail && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.status_detail.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_item_code') && (
                    <Grid item xs={12} sm={8}>
                      <>
                        <Autocomplete
                          disablePortal
                          id='pr_line_add_item_code'
                          options={listItem}
                          value={itemDefault}
                          onChange={(e: any, values: any) => {
                            // const value = e.target.textContent?.split(' - ')[0]
                            // const obj = masterData.masterItem.find((o: any) => o.item_code === value)
                            const newValue = values?.split(' - ')[0]
                            const newObj = masterData.masterItem.find((o: any) => o.item_code === newValue)
                            setValue('item', newValue)
                            setValue('item_desc', newObj ? newObj?.item_desc : '')
                            setValue('order_type', newObj ? newObj?.base_uom : '')
                            setDefaultUom(newObj ? newObj.base_uom : '')
                            setListUom(newObj ? newObj.uoms : [])
                            // searchUom(newValue)
                            getVendorPrice(e, 'item')
                            setItemDefault(values)
                            setItemDesc(newObj?.item_desc)
                            setValueKeyDown('')
                          }}
                          onInputChange={(e: any) => {
                            searchItem(e?.target?.value)
                          }}
                          onBlur={(val: any) => setValueKeyDown('')}
                          onKeyDown={(e: any) => setValueKeyDown(e.key)}
                          renderInput={params => (
                            <TextField
                              {...params}
                              // {...register('item', isMandatory(fieldData, 'pr_line_add_item_code'))}
                              className='form-control'
                              placeholder='Item Code'
                              size='small'
                              color='primary'
                              InputLabelProps={{ shrink: true }}
                              label='Item Code'
                              error={get(errors, 'item.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.item && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.item.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_due_date') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_add_due_date'
                          label='Due Date'
                          type='date'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_line_add_due_date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          InputProps={{
                            inputProps: {
                              min: moment(router.query.date).format('YYYY-MM-DD')
                            }
                          }}
                          placeholder='Due Date'
                          color='primary'
                          onKeyDown={(e: any) => setValueKeyDown(e.key)}
                          {...register('due_date')}
                          onBlur={(val: any) => setValueKeyDown('')}
                          error={get(errors, 'due_date.message', '') === '' ? false : true}
                        />
                        {errors.due_date && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.due_date.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_add_item_desc') && (
                    <Grid item xs={12} sm={8}>
                      <>
                        <TextField
                          id='pr_line_add_item_desc'
                          label='Item Desc'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_line_add_item_desc')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('item_desc')}
                          error={get(errors, 'item_desc.message', '') === '' ? false : true}
                        />
                        {errors.item_desc && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.item_desc.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_status') && (
                    <Grid item xs={12} sm={5}>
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
                  <Grid item xs={12} sm={8}>
                    <Grid container spacing={3}>
                      {isVisible(fieldData, 'pr_line_add_qty') && (
                        <Grid item xs={12} sm={3}>
                          <>
                            <NumericFormat
                              id='pr_line_add_qty'
                              size='small'
                              className='form-control'
                              fullWidth
                              customInput={TextField}
                              label='QTY'
                              placeholder='QTY'
                              value={valueQty}
                              onValueChange={(val: any) => {
                                setValue('ordered', val.floatValue), setValueQty(val.floatValue), setValueKeyDown('')
                              }}
                              onKeyDown={(e: any) => setValueKeyDown(e.key)}
                              {...register('ordered', isMandatory(fieldData, valueQty))}
                              onBlur={(val: any) => setValueKeyDown('')}
                              error={get(errors, 'ordered.message', '') === '' ? false : true}
                            />
                            {errors.ordered && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.ordered.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'pr_line_add_uom') && (
                        <Grid item xs={12} sm={3}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              {uomIsFetching?.isFetching ? (
                                <Select value={' '} size='small' label='UoM' disabled>
                                  <MenuItem value=' '></MenuItem>
                                </Select>
                              ) : (
                                <Select
                                  id='pr_line_add_uom'
                                  value={defaultUom ? defaultUom : ' '}
                                  size='small'
                                  label='UoM'
                                  disabled={uomIsFetching?.data === undefined}
                                  // disabled
                                  {...register('order_type')}
                                  onChange={e => {
                                    setDefaultUom(e.target.value)
                                  }}
                                >
                                  {listUom.map((item: any, idx: any) => (
                                    <MenuItem key={idx} value={item}>
                                      {item}
                                    </MenuItem>
                                  ))}
                                </Select>
                              )}
                            </FormControl>
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'pr_line_add_req_source') && (
                        <Grid item xs={12} sm={6}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>Req Source</InputLabel>
                              <Select
                                id='pr_line_add_req_source'
                                value={reqSourceDefault ? reqSourceDefault : router.query.req_source?.toString()}
                                size='small'
                                label='Req Source'
                                {...register('req_source')}
                                onChange={e => {
                                  setReqSourceDefault(e.target.value)
                                }}
                              >
                                {data?.data?.result?.map((item: any, idx: any) => (
                                  <MenuItem key={idx} value={item?.code}>{`${item?.code} - ${item?.name}`}</MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>
                  {isVisible(fieldData, 'last_update_by') && (
                    <Grid item xs={12} sm={5}>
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
                  {isVisible(fieldData, 'pr_line_add_remarks') && (
                    <Grid item xs={12}>
                      <TextField
                        id='pr_line_add_remarks'
                        className='form-control'
                        label='Notes'
                        placeholder='Write the notes'
                        color='primary'
                        fullWidth
                        multiline
                        disabled={isEnable(fieldData, 'pr_line_add_remarks')}
                        rows={2}
                        {...register('remarks', isMandatory(fieldData, 'pr_line_add_remarks'))}
                        error={get(errors, 'remarks.message', '') === '' ? false : true}
                      />
                      {errors.remarks && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.remarks.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                </Grid>

                <TabContext value={valueTab}>
                  {tabGeneral && tabCost && (
                    <TabList
                      variant='scrollable'
                      scrollButtons={false}
                      onChange={handleTabsChange}
                      sx={{ borderBottom: theme => `1px solid ${theme.palette.divider}` }}
                    >
                      {tabGeneral && <Tab sx={{ py: 0 }} value='general' label='General' />}
                      {tabCost && <Tab sx={{ py: 0 }} value='costs' label='Costs' />}
                    </TabList>
                  )}
                  <TabPanel value='general' sx={{ p: 0 }}>
                    <Grid container spacing={3} sx={{ my: 2 }}>
                      {isVisible(fieldData, 'vendor_name') && (
                        <Grid item xs={12} sm={8}>
                          <>
                            <TextField
                              id='vendor_name'
                              label='Vendor Name'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'vendor_name')}
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              color='primary'
                              {...register('vendor_name', isMandatory(fieldData, 'vendor_name'))}
                              error={get(errors, 'vendor_name.message', '') === '' ? false : true}
                            />
                            {errors.vendor_name && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.vendor_name.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'original_price_general') && (
                        <Grid item xs={12} sm={4}>
                          <>
                            <TextField
                              id='original_price_general'
                              label='Original Price'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'original_price_general')}
                              fullWidth
                              InputLabelProps={{
                                shrink: true
                              }}
                              color='primary'
                              {...register('original_price_general', isMandatory(fieldData, 'original_price_general'))}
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
                        <Grid item xs={12} sm={5}>
                          <>
                            <TextField
                              id='discount'
                              label='Discount'
                              type='text'
                              size='small'
                              disabled={isEnable(fieldData, 'discount')}
                              fullWidth
                              placeholder='Discount'
                              color='primary'
                              {...register('discount', isMandatory(fieldData, 'discount'))}
                              error={get(errors, 'discount.message', '') === '' ? false : true}
                            />
                            {errors.discount && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.discount.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                    </Grid>
                    {/* <Divider sx={{ my: 5 }} /> */}
                    <Grid container spacing={3}>
                      {isVisible(fieldData, 'po_first') && (
                        <Grid item xs={12} sm={4}>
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
                        <Grid item xs={12} sm={3}>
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
                        <Grid item xs={12} sm={3}>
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
                  <TabPanel value='costs'>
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
                    </Grid>
                  </TabPanel>
                  <Divider sx={{ mt: tabGeneral && tabCost ? 5 : 0 }} />
                </TabContext>

                <Grid item xs={12} sx={{ marginTop: 0 }}>
                  {uomIsFetching?.isFetching ? (
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Save
                    </LoadingButton>
                  ) : (
                    <>
                      {isVisible(fieldData, 'btn_save') && (
                        <>
                          {!btnSaveAction ? (
                            <>
                              {uomIsFetching?.data === undefined ? (
                                <Button color='primary' disabled variant='contained' size='medium' type='submit'>
                                  Save
                                </Button>
                              ) : (
                                <Button
                                  color='primary'
                                  disabled={router.query.status === 'Converted' ? true : btnSaveAction}
                                  variant='contained'
                                  size='medium'
                                  type='submit'
                                >
                                  Save
                                </Button>
                              )}
                            </>
                          ) : (
                            <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                              Save
                            </LoadingButton>
                          )}
                        </>
                      )}
                    </>
                  )}
                </Grid>
              </Grid>
              {tabButton && (
                <Grid item xs={3} sx={{ pl: 5 }}>
                  <Grid container spacing={3} sx={{ mt: 2 }}>
                    <Grid item xs={12}>
                      {isVisible(fieldData, 'btn_po_req') && (
                        <Button
                          color='primary'
                          disabled={isEnable(fieldData, 'btn_po_req')}
                          variant='contained'
                          size='medium'
                          type='button'
                          fullWidth
                          sx={{ mb: 3 }}
                        >
                          PO Req
                        </Button>
                      )}
                      {isVisible(fieldData, 'btn_po_req_report') && (
                        <Button
                          color='primary'
                          disabled={isEnable(fieldData, 'btn_po_req_report')}
                          variant='contained'
                          size='medium'
                          type='button'
                          fullWidth
                          sx={{ mb: 3 }}
                        >
                          PO Req Report
                        </Button>
                      )}
                      {isVisible(fieldData, 'btn_convert_po_req') && (
                        <Button
                          color='primary'
                          disabled={isEnable(fieldData, 'btn_convert_po_req')}
                          variant='contained'
                          size='medium'
                          type='button'
                          fullWidth
                          sx={{ mb: 3 }}
                        >
                          Convert PO Req
                        </Button>
                      )}
                      {isVisible(fieldData, 'btn_recalculate_cost') && (
                        <Button
                          color='primary'
                          disabled={isEnable(fieldData, 'btn_recalculate_cost')}
                          variant='contained'
                          size='medium'
                          type='button'
                          fullWidth
                          sx={{ mb: 3 }}
                        >
                          Recalculate Cost
                        </Button>
                      )}
                      {isVisible(fieldData, 'btn_submit_pr') && (
                        <Button
                          color='primary'
                          disabled={isEnable(fieldData, 'btn_submit_pr')}
                          variant='contained'
                          size='medium'
                          type='button'
                          fullWidth
                          sx={{ mb: 3 }}
                        >
                          Submit PR
                        </Button>
                      )}
                    </Grid>
                  </Grid>
                </Grid>
              )}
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
    searchUom,
    masterData,
    // listVendor,
    listItem,
    defaultUom,
    setDefaultUom,
    setListUom,
    listUom,
    defaultWhseCode,
    setDefaultWhseCode,
    searchWhseCode,
    reqSourceDefault,
    setReqSourceDefault,
    itemDefault,
    setItemDefault,
    setItemDesc,
    btnSaveAction,
    valueQty,
    setValueKeyDown,
    setValueQty,
    uomIsFetching,
    setForm
  ])

  return renderMain
}

export default ModalAddUser
