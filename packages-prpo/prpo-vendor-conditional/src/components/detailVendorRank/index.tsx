import { useCallback, useEffect, useMemo, useState } from 'react'
import { IListMDItem, IFormVendorRank } from 'src/types'
import { Box, Button, Dialog, DialogContent, Grid, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { CoreUtilsNumbro } from '@prpo/utils'
interface IProps {
  data: IListMDItem
  setFormData: (_val: any) => void
  onDeleteData: (_val: any) => void
  btnAction: boolean
}

export function DetailItem(props: IProps) {
  const { data, setFormData, onDeleteData, btnAction } = props
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    setValue,
    // watch,
    clearErrors,
    formState: { errors }
  } = useForm<IFormVendorRank>({
    defaultValues: {}
  })

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const onSubmit = useCallback(
    (val: any) => {
      setFormData(val)
    },
    [setFormData]
  )

  useEffect(() => {
    setValue('min_qty_adj', data.min_qty_adj ? data.min_qty_adj : '')
    setValue('max_qty_adj', data.max_qty_adj ? data.max_qty_adj : '')
    setValue('vendor_rank', data.vendor_rank ? data.vendor_rank : '')
    setOpenModalDelete(false)
    clearErrors(['min_qty_adj', 'max_qty_adj', 'vendor_rank'])
  }, [clearErrors, data.max_qty_adj, data.min_qty_adj, data.vendor_rank, errors, setValue])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ mb: 5, px: 5 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={2}>
                <TextField
                  id='item_code'
                  label='Item Code'
                  type='text'
                  size='small'
                  value={data.item_code ? data.item_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id='item_desc'
                  label='Item Desc'
                  type='text'
                  size='small'
                  value={data.item_name ? data.item_name : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='min_qty'
                  label='Min Qty'
                  type='text'
                  size='small'
                  value={data.min_qty ? data.min_qty : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='adj_min_qty'
                  label='Adj Min Qty'
                  type='text'
                  size='small'
                  disabled={data.id == undefined}
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('min_qty_adj', {
                    required: true,
                    validate: { positive: (v: any) => parseFloat(v) > 0 }
                  })}
                  error={get(errors, 'min_qty_adj.type', '') === '' ? false : true}
                />
                {errors.min_qty_adj?.type === 'required' && <small style={{ color: 'red' }}>This is required</small>}
                {errors.min_qty_adj?.type === 'positive' && (
                  <small style={{ color: 'red' }}>This is must be greater than 0</small>
                )}
              </Grid>

              <Grid item xs={12} md={2}>
                <TextField
                  id='vendor_code'
                  label='Vendor Code'
                  type='text'
                  size='small'
                  value={data.vendor_code ? data.vendor_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id='vendor_name'
                  label='Vendor Name'
                  type='text'
                  size='small'
                  value={data.vendor_name ? data.vendor_name : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='max_qty'
                  label='Max Qty'
                  type='text'
                  size='small'
                  value={data.max_qty ? data.max_qty : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='adj_max_qty'
                  label='Adj Max Qty'
                  type='text'
                  size='small'
                  disabled={data.id == undefined}
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  // {...register('max_qty_adj')}
                  {...register('max_qty_adj', {
                    required: true,
                    validate: { positive: (v: any) => parseFloat(v) > 0 }
                  })}
                  error={get(errors, 'max_qty_adj.type', '') === '' ? false : true}
                />
                {errors.max_qty_adj?.type === 'required' && <small style={{ color: 'red' }}>This is required</small>}
                {errors.max_qty_adj?.type === 'positive' && (
                  <small style={{ color: 'red' }}>This is must be greater than 0</small>
                )}
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='site_code'
                  label='Site Code'
                  type='text'
                  size='small'
                  value={data.site_code ? data.site_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='whse_code'
                  label='Whse Code'
                  type='text'
                  size='small'
                  value={data.whse_code ? data.whse_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={4} md={2}>
                <TextField
                  id='uom'
                  label='UoM'
                  type='text'
                  size='small'
                  value={data.uom ? data.uom : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              {/* <Grid item xs={4} md={2}>
                <TextField
                  id='vendor_price'
                  label='Vendor Price'
                  type='text'
                  size='small'
                  value={
                    data.vendor_price
                      ? CoreUtilsNumbro.default.formatCurrency(Number(data.vendor_price).toFixed(2))
                      : '-'
                  }
                  disabled
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                />
              </Grid> */}
              <Grid item xs={4} md={2}>
                <TextField
                  id='vendor_rank'
                  label='Vendor Rank'
                  type='text'
                  size='small'
                  disabled={data.id == undefined}
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  {...register('vendor_rank', {
                    required: true,
                    validate: { positive: (v: any) => parseInt(v) > 0 }
                  })}
                  error={get(errors, 'vendor_rank.type', '') === '' ? false : true}
                  // helperText={get(errors, 'vendor_rank.message', undefined)}
                />
                {errors.vendor_rank?.type === 'required' && <small style={{ color: 'red' }}>This is required</small>}
                {errors.vendor_rank?.type === 'positive' && (
                  <small style={{ color: 'red' }}>This is must be greater than 0</small>
                )}
              </Grid>

              <Grid item xs={12} md={2}>
                {!btnAction ? (
                  <Button
                    id='master_vendor_rank_btn_update'
                    fullWidth
                    disabled={data.id == undefined}
                    color='primary'
                    variant='contained'
                    type='submit'
                  >
                    Update
                  </Button>
                ) : (
                  <LoadingButton loading fullWidth loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                )}
              </Grid>
              <Grid item xs={12} md={2}>
                <Button
                  id='master_vendor_rank_btn_delete'
                  fullWidth
                  disabled={data.id == undefined}
                  color='error'
                  variant='contained'
                  type='button'
                  onClick={toggleModalDelete}
                >
                  Delete
                </Button>
              </Grid>
            </Grid>
          </Box>
        </form>
        <Dialog open={openModalDelete} onClose={toggleModalDelete} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>Confirmation</Typography>
                <p>Are you sure to delete this?</p>
                <p style={{ margin: 0 }}>{`${data.item_code} - ${data.item_name}`}</p>
                <p style={{ margin: 0 }}>{`${data.vendor_code} - ${data.vendor_name}`}</p>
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
        </Dialog>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    data.item_code,
    data.item_name,
    data.min_qty,
    data.id,
    data.vendor_code,
    data.vendor_name,
    data.max_qty,
    data.site_code,
    data.whse_code,
    data.uom,
    data.vendor_price,
    register,
    errors,
    btnAction,
    toggleModalDelete,
    openModalDelete,
    onDeleteData,
    errors.vendor_rank?.type,
    errors.min_qty_adj?.type,
    errors.max_qty_adj?.type
  ])

  return renderMain
}

export default DetailItem
