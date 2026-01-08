import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'

import { get } from 'lodash'
interface IFormInput {
  widgetId: number | null
  preferenceItems: any
  categoryGenerals: any
  maximalItem: number | null
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  optionsCategory: [key: string] | any
  setFormData: (_val: IFormInput) => void
}

export function ModalAddPreferencesPopUp(props: IProps) {
  const { openModal, toggle, options, setFormData, optionsCategory } = props

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      widgetId: null,
      preferenceItems: [],
      categoryGenerals: [],
      maximalItem: null
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        widgetId: null,
        preferenceItems: [],
        categoryGenerals: [],
        maximalItem: null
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
              Preferences
            </Typography>
            <Typography variant='body2'>Add preferences widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options || []}
                      multiple
                      defaultValue={[]}
                      onChange={(e, values) => setValue('preferenceItems', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Preferences Category'
                          label='Preferences Category'
                          size='small'
                          color='error'
                          error={get(errors, 'preferenceItems.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={optionsCategory}
                      multiple
                      defaultValue={[]}
                      onChange={(e, values) => setValue('categoryGenerals', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Category'
                          label='Category'
                          size='small'
                          color='error'
                          error={get(errors, 'categoryGenerals.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <TextField
                      size='small'
                      label='Image'
                      className='form-control'
                      placeholder='Enter Image'
                      fullWidth
                      sx={{ mb: 5, mt: 5 }}
                      {...register('preferenceItems', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'preferenceItems.message', '') === '' ? false : true}
                    />
                  </FormControl>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button color='primary' type='submit' variant='contained'>
                  Submit
                </Button>
                <Button onClick={toggle}>Cancel</Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, register, toggle, options, setValue])

  return renderMain
}

export default ModalAddPreferencesPopUp
