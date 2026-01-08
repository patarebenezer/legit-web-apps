import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { Dropzone } from '../index'
import { get } from 'lodash'
interface IFormInput {
  group: string
  brandName: string
  brandLogo: string
  isActive: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IFormInput) => void
  setLinkImage: any
  linkImage: any
  fetchingSubmit: any
}

export function ModalAddBrand(props: IProps) {
  const { openModal, toggle, options, setFormData, fetchingSubmit, linkImage, setLinkImage } = props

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
      isActive: true
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        group: '',
        brandName: '',
        brandLogo: '',
        isActive: true
      })
      setLinkImage(null)
    }
  }, [openModal, reset, setLinkImage])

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
            <Typography variant='body2'>Add brand master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Brand Name'
                      id='outlined-search'
                      fullWidth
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
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options}
                      fullWidth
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
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Brand Logo</Typography>
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' type='submit' disabled={fetchingSubmit} variant='contained'>
                  Submit
                </Button>
                <Button size='large' color='secondary' variant='outlined' disabled={fetchingSubmit} onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, options, register, toggle, fetchingSubmit, linkImage, setLinkImage])

  return renderMain
}

export default ModalAddBrand
