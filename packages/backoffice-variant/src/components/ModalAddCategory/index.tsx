import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'

interface IFormInput {
  variantCatName: string
  isActive: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  fetchingSubmit: any
}

export function ModalAddCategory(props: IProps) {
  const { openModal, toggle, setFormData, fetchingSubmit } = props

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      variantCatName: '',
      isActive: true
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        variantCatName: '',
        isActive: true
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
              Add Category
            </Typography>
            <Typography variant='body2'>Add category variant.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      id='outlined-search'
                      label='Variant Category Name'
                      placeholder='Enter Variant Category Name'
                      {...register('variantCatName', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'variantCatName.message', '') === '' ? false : true}
                    />
                    {errors.variantCatName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantCatName.message}</FormHelperText>
                    )}
                  </FormControl>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' type='submit' disabled={fetchingSubmit} variant='contained'>
                  Add Category Variant
                </Button>
                <Button size='large' color='secondary' variant='outlined' onClick={toggle} disabled={fetchingSubmit}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, register, fetchingSubmit, toggle])

  return renderMain
}

export default ModalAddCategory
