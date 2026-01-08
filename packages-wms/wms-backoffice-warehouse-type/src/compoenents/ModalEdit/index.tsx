/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Dialog, DialogContent, DialogTitle, TextField, Grid, Typography, DialogActions, Box } from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'

/* Type Imports */
import type { IFormInput, IListWarehousePersona } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  data: IListWarehousePersona
  isLoading: boolean
}

const ModalEdit: React.FC<IProps> = props => {
  const { openModal, toggle, setFormData, data, isLoading } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      warehousePersonaCode: '',
      warehousePersonaName: ''
    }
  })

  /* Effects */
  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      setValue('warehousePersonaCode', data?.warehousePersonaCode)
      setValue('warehousePersonaName', data?.warehousePersonaName)
    }
  }, [data, openModal, setValue])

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
            Edit Warehouse Type
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={12}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Warehouse Type Code</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{data?.warehousePersonaCode || '-'}</Typography>
                  </Box>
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
                    error={get(errors, 'warehousePersonaName.message', '') === '' ? false : true}
                    helperText={get(errors, 'warehousePersonaName.message', undefined)}
                    InputLabelProps={{ shrink: true }}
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

export default ModalEdit
