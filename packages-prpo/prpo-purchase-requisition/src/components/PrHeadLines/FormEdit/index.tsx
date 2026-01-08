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
  Tab,
  TextField,
  Typography
} from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddPrHeadLine } from 'src/types'
import { useGetListItems, useGetWarehouse, useGetRequisitionSource } from 'src/hooks/prHead'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { isVisible, isMandatory, isEnable } from '../../../../common'
import { useRouter } from 'next/router'
import moment from 'moment'
import { NumericFormat } from 'react-number-format'

import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

interface MasterData {
  masterUom: any
  masterItem: any
}

interface IProps {
  data: any
  masterData: MasterData
  isReset: boolean
  setFormData: (_val: FormAddPrHeadLine) => void
  setActionUpdate: () => void
  searchVendor: (_val: string) => void
  searchItem: (_val: string) => void
  actionBack: (_val: boolean) => void
  actionDelete: (_val: number) => void
  searchWhseCode: (_val: string) => void
  searchUom: (_val: string) => void
  requisitionID: string
  isLoadingAction: boolean
  uomIsFetching: any
  setForm: any
}

export function ModalAddUser(props: IProps) {
  const router = useRouter()
  const {
    setFormData,
    data,
    actionBack,
    requisitionID,
    masterData,
    searchVendor,
    searchItem,
    searchWhseCode,
    searchUom,
    isReset,
    setActionUpdate,
    uomIsFetching,
    setForm,
    actionDelete,
    isLoadingAction
  } = props

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `PR Line ${router.query.req}`)?.payload

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )

  const userWhseCodeList = userData.user_whse.whse_list
    .filter((e: any) => e.site_code === userData.user_whse.default_site_code)
    .map((e: any) => e)
  const listWhseDefault = userData.user_whse.whse_list
    .filter((e: any) => e.whse_code === data?.whse_code)
    .map((e: any) => e)

  const { data: warehouseList } = useGetWarehouse()
  const { data: reqsourceData } = useGetRequisitionSource()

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
    getValues,
    formState: { errors }
  } = useForm<FormAddPrHeadLine>({
    defaultValues: {}
  })

  const watchAllFields = watch()

  const [valueItemCode, setValueItemCode] = useState<string>('')
  const [valueItemDesc, setValueItemDesc] = useState<string>('')
  const [valueUom, setValueUom] = useState<string>('')
  const [listUom, setListUom] = useState<[string]>([''])
  const [valueReqSource, setValueReqSource] = useState<string>('')
  const [valueQty, setValueQty] = useState<any>()
  const [isFetching, setIsFetching] = useState<any>(false)
  const [valueKeyDown, setValueKeyDown] = useState<string>('')
  const [defaultWhseCode, setDefaultWhseCode] = useState<any>(listWhseDefault[0])

  const [searchItemsUom, setSearchItemsUom] = useState<string>('')
  const [searchWhse, setSearchWhse] = useState<string>(userData.user_whse.default_whse_code ?? '')
  const paramUrl = {
    site_code: userData.user_whse.default_site_code ?? 'KNL',
    whse_code: userData.user_whse.default_whse_code ?? 'DJAG'
  }

  const { data: listItemUom } = useGetListItems(
    searchItemsUom !== undefined ? searchItemsUom : '',
    paramUrl,
    searchWhse
  )

  useEffect(() => {
    if (isReset || !isReset) {
      setIsFetching(true)
    }
    setTimeout(() => {
      setIsFetching(false)
    }, 50)

    setValue('line', data?.req_line)
    searchUom(
      activeTabData?.formEditState?.valueItemCode
        ? activeTabData?.formEditState?.valueItemCode.split(' - ')[0]
        : data?.item_code
    )
    setValue('status_detail', data?.str_status_header)
    setValueQty(activeTabData?.formEditState?.valueQty ? activeTabData?.formEditState?.valueQty : data?.qty)
    setValue(
      'due_date',
      activeTabData?.formEditState?.dueDate
        ? activeTabData?.formEditState?.dueDate
        : moment(data?.due_date).format('YYYY-MM-DD')
    )
    setValueItemCode(
      activeTabData?.formEditState?.valueItemCode
        ? activeTabData?.formEditState?.valueItemCode
        : data?.item_code + ' - ' + data?.item_desc
    )
    setValue(
      'item',
      activeTabData?.formEditState?.valueItemCode
        ? activeTabData?.formEditState?.valueItemCode.split(' - ')[0]
        : data?.item_code
    )
    setValue(
      'item_desc',
      activeTabData?.formEditState?.valueItemDesc ? activeTabData?.formEditState?.valueItemDesc : data?.item_desc
    )
    setValueItemDesc(
      activeTabData?.formEditState?.valueItemDesc ? activeTabData?.formEditState?.valueItemDesc : data?.item_desc
    )
    setValueUom(activeTabData?.formEditState?.valueUom ? activeTabData?.formEditState?.valueUom : data?.uom)
    setDefaultWhseCode(
      activeTabData?.formEditState?.defaultWhseCode ? activeTabData?.formEditState?.defaultWhseCode : listWhseDefault[0]
    )

    setValue(
      'remarks',
      activeTabData?.formEditState?.remarks
        ? activeTabData?.formEditState?.remarks
        : data?.remarks
        ? data?.remarks
        : '-'
    )
    setValueReqSource(
      activeTabData?.formEditState?.valueReqSource ? activeTabData?.formEditState?.valueReqSource : data?.req_source
    )
    setValue('ordered', activeTabData?.formEditState?.valueQty ? activeTabData?.formEditState?.valueQty : data?.qty)
    setValue('order_type', activeTabData?.formEditState?.valueUom ? activeTabData?.formEditState?.valueUom : data?.uom)
    setListUom(masterData?.masterUom)
    setSearchItemsUom(
      activeTabData?.formEditState?.searchItemsUom ? activeTabData?.formEditState?.searchItemsUom : data?.item_code
    )
  }, [
    setValueItemDesc,
    data,
    activeTabData?.formEditState,
    setValue,
    isReset,
    setIsFetching,
    setValueReqSource,
    setDefaultWhseCode,
    setValueQty,
    setValueItemCode,
    setValueUom,
    setSearchItemsUom
  ])

  const onSubmit = useCallback(
    (data: FormAddPrHeadLine) => {
      data.item = valueItemCode?.split(' - ')[0]
      data.req_source = valueReqSource
      data.whse_code = defaultWhseCode?.whse_code

      if (valueKeyDown !== 'Enter') {
        setFormData(data)
      }
    },
    [setFormData, valueItemCode, valueReqSource, defaultWhseCode, valueKeyDown]
  )

  const [valueTab, setValueTab] = useState<string>(tabGeneral ? 'general' : 'costs')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const listItem = masterData.masterItem.map((object: any) => `${object.item_code} - ${object.item_desc}`)

  const renderOptionsOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.whse_code + ' - ' + option.whse_name}
      </li>
    )
  }

  useEffect(() => {
    const data = {
      valueQty: getValues('ordered'),
      dueDate: getValues('due_date'),
      valueItemCode,
      valueUom,
      valueItemDesc,
      defaultWhseCode,
      remarks: getValues('remarks'),
      valueReqSource,
      searchItemsUom: searchItemsUom
    }
    setForm(data)
  }, [
    valueItemDesc,
    getValues('ordered'),
    getValues('due_date'),
    valueItemCode,
    valueUom,
    defaultWhseCode,
    getValues('remarks'),
    valueReqSource,
    searchItemsUom
  ])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom sx={{ mb: 0 }}>
              Form Detail PR Lines
            </Typography>
            <Grid container>
              <Grid item xs={tabButton ? 9 : 12}>
                <Grid container spacing={3} sx={{ mt: 0 }}>
                  {isVisible(fieldData, 'pr_line_edit_req_num') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_edit_req_num'
                          label='Requisition'
                          type='text'
                          size='small'
                          value={router?.query?.req}
                          disabled={isEnable(fieldData, 'pr_line_edit_req_num')}
                          fullWidth
                          placeholder='Requisition'
                          color='primary'
                          {...register('requisition', isMandatory(fieldData, 'pr_line_edit_req_num'))}
                          error={get(errors, 'requisition.message', '') === '' ? false : true}
                        />
                        {errors.requisition && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.requisition.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_edit_req_status') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_edit_req_status'
                          label='Req Status'
                          type='text'
                          size='small'
                          value={data?.str_line_status_purchasing}
                          // disabled={isEnable(fieldData, 'pr_line_edit_req_status')}
                          disabled
                          fullWidth
                          placeholder='Req Status'
                          color='primary'
                          {...register('status', isMandatory(fieldData, 'pr_line_edit_req_status'))}
                          error={get(errors, 'status.message', '') === '' ? false : true}
                        />
                        {errors.status && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_edit_doc_date') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_edit_doc_date'
                          label='Document Date'
                          type='date'
                          size='small'
                          value={moment(data?.document_date).format('YYYY-MM-DD')}
                          disabled={isEnable(fieldData, 'pr_line_edit_doc_date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          placeholder='Document Date'
                          color='primary'
                          {...register('date', isMandatory(fieldData, 'pr_line_edit_doc_date'))}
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
                  {isVisible(fieldData, 'pr_line_edit_line') && (
                    <Grid item xs={12} sm={2}>
                      <>
                        <TextField
                          id='pr_line_edit_line'
                          label='Req Line'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_line_edit_line')}
                          fullWidth
                          placeholder='Req Line'
                          color='primary'
                          {...register('line', isMandatory(fieldData, 'pr_line_edit_line'))}
                          error={get(errors, 'line.message', '') === '' ? false : true}
                        />
                        {errors.line && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.line.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_edit_whse_code') && (
                    <Grid item xs={12} sm={2}>
                      <>
                        <Autocomplete
                          disableClearable
                          id='pr_line_edit_whse_code'
                          options={userWhseCodeList || []}
                          renderOption={renderOptionsOutlet}
                          getOptionLabel={(options: any) => options.whse_code}
                          value={defaultWhseCode}
                          onChange={(e: any, values: any) => {
                            searchWhseCode(values.whse_code)
                            setSearchWhse(values.whse_code)
                            setDefaultWhseCode(values)
                            setValueKeyDown('')
                          }}
                          onBlur={(val: any) => setValueKeyDown('')}
                          onKeyDown={(e: any) => setValueKeyDown(e.key)}
                          // onInputChange={(e: any) => {
                          //   searchItem(e.target.value)
                          // }}
                          renderInput={params => (
                            <TextField
                              {...params}
                              // {...register('whse_code', isMandatory(fieldData, 'pr_line_edit_whse_code'))}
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
                  {isVisible(fieldData, 'pr_line_edit_item_code') && (
                    <Grid item xs={12} sm={8}>
                      <>
                        {!isFetching ? (
                          <>
                            <Autocomplete
                              disablePortal
                              id='pr_line_edit_item_code'
                              options={listItem}
                              defaultValue={valueItemCode}
                              onChange={(e: any, values: any) => {
                                const value = values?.split(' - ')[0]
                                const obj = masterData.masterItem.find((o: any) => o.item_code === value)
                                setValue('item_desc', obj ? obj.item_desc : '')
                                setValue('order_type', obj ? obj.base_uom : '')
                                setValueUom(obj ? obj.base_uom : ' ')
                                setListUom(obj ? obj.uoms : [])
                                setValueItemCode(values)
                                setSearchItemsUom(value)
                                setValueKeyDown('')
                                setValueItemDesc(obj.item_desc)
                              }}
                              onInputChange={(e: any) => {
                                if (e !== null) {
                                  searchItem(e.target.value)
                                  setSearchItemsUom(e.target.value)
                                }
                              }}
                              onKeyDown={(e: any) => setValueKeyDown(e.key)}
                              onBlur={(val: any) => setValueKeyDown('')}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  {...register('item', isMandatory(fieldData, 'pr_line_edit_item_code'))}
                                  className='form-control'
                                  placeholder='Item Code'
                                  size='small'
                                  color='primary'
                                  error={get(errors, 'item.message', '') === '' ? false : true}
                                />
                              )}
                            />
                            {errors.item && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.item.message}</FormHelperText>
                            )}
                          </>
                        ) : (
                          <Autocomplete
                            disablePortal
                            id='item'
                            options={[]}
                            defaultValue={''}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                size='small'
                                color='primary'
                                error={get(errors, 'item.message', '') === '' ? false : true}
                              />
                            )}
                          />
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_edit_due_date') && (
                    <Grid item xs={12} sm={4}>
                      <>
                        <TextField
                          id='pr_line_edit_due_date'
                          label='Due Date'
                          type='date'
                          size='small'
                          // value={valueDueDate}
                          disabled={isEnable(fieldData, 'pr_line_edit_due_date')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          // onChange={e => {
                          //   setValueDate(e.target.value)
                          //   setActionUpdate()
                          // }}
                          onKeyDown={(e: any) => setValueKeyDown(e.key)}
                          placeholder='Due Date'
                          color='primary'
                          {...register('due_date', isMandatory(fieldData, 'pr_line_edit_due_date'))}
                          onBlur={(val: any) => setValueKeyDown('')}
                          error={get(errors, 'due_date.message', '') === '' ? false : true}
                        />
                        {errors.due_date && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.due_date.message}</FormHelperText>
                        )}
                      </>
                    </Grid>
                  )}
                  {isVisible(fieldData, 'pr_line_edit_item_desc') && (
                    <Grid item xs={12} sm={8}>
                      <>
                        <TextField
                          id='pr_line_edit_item_desc'
                          label='Item Name'
                          type='text'
                          size='small'
                          disabled={isEnable(fieldData, 'pr_line_edit_item_desc')}
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          color='primary'
                          {...register('item_desc', isMandatory(fieldData, 'pr_line_edit_item_desc'))}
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
                      {isVisible(fieldData, 'pr_line_edit_qty') && (
                        <Grid item xs={12} sm={3}>
                          <>
                            <NumericFormat
                              id='pr_line_edit_qty'
                              size='small'
                              className='form-control'
                              fullWidth
                              customInput={TextField}
                              label='Qty'
                              placeholder='Qty'
                              value={valueQty}
                              onValueChange={(val: any) => {
                                setValue('ordered', val.floatValue)
                                setValueKeyDown('')
                              }}
                              onKeyDown={(e: any) => setValueKeyDown(e.key)}
                              {...register('ordered', isMandatory(fieldData, 'pr_line_edit_qty'))}
                              onBlur={(val: any) => setValueKeyDown('')}
                              error={get(errors, 'ordered.message', '') === '' ? false : true}
                            />
                            {errors.ordered && (
                              <FormHelperText sx={{ color: 'error.main' }}>{errors.ordered.message}</FormHelperText>
                            )}
                          </>
                        </Grid>
                      )}
                      {isVisible(fieldData, 'pr_line_edit_uom') && (
                        <>
                          <Grid item xs={12} sm={3}>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>UoM</InputLabel>
                              <Select
                                id='pr_line_edit_uom'
                                value={valueUom}
                                disabled={uomIsFetching?.data === undefined}
                                size='small'
                                label='UoM'
                                {...register('order_type', isMandatory(fieldData, 'pr_line_edit_uom'))}
                                onChange={e => {
                                  setValueUom(e.target.value)
                                }}
                              >
                                {listItemUom[0]?.uoms.map((item: any, idx: any) => (
                                  <MenuItem key={idx} value={item}>
                                    {item}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Grid>
                        </>
                      )}
                      {isVisible(fieldData, 'pr_line_edit_req_source') && (
                        <Grid item xs={12} sm={6}>
                          <>
                            <FormControl fullWidth>
                              <InputLabel id='demo-simple-select-label'>Req Source</InputLabel>
                              <Select
                                id='pr_line_edit_req_source'
                                value={valueReqSource ? valueReqSource : router.query.req_source?.toString()}
                                size='small'
                                label='Req Source'
                                {...register('req_source')}
                                onChange={e => {
                                  setValueReqSource(e.target.value)
                                }}
                              >
                                {reqsourceData?.data?.result?.map((item: any, idx: any) => (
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
                  {isVisible(fieldData, 'pr_line_edit_remarks') && (
                    <Grid item xs={12}>
                      <TextField
                        id='pr_line_edit_remarks'
                        className='form-control'
                        label='Notes'
                        placeholder='Write the notes'
                        color='primary'
                        fullWidth
                        multiline
                        disabled={isEnable(fieldData, 'pr_line_edit_remarks')}
                        rows={2}
                        {...register('remarks', isMandatory(fieldData, 'pr_line_edit_remarks'))}
                        error={get(errors, 'remarks.message', '') === '' ? false : true}
                      />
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
                        <Grid item xs={8}>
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
                        <Grid item xs={4}>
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
                        <Grid item xs={5}>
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
                      {/* <Grid item xs={7}>
                        <FormControlLabel
                          id='update_job_unit_cost'
                          label='Update Job Material Unit Cost'
                          control={<Checkbox />}
                          sx={{ '& .MuiFormControlLabel-label': { color: 'text.primary' } }}
                        />
                      </Grid> */}
                    </Grid>
                  </TabPanel>
                  <Divider sx={{ mt: tabGeneral && tabCost ? 5 : 0 }} />
                </TabContext>

                <Grid item xs={12} sx={{ marginTop: 0 }}>
                  {uomIsFetching?.isFetching ? (
                    <>
                      <LoadingButton
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                        sx={{ mr: 2 }}
                      >
                        Delete
                      </LoadingButton>
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Update
                      </LoadingButton>
                    </>
                  ) : (
                    <>
                      {uomIsFetching?.data === undefined ? (
                        <>
                          <Button
                            id='btn_delete'
                            color='primary'
                            disabled
                            variant='contained'
                            size='medium'
                            sx={{ mr: 2 }}
                          >
                            Delete
                          </Button>
                          <Button id='btn_update' color='primary' disabled variant='contained' size='medium'>
                            Update
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            id='btn_delete'
                            color='error'
                            disabled={isLoadingAction}
                            onClick={() => actionDelete(Number(data.id))}
                            variant='contained'
                            size='medium'
                            type='button'
                            sx={{ mr: 2 }}
                          >
                            Delete
                          </Button>
                          {isVisible(fieldData, 'btn_update') && (
                            <Button
                              id='btn_update'
                              color='primary'
                              disabled={isLoadingAction}
                              variant='contained'
                              size='medium'
                              type='submit'
                            >
                              Update
                            </Button>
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
                          id='btn_po_req'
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
                          id='btn_po_req_report'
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
                          id='btn_convert_po_req'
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
                          id='btn_recalculate_cost'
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
                          id='btn_submit_pr'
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
    isLoadingAction,
    actionDelete,
    watchAllFields.req_source,
    warehouseList,
    setFormData,
    actionBack,
    handleTabsChange,
    // getVendorPrice,
    searchVendor,
    searchItem,
    searchUom,
    valueItemCode,
    valueUom,
    setValueUom,
    setListUom,
    listUom,
    defaultWhseCode,
    setDefaultWhseCode,
    searchWhseCode,
    setSearchWhse,
    valueReqSource,
    setValueReqSource,
    valueQty,
    setValueQty,
    data,
    isFetching,
    setActionUpdate,
    reqsourceData,
    uomIsFetching,
    setForm,
    setValueItemDesc
    // valueDueDate,
    // setValueDate
  ])

  return renderMain
}

export default ModalAddUser
