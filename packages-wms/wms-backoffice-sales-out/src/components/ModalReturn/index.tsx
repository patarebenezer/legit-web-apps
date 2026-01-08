/* eslint-disable react-hooks/exhaustive-deps */
/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  DialogContent,
  Grid,
  Box,
  Button,
  TextField,
  Autocomplete
} from '@mui/material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */
import { useFormContext, Controller } from 'react-hook-form'
import dayjs from 'dayjs'
import get from 'lodash/get'
import { useGetListReason } from 'src/hooks'

/* Type Imports */
import type { IListReason, IProductListDetail, TlistInventoriesBasket } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  productSelected: IProductListDetail
  onSubmit: any
  isLoading: boolean
  isDoneSubmit: boolean
}

export function ModalReturn(props: IProps) {
  const { openModal, toggle, productSelected, onSubmit, isLoading, isDoneSubmit } = props

  /* Queries */
  const dataReasonList = useGetListReason()
  const { data: reasonList } = dataReasonList

  /* Hooks */
  const {
    control,
    watch,
    reset,
    formState: { errors }
  } = useFormContext()

  useEffect(() => {
    if (openModal) {
      reset({ errors })
    }
  }, [openModal])

  return (
    <>
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='lg'>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6' sx={{ marginTop: '2px' }}>
            Return
          </Typography>
        </DialogTitle>
        <form>
          <DialogContent sx={{ padding: 10 }}>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} sm={2}>
                <Typography mb={3}>{'Item Code'}</Typography>
                <Typography mb={3}>{'Item Name'}</Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {productSelected?.productCode || '-'}
                  </Typography>
                </Grid>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {productSelected?.productName || '-'}
                  </Typography>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Typography mb={3}>{'Expired Date'}</Typography>
                <Typography mb={3}>{'UOM'}</Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {dayjs(productSelected?.expiredDate).format('DD MMM YYYY') || '-'}
                  </Typography>
                </Grid>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography fontWeight={600} mb={3}>
                    {productSelected?.uOM || '-'}
                  </Typography>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Typography mb={3}>{'QTY Picked'}</Typography>
              </Grid>
              <Grid item xs={12} sm={2}>
                <Grid display='flex' gap={3}>
                  <Typography mb={3}>{':'}</Typography>
                  <Typography mb={3}>{productSelected.qty || '-'}</Typography>
                </Grid>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  name='qtyReturn'
                  defaultValue={null}
                  control={control}
                  rules={{
                    required: true,
                    validate: {
                      moreThanPickQty: value => Number(value) <= Number(productSelected.qty)
                    }
                  }}
                  render={({ field }) => (
                    <>
                      <TextField
                        {...field}
                        label='QTY Return'
                        placeholder='Enter Qty Return'
                        fullWidth
                        error={Boolean(get(errors, `qtyReturn`, false))}
                        helperText={
                          Boolean(get(errors, 'qtyReturn'))
                            ? errors.qtyReturn?.type === 'moreThanPickQty'
                              ? 'Not More Than QTY Picked'
                              : 'Qty Return Required'
                            : ''
                        }
                        onKeyPress={event => {
                          if (!/^[0-9|\.]+$/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                      />
                    </>
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller
                  control={control}
                  name='basketDropdown'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      fullWidth
                      options={productSelected.inventories ?? []}
                      getOptionLabel={(option: TlistInventoriesBasket) => option?.bucket || ''}
                      isOptionEqualToValue={(option, value) =>
                        option.salesOrderOutInventoryId === value.salesOrderOutInventoryId
                      }
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Basket Number'
                          error={Boolean(get(errors, 'basketDropdown', null))}
                          helperText={Boolean(get(errors, 'basketDropdown', null)) ? 'Basket Is Required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sm={12}>
                <Controller
                  control={control}
                  name='reason'
                  defaultValue={null}
                  rules={{ required: true }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      fullWidth
                      options={reasonList?.reasons ?? []}
                      getOptionLabel={(option: IListReason) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option.code === value.code}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Reason'
                          error={Boolean(get(errors, 'reason', null))}
                          helperText={Boolean(get(errors, 'reason', null)) ? 'Reason Is Required' : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box>
              <Button variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
            <Box>
              <LoadingButton
                variant='contained'
                disabled={
                  isDoneSubmit ||
                  watch('qtyReturn') == null ||
                  watch('reason') == null ||
                  watch('qtyReturn') == '' ||
                  Boolean(get(errors, `qtyReturn`, false))
                }
                onClick={() => {
                  const data = {
                    qtyReturn: Number(watch('qtyReturn')),
                    reason: watch('reason') ? watch('reason').name : null,
                    salesOrderOutInventoryId: watch('basketDropdown').salesOrderOutInventoryId
                  }
                  onSubmit(data)
                }}
                loading={isLoading}
              >
                Submit
              </LoadingButton>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalReturn
