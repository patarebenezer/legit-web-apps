import React, { useCallback, useEffect, useMemo, useState } from 'react'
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
  name: string
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData?: (_val: IFormInput) => void
  fetchingSubmit?: any
}

export function ModalAddMenuTag(props: IProps) {
  const { openModal, toggle, fetchingSubmit, setFormData } = props
  const [error, setError] = useState('')
  const [isSubmit, setisSubmit] = useState(false)

  const { handleSubmit, reset, setValue } = useForm<IFormInput>({
    defaultValues: {
      name: ''
    }
  })

  const handleChangeMenuTag = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const input = event.target.value

      if (!/^[a-zA-Z0-9 ]*$/.test(input)) {
        setError('Menu tag should not contain any symbol.')
        setisSubmit(false)
      } else {
        setError('')
        setisSubmit(true)
        setValue('name', event.target.value)
      }
    },
    [setValue]
  )

  useEffect(() => {
    if (openModal) {
      reset({
        name: ''
      })
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      if (isSubmit) {
        if (setFormData) {
          setFormData(data)
        }
      }
    },
    [isSubmit, setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Menu Tag
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      label='Menu Tag'
                      id='outlined-search'
                      className='form-control'
                      required
                      fullWidth
                      onChange={handleChangeMenuTag}
                      placeholder='Enter Menu Tag'
                      color='primary'
                      error={error !== ''}
                      helperText={error}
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
  }, [openModal, toggle, handleSubmit, onSubmit, handleChangeMenuTag, error, fetchingSubmit])

  return <>{renderMain}</>
}

export default ModalAddMenuTag
