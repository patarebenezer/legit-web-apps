import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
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
import { isEmpty } from 'lodash'
import { IData, IPropsUpdateSalesMode } from '../../types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IPropsUpdateSalesMode) => void
  data?: IData
  fetchingEdit: any
}

export function ModalEditSalesMode(props: IProps) {
  const { openModal, toggle, setFormData, fetchingEdit, data } = props

  const { handleSubmit, reset, setValue } = useForm<IPropsUpdateSalesMode>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //set data in useForm
      reset({
        salesModeId: data.salesModeId,
        salesModeName: data?.salesModeName,
        isActive: data?.isActive ?? false
      })
      return
    }
  }, [data, openModal, reset, setValue])

  const handleChangeSalesModeName = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setValue('salesModeName', event.target.value)
    },
    [setValue]
  )

  const handleSelectActive = useCallback(() => {
    setValue('isActive', true)
  }, [setValue])

  const handleSelectInActive = useCallback(() => {
    setValue('isActive', false)
  }, [setValue])

  const onSubmit = useCallback(
    (data: IPropsUpdateSalesMode) => {
      const temp = {
        salesModeId: data.salesModeId,
        salesModeName: data.salesModeName,
        isActive: data.isActive
      }
      setFormData(temp)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              View Sales Mode
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      label='Sales Mode Name'
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.salesModeName}
                      required
                      fullWidth
                      onChange={handleChangeSalesModeName}
                      placeholder='Enter Sales Mode Name'
                      color='primary'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={data?.isActive ?? false}
                    >
                      <FormControlLabel value={true} control={<Radio onChange={handleSelectActive} />} label='Active' />
                      <FormControlLabel
                        value={false}
                        control={<Radio onChange={handleSelectInActive} />}
                        label='InActive'
                      />
                    </RadioGroup>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Created By'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.createdBy}
                      fullWidth
                      color='primary'
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Created At'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.createdAt?.replace('T', ' ').slice(0, 19)}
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
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label='Updated At'
                      disabled
                      id='outlined-search'
                      className='form-control'
                      defaultValue={data?.updatedAt ? data?.updatedAt?.replace('T', ' ').slice(0, 19) : '-'}
                      fullWidth
                      color='primary'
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
                <Button size='large' disabled={fetchingEdit} color='secondary' variant='outlined' onClick={toggle}>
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
    toggle,
    handleSubmit,
    onSubmit,
    data?.salesModeName,
    data?.isActive,
    data?.createdBy,
    data?.createdAt,
    data?.updatedBy,
    data?.updatedAt,
    handleChangeSalesModeName,
    handleSelectActive,
    handleSelectInActive,
    fetchingEdit
  ])

  return renderMain
}

export default ModalEditSalesMode
