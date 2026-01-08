import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Box,
  Button
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'

interface IFormInput {
  category: string
  preferenceItem: string
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IFormInput) => void
  fetchingSubmit: any
}

export function ModalAddPreferences(props: IProps) {
  const { openModal, toggle, options, setFormData, fetchingSubmit } = props

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      category: '',
      preferenceItem: ''
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        category: '',
        preferenceItem: ''
      })
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Preferences
            </Typography>
            <Typography variant='body2'>Add category master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('category', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Select Category'
                          size='small'
                          label=' Category'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'category.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Preference Item'
                      label='Preference Item'
                      id='outlined-search'
                      {...register('preferenceItem', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'preferenceItem.message', '') === '' ? false : true}
                    />
                    {errors.preferenceItem && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.preferenceItem.message}</FormHelperText>
                    )}
                  </FormControl>
                  <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      <Button size='large' disabled={fetchingSubmit} type='submit' variant='contained'>
                        Add Preferences
                      </Button>
                      <Button
                        size='large'
                        disabled={fetchingSubmit}
                        color='secondary'
                        variant='outlined'
                        onClick={toggle}
                      >
                        Cancel
                      </Button>
                    </Box>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, options, fetchingSubmit, register, toggle])

  return renderMain
}

export default ModalAddPreferences
