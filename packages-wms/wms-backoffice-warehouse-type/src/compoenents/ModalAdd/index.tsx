/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import { Dialog, DialogContent, DialogTitle, TextField, Grid, Typography, DialogActions, Box } from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { get } from 'lodash'

/* Type Imports */
import type { IFormInput } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  isLoading: boolean
}

const ModalAdd: React.FC<IProps> = props => {
  const { openModal, toggle, setFormData, isLoading } = props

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
      warehousePersonaCode: '',
      warehousePersonaName: ''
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
              warehousePersonaCode: '',
              warehousePersonaName: ''
            })
          }
        }}
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Add Warehouse Type
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={12}>
                  <Controller
                    control={control}
                    name='warehousePersonaCode'
                    defaultValue=''
                    rules={{ required: 'This is required' }}
                    render={({ field: { onChange, ...rest } }) => (
                      <TextField
                        {...rest}
                        label='Warehouse Type Code'
                        fullWidth
                        placeholder='Enter Warehouse Type Code'
                        onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                        error={Boolean(errors.warehousePersonaCode)}
                        helperText={errors.warehousePersonaCode ? errors.warehousePersonaCode.message : ''}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    label='Warehouse Type Name'
                    id='outlined-search'
                    className='form-control'
                    fullWidth
                    placeholder='Enter Warehouse Type Name'
                    {...register('warehousePersonaName', {
                      required: 'This is required'
                    })}
                    helperText={get(errors, 'warehousePersonaName.message', undefined)}
                    error={get(errors, 'warehousePersonaName.message', '') === '' ? false : true}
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
