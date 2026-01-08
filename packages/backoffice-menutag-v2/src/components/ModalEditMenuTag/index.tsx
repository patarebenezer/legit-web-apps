import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { isEmpty } from 'lodash'

interface IProps {
  openModal: boolean
  toggle?: any
  setFormData: (_val: any) => void
  data?: any
  fetchingEdit: any
}

export function ModalEditSalesMode(props: IProps) {
  const { openModal, toggle, setFormData, fetchingEdit, data } = props
  const [error, setError] = useState('')
  const [isSubmit, setisSubmit] = useState(true)

  const { handleSubmit, reset, setValue } = useForm<any>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //set data in useForm
      reset({
        name: data.name
      })
      return
    }
  }, [data, openModal, reset, setValue])

  const handleChangeMenuTagName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const input = event.target.value

      if (!/^[a-zA-Z0-9 ]*$/.test(input)) {
        setError('Menu tag should not contain any symbol.')
        setisSubmit(false)
      } else {
        setError('')
        setisSubmit(true)
        setValue('name', event.target.value)
      }
    },
    [setValue]
  )

  const handleClose = useCallback(() => {
    setError('')
    setisSubmit(false)
    toggle()
  }, [toggle])

  const onSubmit = useCallback(
    (val: any) => {
      if (isSubmit) {
        const temp = {
          name: val.name
        }
        setFormData(temp)
      }
    },
    [isSubmit, setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={handleClose} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              View Menu Tag
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      label='Menu Tag'
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.name}
                      required
                      fullWidth
                      onChange={handleChangeMenuTagName}
                      placeholder='Enter Menu Tag'
                      color='primary'
                      error={error !== ''}
                      helperText={error}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Created By'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.createdBy ?? '-'}
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Created Date'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.createdAt?.replace('T', ' ').slice(0, 19) ?? '-'}
                      fullWidth
                      color='primary'
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Updated By'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.updatedBy ?? '-'}
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Updated Date'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.updatedAt ?? '-'}
                      fullWidth
                      color='primary'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' disabled={fetchingEdit} type='submit' variant='contained'>
                  Save Changes
                </Button>
                <Button size='large' disabled={fetchingEdit} color='secondary' variant='outlined' onClick={handleClose}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    openModal,
    handleClose,
    handleSubmit,
    onSubmit,
    data?.name,
    data?.createdBy,
    data?.createdAt,
    data?.updatedBy,
    data?.updatedAt,
    handleChangeMenuTagName,
    error,
    fetchingEdit
  ])

  return renderMain
}

export default ModalEditSalesMode
