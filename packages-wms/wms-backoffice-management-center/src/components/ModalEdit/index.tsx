/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import { Dialog, DialogContent, DialogTitle, TextField, Grid, Typography, DialogActions, Box } from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'

/* Type Imports */
import type { IFormInput, IListManagementCenter } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  data: IListManagementCenter
  isLoading: boolean
}

export function ModalEdit(props: IProps) {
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
      managementCode: '',
      managementName: ''
    }
  })

  /* Effects */
  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      setValue('managementCode', data?.managementCode)
      setValue('managementName', data?.managementName)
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
              managementCode: '',
              managementName: ''
            })
          }
        }}
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Edit Management Center
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={12}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Management Code</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{data?.managementCode || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    label='Management Name'
                    id='outlined-search'
                    className='form-control'
                    fullWidth
                    placeholder='Enter Management Name'
                    {...register('managementName', {
                      required: 'This is required'
                    })}
                    error={get(errors, 'managementName.message', '') === '' ? false : true}
                    helperText={get(errors, 'managementName.message', undefined)}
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
