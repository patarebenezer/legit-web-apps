import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import { Autocomplete, Button, Divider, FormHelperText, Grid, Tab, TextField, Typography } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddPoLine } from 'src/types'
import moment from 'moment'
import { isVisible, isMandatory, isEnable } from '../../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'
// import { useRouter } from 'next/router'
import { CoreUtilsNumbro } from '@prpo/utils'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

interface IProps {
  data: any
  setFormData: (_val: FormAddPoLine) => void
  masterData: any
  actionBack: (_val: boolean) => void
  setForm: any
  actionReroute: (_val: any) => void
  isReroute: boolean
}

export function ModalAddUser(props: IProps) {
  // const router = useRouter()
  const { setFormData, data, actionBack, masterData, setForm, actionReroute, isReroute } = props

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 1)?.auth_object_detail
  )

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.active === true)?.payload

  const [valueTab, setValueTab] = useState<string>('general')
  const [valueStatus, setValueStatus] = useState<string>('')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  // const statusPO = ['Planned', 'Ordered']
  const statusPO = ['Planned', 'Ordered']
  const statusPOordered = ['Ordered', 'Completed']

  const {
    // control,
    register,
    handleSubmit,
    setValue,
    getValues,
    // reset,
    watch,
    formState: { errors }
  } = useForm<FormAddPoLine>({
    defaultValues: {}
  })
  const watchAllFields = watch()

  useEffect(() => {
    if (data) {
      setValue('po_num_desc', data?.po_num_desc)
      setValue('po_line', data?.po_line)
      setValue('whse_code', data?.whse_code)
      setValue('req_num_desc', data?.req_num_desc)
      setValue('item_code', data?.item_code)
      setValue(
        'item_name',
        activeTabData?.formEditState?.item_name ? activeTabData?.formEditState?.item_name : data?.item_desc
      )
      setValue('vendor_code', data?.vendor_code)
      setValue('vendor_name', data?.vendor_name)
      setValue('remarks', activeTabData?.formEditState?.remarks ? activeTabData?.formEditState?.remarks : data?.remarks)
      setValue(
        'str_po_status',
        activeTabData?.formEditState?.str_po_status
          ? activeTabData?.formEditState?.str_po_status === data?.str_po_status
            ? activeTabData?.formEditState?.str_po_status
            : data?.str_po_status
          : data?.str_po_status
      )
      setValueStatus(
        activeTabData?.formEditState?.str_po_status
          ? activeTabData?.formEditState?.str_po_status === data?.str_po_status
            ? activeTabData?.formEditState?.str_po_status
            : data?.str_po_status
          : data?.str_po_status
      )
      setValue('qty', data?.qty)
      setValue('uom', data?.uom)
      setValue(
        'due_date',
        activeTabData?.formEditState?.due_date
          ? moment(activeTabData?.formEditState?.due_date).format('YYYY-MM-DD')
          : moment(data?.due_date).format('YYYY-MM-DD')
      )
      setValue('vendor_price', CoreUtilsNumbro.default.formatCurrency(data?.vendor_price?.toFixed(2)))
      setValue('item_cost', CoreUtilsNumbro.default.formatCurrency((data?.vendor_price - data?.discount)?.toFixed(2)))
      setValue('ext_cost', CoreUtilsNumbro.default.formatCurrency(data?.subtotal_price?.toFixed(2)))
    }
  }, [data, setValue, setValueStatus])

  const onSubmit = useCallback(
    (val: FormAddPoLine) => {
      val.po_num = data?.po_num
      setFormData(val)
    },
    [setFormData, data]
  )

  useEffect(() => {
    const data = {
      item_name: getValues('item_name'),
      remarks: watchAllFields.remarks,
      str_po_status: valueStatus,
      due_date: getValues('due_date')
    }
    setForm(data)
  }, [getValues('item_name'), watchAllFields.remarks, valueStatus, getValues('due_date')])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom>
              Form Detail PO Line
            </Typography>
            <Grid container spacing={3} sx={{ mt: 2, mb: 5 }}>
              <Grid item xs={8} md={4}>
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
              <Grid item xs={4} md={2}>
                {isVisible(fieldData, 'po_line') && (
                  <>
                    <TextField
                      id='po_line'
                      label='Line'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Line'
                      disabled
                      color='primary'
                      {...register('po_line', isMandatory(fieldData, 'po_line'))}
                      error={get(errors, 'po_line.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={4} md={2}>
                {isVisible(fieldData, 'whse_code') && (
                  <>
                    <TextField
                      id='whse_code'
                      label='WHSE Code'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='WHSE Code'
                      disabled
                      color='primary'
                      {...register('whse_code', isMandatory(fieldData, 'whse_code'))}
                      error={get(errors, 'whse_code.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={8} md={4}>
                {isVisible(fieldData, 'req_num_desc') && (
                  <>
                    <TextField
                      id='req_num_desc'
                      label='Req Num'
                      type='text'
                      size='small'
                      fullWidth
                      disabled
                      placeholder='Req Num'
                      InputLabelProps={{ shrink: true }}
                      color='primary'
                      {...register('req_num_desc', isMandatory(fieldData, 'req_num_desc'))}
                      error={get(errors, 'req_num_desc.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={4}>
                {isVisible(fieldData, 'item_code') && (
                  <>
                    <TextField
                      id='item_code'
                      label='Item Code'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Item Code'
                      InputLabelProps={{ shrink: true }}
                      disabled
                      color='primary'
                      {...register('item_code', isMandatory(fieldData, 'item_code'))}
                      error={get(errors, 'item_code.message', '') === '' ? false : true}
                    />
                  </>
                )}
              </Grid>
              <Grid item xs={8}>
                {isVisible(fieldData, 'item_name') && (
                  <>
                    <TextField
                      id='item_name'
                      label='Item Desc'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Item Desc'
                      // disabled
                      color='primary'
                      {...register('item_name', isMandatory(fieldData, 'item_name'))}
                      error={get(errors, 'item_name.message', '') === '' ? false : true}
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
                  InputLabelProps={{ shrink: true }}
                  color='primary'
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
                </TabList>
                <TabPanel value='general' sx={{ p: 0, ml: 3 }}>
                  <Grid container spacing={3} sx={{ my: 2 }}>
                    <Grid item xs={6} md={4}>
                      {isVisible(fieldData, 'str_po_status') && (
                        <>
                          <Autocomplete
                            disableClearable
                            id='str_po_status'
                            // options={statusPO || []}
                            options={
                              data?.str_po_status === 'Ordered' || data?.str_po_status === 'Completed'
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
                    <Grid item xs={6} md={2}>
                      {isVisible(fieldData, 'qty') && (
                        <>
                          <TextField
                            id='qty'
                            label='QTY'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='QTY'
                            disabled
                            color='primary'
                            {...register('qty', isMandatory(fieldData, 'qty'))}
                            error={get(errors, 'qty.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={6} md={2}>
                      {isVisible(fieldData, 'uom') && (
                        <>
                          <TextField
                            id='uom'
                            label='UoM'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='UoM'
                            disabled
                            color='primary'
                            {...register('uom', isMandatory(fieldData, 'uom'))}
                            error={get(errors, 'uom.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={6} md={4}>
                      {isVisible(fieldData, 'due_date') && (
                        <>
                          <TextField
                            id='due_date'
                            label='Due Date'
                            type='date'
                            size='small'
                            fullWidth
                            placeholder='Due Date'
                            InputLabelProps={{ shrink: true }}
                            // disabled
                            color='primary'
                            {...register('due_date', isMandatory(fieldData, 'due_date'))}
                            error={get(errors, 'due_date.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={12} md={4}>
                      {isVisible(fieldData, 'vendor_price') && (
                        <>
                          <TextField
                            id='vendor_price'
                            label='Price'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Price'
                            disabled
                            color='primary'
                            {...register('vendor_price', isMandatory(fieldData, 'vendor_price'))}
                            error={get(errors, 'vendor_price.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={12} md={4}>
                      {isVisible(fieldData, 'item_cost') && (
                        <>
                          <TextField
                            id='item_cost'
                            label='Item Cost'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Item Cost'
                            disabled
                            color='primary'
                            {...register('item_cost', isMandatory(fieldData, 'item_cost'))}
                            error={get(errors, 'item_cost.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={12} md={4}>
                      {isVisible(fieldData, 'ext_cost') && (
                        <>
                          <TextField
                            id='ext_cost'
                            label='Extended Cost'
                            className='field-currency'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Extended Cost'
                            disabled
                            color='primary'
                            {...register('ext_cost', isMandatory(fieldData, 'ext_cost'))}
                            error={get(errors, 'ext_cost.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                  </Grid>
                </TabPanel>
              </TabContext>

              <Grid item xs={12}>
                <Divider sx={{ my: 0 }} />
              </Grid>
              <Grid item xs={2}>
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
              </Grid>
              {data.is_auto_approval && (
                <Grid item xs={4}>
                  {isReroute ? (
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Re-Route
                    </LoadingButton>
                  ) : (
                    <Button
                      id='btn_reroute'
                      color='primary'
                      variant='outlined'
                      size='medium'
                      onClick={() => {
                        const payload = {
                          po_num: data?.po_num,
                          po_line: data?.po_line
                        }
                        actionReroute(payload)
                      }}
                    >
                      Re-Route
                    </Button>
                  )}
                </Grid>
              )}
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [setFormData, actionBack, data, handleTabsChange, setValueStatus, valueStatus, isReroute, actionReroute])

  return renderMain
}

export default ModalAddUser
