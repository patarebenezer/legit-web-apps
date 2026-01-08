import React, { useCallback, useEffect, useMemo } from 'react'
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

interface IFormInput {
  salesModeName: string
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData?: (_val: IFormInput) => void
  fetchingSubmit?: any
}

export function ModalAddSalesMode(props: IProps) {
  const { openModal, toggle, fetchingSubmit, setFormData } = props

  const { handleSubmit, reset, setValue } = useForm<IFormInput>({
    defaultValues: {
      salesModeName: ''
    }
  })

  const handleChangeSalesMode = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue('salesModeName', event.target.value)
    },
    [setValue]
  )

  useEffect(() => {
    if (openModal) {
      reset({
        salesModeName: ''
      })
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      if (setFormData) {
        setFormData(data)
      }
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Sales Mode
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      label='Sales Mode Name'
                      id='outlined-search'
                      className='form-control'
                      required
                      fullWidth
                      onChange={handleChangeSalesMode}
                      placeholder='Enter Sales Mode Name'
                      color='primary'
                    />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' disabled={fetchingSubmit} type='submit' variant='contained'>
                  Submit
                </Button>
                <Button size='large' disabled={fetchingSubmit} color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [openModal, toggle, handleChangeSalesMode, fetchingSubmit, handleSubmit, onSubmit])

  return <>{renderMain}</>
}

export default ModalAddSalesMode
