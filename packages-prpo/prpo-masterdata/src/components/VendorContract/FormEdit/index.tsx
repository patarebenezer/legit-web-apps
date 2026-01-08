import { useCallback, useEffect, useMemo, useState } from 'react'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { IListMDVendorContract } from 'src/types'
import { Box, Grid, TextField, Button, FormHelperText } from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import moment from 'moment'
import { isVisible, isEnable } from '../../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'
interface IProps {
  data: IListMDVendorContract
  masterData: any
  setFormData: (_val: any) => void
  onDeleteData: (_val: any) => void
  searchVendor: (_val: string) => void
  searchItem: (_val: string) => void
  btnAction: boolean
}

export function DetailItemVendor(props: IProps) {
  const { data, setFormData, btnAction } = props
  const [vendorValue, setVendorValue] = useState<any>()
  const [itemValue, setItemValue] = useState<any>()
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 5)?.auth_object_detail
  )

  const {
    register,
    handleSubmit,
    setValue,
    // watch,
    formState: { errors }
  } = useForm<IListMDVendorContract>({
    defaultValues: {}
  })
  // const watchAllField = watch()
  // console.log('ss', watchAllField)

  const onSubmit = useCallback(
    (val: any) => {
      val.vendor_code = val.vendor_code?.split(' - ')[0]
      val.item_code = val.item_code?.split(' - ')[0]
      setFormData(val)
    },
    [setFormData]
  )

  useEffect(() => {
    setVendorValue(`${data.vendor_code} - ${data.vendor_name}`)
    setItemValue(`${data.item_code} - ${data.item_desc}`)

    setValue('break_qty_1', data.break_qty_1)
    setValue('break_qty_2', data.break_qty_2)
    setValue('break_qty_3', data.break_qty_3)
    setValue('break_qty_4', data.break_qty_4)
    setValue('break_qty_5', data.break_qty_5)

    setValue('site_code', data.site_code)
    setValue('uom', data.uom)
    setValue('effective_date', moment(data.effective_date).format('YYYY-MM-DD'))

    setValue('break_cost_1', data.break_cost_1)
    setValue('break_cost_2', data.break_cost_2)
    setValue('break_cost_3', data.break_cost_3)
    setValue('break_cost_4', data.break_cost_4)
    setValue('break_cost_5', data.break_cost_5)
  }, [data, setValue])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ mb: 5, px: 4 }}>
            <Grid container spacing={2} style={{ padding: '6px' }}>
              <Grid item xs={6} md={5}>
                <TextField
                  id='vendor'
                  label='Vendor'
                  type='text'
                  size='small'
                  fullWidth
                  disabled
                  value={vendorValue}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_qty_1'
                      label='Break Qty 1'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_qty_1', { required: 'This is required' })}
                      error={get(errors, 'break_qty_1.message', '') === '' ? false : true}
                    />
                    {errors.break_qty_1 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_1.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_qty_2'
                      label='Break Qty 2'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_qty_2', { required: 'This is required' })}
                      error={get(errors, 'break_qty_2.message', '') === '' ? false : true}
                    />
                    {errors.break_qty_2 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_2.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_qty_3'
                      label='Break Qty 3'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_qty_3', { required: 'This is required' })}
                      error={get(errors, 'break_qty_3.message', '') === '' ? false : true}
                    />
                    {errors.break_qty_3 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_3.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_qty_4'
                      label='Break Qty 4'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_qty_4', { required: 'This is required' })}
                      error={get(errors, 'break_qty_4.message', '') === '' ? false : true}
                    />
                    {errors.break_qty_4 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_4.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_qty_5'
                      label='Break Qty 5'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_qty_5', { required: 'This is required' })}
                      error={get(errors, 'break_qty_5.message', '') === '' ? false : true}
                    />
                    {errors.break_qty_5 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_qty_5.message}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={6} md={5}>
                <TextField
                  id='item'
                  label='Item'
                  type='text'
                  size='small'
                  fullWidth
                  disabled
                  value={itemValue}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12} md={7}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_cost_1'
                      label='Break Cost 1'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_cost_1', { required: 'This is required' })}
                      error={get(errors, 'break_cost_1.message', '') === '' ? false : true}
                    />
                    {errors.break_cost_1 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_1.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_cost_2'
                      label='Break Cost 2'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_cost_2', { required: 'This is required' })}
                      error={get(errors, 'break_cost_2.message', '') === '' ? false : true}
                    />
                    {errors.break_cost_2 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_2.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_cost_3'
                      label='Break Cost 3'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_cost_3', { required: 'This is required' })}
                      error={get(errors, 'break_cost_3.message', '') === '' ? false : true}
                    />
                    {errors.break_cost_3 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_3.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_cost_4'
                      label='Break Cost 4'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_cost_4', { required: 'This is required' })}
                      error={get(errors, 'break_cost_4.message', '') === '' ? false : true}
                    />
                    {errors.break_cost_4 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_4.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} md={12 / 5}>
                    <TextField
                      id='break_cost_5'
                      label='Break Cost 5'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('break_cost_5', { required: 'This is required' })}
                      error={get(errors, 'break_cost_5.message', '') === '' ? false : true}
                    />
                    {errors.break_cost_5 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.break_cost_5.message}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={6} md={5}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={8}>
                    <TextField
                      id='site_code'
                      label='Site Code'
                      type='text'
                      size='small'
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      disabled
                      {...register('site_code')}
                    />
                  </Grid>
                  <Grid item xs={6} md={4}>
                    <TextField
                      id='uom'
                      label='UoM'
                      type='text'
                      disabled
                      size='small'
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                      {...register('uom')}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={6} md={7}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      id='effective_date'
                      label='Effective Date'
                      type='date'
                      size='small'
                      fullWidth
                      color='primary'
                      disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                      InputLabelProps={{ shrink: true }}
                      {...register('effective_date', { required: 'This is required' })}
                      error={get(errors, 'effective_date.message', '') === '' ? false : true}
                    />
                    {errors.effective_date && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.effective_date.message}</FormHelperText>
                    )}
                  </Grid>
                  {isVisible(fieldData, 'btn_update_master_vendor_contract') && (
                    <Grid item xs={6} md={3}>
                      {!btnAction ? (
                        <Button
                          id='master_vendor_contract_edit_btn_update'
                          fullWidth
                          color='primary'
                          disabled={isEnable(fieldData, 'is_edit_master_vendor_contract') ? true : !data.is_latest}
                          variant='contained'
                          type='submit'
                        >
                          Update
                        </Button>
                      ) : (
                        <LoadingButton
                          loading
                          fullWidth
                          loadingPosition='start'
                          startIcon={<Save />}
                          variant='contained'
                        >
                          Update
                        </LoadingButton>
                      )}
                    </Grid>
                  )}
                  {/* <Grid item xs={6} md={3}>
                    <Button
                      id='master_vendor_contract_edit_btn_delete'
                      fullWidth
                      color='error'
                      variant='contained'
                      type='button'
                      onClick={toggleModalDelete}
                    >
                      Delete
                    </Button>
                  </Grid> */}
                </Grid>
              </Grid>
            </Grid>
          </Box>
        </form>
        {/* <Dialog open={openModalDelete} onClose={toggleModalDelete} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>Confirmation</Typography>
                <p>Are you sure to delete this?</p>
                {data.item_code && (
                  <p style={{ margin: 0 }}>{`${data.item_code} - ${
                    data.item_desc ? data.item_desc : data.item_desc
                  }`}</p>
                )}
                {data.vendor_code && <p style={{ margin: 0 }}>{`${data.vendor_code} - ${data.vendor_name}`}</p>}
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <>
                  <Button type='button' variant='contained' size='medium' onClick={() => onDeleteData({ id: data.id })}>
                    Yes
                  </Button>
                  <Button type='button' color='error' variant='contained' size='medium' onClick={toggleModalDelete}>
                    No
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog> */}
      </>
    )
  }, [handleSubmit, onSubmit, vendorValue, fieldData, data.is_latest, register, errors, itemValue, btnAction])

  return renderMain
}

export default DetailItemVendor
