import { useCallback, useMemo, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { ContentCopyOutlined } from '@mui/icons-material'
import { Dialog, DialogTitle, DialogContent, Typography, DialogActions, Button, TextField, Box } from '@mui/material'
import { get } from 'lodash'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

interface IProps {
  isModalDuplicateOpen: boolean
  togleModalDuplicate?: () => void
  onSubmitDuplicate: (_val: string) => void
}

export function ModalDuplicate(props: IProps) {
  const { isModalDuplicateOpen, togleModalDuplicate, onSubmitDuplicate } = props
  const dispatch = useAppDispatch()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<{ voucherId: string }>()

  useEffect(() => {
    if (isModalDuplicateOpen) return reset({ voucherId: '' })
  }, [isModalDuplicateOpen, reset])

  const onSubmit = useCallback(
    (val: { voucherId: string }) => {
      if (val?.voucherId && val?.voucherId.indexOf(' ') !== -1)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Voucher ID Is Not Allowed To Have Spaces'
          })
        )
      onSubmitDuplicate(val.voucherId)
    },
    [dispatch, onSubmitDuplicate]
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog
        open={isModalDuplicateOpen}
        onClose={togleModalDuplicate}
        aria-labelledby='alert-dialog-slide-title'
        fullWidth
      >
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <ContentCopyOutlined sx={{ width: '81px', height: '81px' }} color='primary' />
            <Typography sx={{ marginTop: '20px', mx: '50px' }} variant='h4'>
              Are you sure you want to copy this template ?
            </Typography>
            <Typography sx={{ marginTop: '2px', mx: '30px' }} variant='subtitle1'>
              You will not able to restore duplicate
            </Typography>
          </DialogTitle>
          <DialogContent>
            <TextField
              size='small'
              className='form-control'
              label='New Voucher ID'
              fullWidth
              placeholder='Enter New Voucher ID'
              {...register('voucherId', {
                required: 'This is required'
              })}
              sx={{ marginTop: '10px' }}
              color='error'
              error={get(errors, 'voucherId.message', '') === '' ? false : true}
              helperText={get(errors, 'voucherId.message', undefined)}
            />
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='contained' type='submit'>
                Yes, Duplicate
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={togleModalDuplicate}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    )
  }, [isModalDuplicateOpen, togleModalDuplicate, handleSubmit, onSubmit, register, errors])

  return renderMain
}

export default ModalDuplicate
