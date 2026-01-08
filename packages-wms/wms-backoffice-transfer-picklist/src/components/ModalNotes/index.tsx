import React, { useCallback } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { IPropsWithdrawNotes } from 'src/types'
import { get } from 'lodash'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IPropsWithdrawNotes) => void
}

export function ModalNotes(props: IProps) {
  const { openModal, toggle, setFormData } = props

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsWithdrawNotes>()

  const onSubmit = useCallback(
    (data: IPropsWithdrawNotes) => {
      setFormData(data)
    },
    [setFormData]
  )

  return (
    <>
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Withdraw
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    label='Notes'
                    fullWidth
                    id='outlined-search'
                    {...register('notes', {
                      required: 'Notes is Required'
                    })}
                    className='form-control'
                    error={Boolean(get(errors, 'notes.message', ''))}
                    helperText={errors.notes?.message}
                  />
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' type='submit' variant='contained'>
                Withdraw
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalNotes
