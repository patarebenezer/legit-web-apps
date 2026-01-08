import { SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'

import { Divider, Grid, Tab, TextField, Typography } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { isVisible, isMandatory, isEnable } from '../../../../common'

import { get } from 'lodash'
import { FormAddPrHead } from 'src/types'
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
  } = useForm<FormAddPrHead>({
    defaultValues: {}
  })

  useEffect(() => {
    if (isReset || !isReset) {
      reset({ req_source: '' })
    }
  }, [isReset, reset])

  const onSubmit = useCallback(() => {}, [])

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
                          <TextField
                            id='terms'
                            label='Terms'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Terms'
                            disabled
                            color='primary'
                            {...register('terms', isMandatory(fieldData, 'terms'))}
                            error={get(errors, 'terms.message', '') === '' ? false : true}
                          />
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
                          <TextField
                            id='tax_code'
                            label='Tax'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Tax'
                            disabled
                            color='primary'
                            {...register('tax_code', isMandatory(fieldData, 'tax_code'))}
                            error={get(errors, 'tax_code.message', '') === '' ? false : true}
                          />
                        </>
                      )}
                    </Grid>
                    <Grid item xs={4}>
                      {isVisible(fieldData, 'prepaid_amount') && (
                        <>
                          <TextField
                            id='prepaid_amount'
                            label='Prepaid Amount'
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
                            id='category'
                            label='Category Desc'
                            type='text'
                            size='small'
                            fullWidth
                            placeholder='Category Desc'
                            disabled
                            color='primary'
                            {...register('category', isMandatory(fieldData, 'category'))}
                            error={get(errors, 'category.message', '') === '' ? false : true}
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
          </Grid>
        </form>
      </>
    )
  }, [isReset, handleTabsChange])

  return renderMain
}

export default ModalAddUser
