import { useCallback, useEffect, useMemo } from 'react'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'

import { get } from 'lodash'
interface IFormInput {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  file: string
  aggregatortype: string
  toleranceValue: number
  trans_dateFrom: string
  trans_dateTo: string
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
}

export function ModalAddBrand(props: IProps) {
  const { openModal, toggle, setFormData } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {}
  })

  useEffect(() => {
    if (openModal) {
      reset({})
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      data.username = userData.username
      data.userfullname = userData.userfullname
      data.useremail = userData.useremail
      data.dept_code = userData.dept_code
      data.trans_dateFrom = `${data.trans_dateFrom}T00:00:00.960Z`
      data.trans_dateTo = `${data.trans_dateTo}T23:59:00.960Z`
      data.toleranceValue = Number(data.toleranceValue)
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid>
              <DialogContent>
                <Typography variant='h5' gutterBottom>
                  Form Auto Matching
                </Typography>
                <Grid item xs={12} sx={{ marginTop: 5 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          id='date'
                          label='Trans From'
                          type='date'
                          size='small'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          {...register('trans_dateFrom', {
                            required: 'This is required'
                          })}
                          color='primary'
                          error={get(errors, 'trans_dateFrom.message', '') === '' ? false : true}
                        />
                        {errors.trans_dateFrom && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.trans_dateFrom.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={6}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          id='date'
                          label='Trans To'
                          type='date'
                          size='small'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          {...register('trans_dateTo', {
                            required: 'This is required'
                          })}
                          color='primary'
                          error={get(errors, 'trans_dateTo.message', '') === '' ? false : true}
                        />
                        {errors.trans_dateTo && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.trans_dateTo.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  </Grid>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Tolerance Value'
                      fullWidth
                      placeholder='Enter Tolerance Value'
                      {...register('toleranceValue', {
                        required: 'This is required'
                      })}
                      color='primary'
                      error={get(errors, 'toleranceValue.message', '') === '' ? false : true}
                    />
                    {errors.toleranceValue && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.toleranceValue.message}</FormHelperText>
                    )}
                  </FormControl>
                  <DialogActions sx={{ px: 2, pt: 12, pb: 0 }}>
                    <Button onClick={toggle}>Cancel</Button>
                    <Button type='submit'> Submit</Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, register, toggle])

  return renderMain
}

export default ModalAddBrand
