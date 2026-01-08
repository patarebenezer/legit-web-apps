import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormHelperText,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box,
  Autocomplete
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
interface IFormInput {
  categoryGeneral: string
  groupCategory: string
  isActive: boolean
}
interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  options: [key: string]
  fetchingSubmit: any
}

export function ModalAddCategory(props: IProps) {
  const { openModal, toggle, setFormData, options, fetchingSubmit } = props
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      categoryGeneral: '',
      isActive: true
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        categoryGeneral: '',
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
            <Typography variant='body2'>Add category master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      freeSolo
                      id='combo-box-demo'
                      options={options || []}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('groupCategory', {})}
                          className='form-control'
                          placeholder='Choose Group Category'
                          size='small'
                          label='Group Category'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'groupCategory.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.groupCategory && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.groupCategory.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      label='Menu Category (General)'
                      id='outlined-search'
                      className='form-control'
                      fullWidth
                      placeholder='Enter Variant Menu Category (General)'
                      {...register('categoryGeneral', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'categoryGeneral.message', '') === '' ? false : true}
                    />
                    {errors.categoryGeneral && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.categoryGeneral.message}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' type='submit' disabled={fetchingSubmit} variant='contained'>
                  Add Category
                </Button>
                <Button size='large' color='secondary' disabled={fetchingSubmit} variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, register, toggle, options, fetchingSubmit])

  return renderMain
}

export default ModalAddCategory
