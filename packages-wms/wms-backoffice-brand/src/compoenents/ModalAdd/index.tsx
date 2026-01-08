/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Box,
  Autocomplete
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { get } from 'lodash'

/* Type Imports */
import type { IFormInput, IListSite } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  isLoading: boolean
  optionSites: IListSite[]
  onSearchSite: (search: string) => void
}

const ModalAdd: React.FC<IProps> = props => {
  const { openModal, toggle, setFormData, isLoading, optionSites, onSearchSite } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      brandCode: '',
      brandName: '',
      sites: null
    }
  })

  /* Functions */
  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  return (
    <>
      <Dialog
        open={openModal}
        onClose={toggle}
        aria-labelledby='alert-dialog-slide-title'
        fullWidth
        TransitionProps={{
          onExited: () => {
            setIsClosingModal(false)
            reset({
              brandCode: '',
              brandName: '',
              sites: null
            })
          }
        }}
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Add Brand
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={12}>
                  <Controller
                    control={control}
                    name='brandCode'
                    defaultValue=''
                    rules={{ required: 'This is required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        label='Brand Code'
                        fullWidth
                        placeholder='Enter Brand Code'
                        onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                        error={Boolean(errors.brandCode)}
                        helperText={errors.brandCode ? errors.brandCode.message : ''}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    label='Brand Name'
                    id='outlined-search'
                    className='form-control'
                    fullWidth
                    placeholder='Enter Brand Name'
                    {...register('brandName', {
                      required: 'This is required'
                    })}
                    helperText={get(errors, 'brandName.message', undefined)}
                    error={get(errors, 'brandName.message', '') === '' ? false : true}
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Controller
                    control={control}
                    name='sites'
                    rules={{ required: true }}
                    defaultValue={null}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={optionSites ?? []}
                        getOptionLabel={(option: IListSite) => `${option.sitesCode} - ${option.sitesName}` || ''}
                        isOptionEqualToValue={(option, value) => option.sitesId == value.sitesId}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Site Code'
                            onChange={e => onSearchSite(e.target.value)}
                            onBlur={() => onSearchSite('')}
                            error={Boolean(errors?.sites)}
                            helperText={errors?.sites ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <LoadingButton
                size='large'
                color='secondary'
                variant='outlined'
                loading={isClosingModal}
                onClick={() => {
                  toggle?.()
                  setIsClosingModal(true)
                }}
              >
                Cancel
              </LoadingButton>
              <LoadingButton size='large' type='submit' variant='contained' loading={isLoading}>
                Submit
              </LoadingButton>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalAdd
