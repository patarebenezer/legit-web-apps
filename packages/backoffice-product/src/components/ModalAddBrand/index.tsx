import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'

interface IFormInput {
  group: string
  brandName: string
  brandLogo: string
  status: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IFormInput) => void
}

export function ModalAddBrand(props: IProps) {
  const { openModal, toggle, options, setFormData } = props

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      group: '',
      brandName: '',
      brandLogo: '',
      status: true
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        group: '',
        brandName: '',
        brandLogo: '',
        status: true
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
              Add Brand
            </Typography>
            <Typography variant='body2'>Add brand product.</Typography>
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
                      sx={{ width: 300 }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('group', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Group Brand'
                          size='small'
                          label='Group'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'group.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.group && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.group.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Brand Name'
                      id='outlined-search'
                      placeholder='Enter Brand Name'
                      {...register('brandName', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'brandName.message', '') === '' ? false : true}
                    />
                    {errors.brandName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.brandName.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Brand Logo'
                      id='outlined-search'
                      placeholder='URL Brand Logo'
                      color='error'
                      error={get(errors, 'brandLogo.message', '') === '' ? false : true}
                      {...register('brandLogo', {
                        required: 'This is required'
                      })}
                    />
                    {errors.brandLogo && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.brandLogo.message}</FormHelperText>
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
                            {...register('status', {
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
                            {...register('status', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                  <DialogActions>
                    <Button onClick={toggle}>Cancel</Button>
                    <Button type='submit'> Add Brand</Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, options, register, toggle])

  return renderMain
}

export default ModalAddBrand
