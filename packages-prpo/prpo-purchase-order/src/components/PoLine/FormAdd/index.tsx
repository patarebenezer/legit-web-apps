import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'

import { Divider, Grid, Tab, TextField, Typography } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { isVisible, isMandatory } from '../../../../common'

import { get } from 'lodash'
import { FormAddPoLine } from 'src/types'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  isReset: boolean
}

export function ModalAddUser(props: IProps) {
  const { isReset } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 1)?.auth_object_detail
  )

  const [valueTab, setValueTab] = useState<string>('general')
  const handleTabsChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormAddPoLine>({
    defaultValues: {}
  })

  useEffect(() => {
    // if (isReset || !isReset) {
    //   reset({ req_source: '' })
    // }
  }, [isReset, reset])

  const onSubmit = useCallback(() => {}, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom>
              Form PO Line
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
                      label='Whse'
                      type='text'
                      size='small'
                      fullWidth
                      placeholder='Whse'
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
                      disabled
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
                  color='primary'
                  fullWidth
                  disabled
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
                          <TextField
                            id='str_po_status'
                            label='Status'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Status'
                            disabled
                            color='primary'
                            {...register('str_po_status', isMandatory(fieldData, 'str_po_status'))}
                            error={get(errors, 'str_po_status.message', '') === '' ? false : true}
                          />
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
                            disabled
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
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [isReset, handleTabsChange])

  return renderMain
}

export default ModalAddUser
