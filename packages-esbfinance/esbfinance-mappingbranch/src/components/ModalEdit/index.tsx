import { useCallback, useEffect, useMemo } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  Switch,
  TextField,
  Typography
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import { useForm } from 'react-hook-form'
interface IFormInput {
  id: number
  branch_from_esb: string
  grab_name: string
  gobiz_name: string
  shopee_name: string
  status: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  data?: any
}

export function ModalAdd(props: IProps) {
  const { openModal, toggle, setFormData, data } = props
  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {}
  })

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      setValue('id', data.id)
      setValue('branch_from_esb', data.branch_from_esb)
      setValue('grab_name', data.grab_name)
      setValue('gobiz_name', data.gobiz_name)
      setValue('shopee_name', data.shopee_name)
      setValue('status', data.status)
      return
    }
  }, [data, openModal, reset, setValue])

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
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid>
              <DialogContent>
                <Typography variant='h5' gutterBottom>
                  Form Add Mapping Branch
                </Typography>
                <Grid item xs={12} sx={{ marginTop: 5 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          label='Branch ESB'
                          type='text'
                          size='small'
                          fullWidth
                          placeholder='Branch ESB'
                          color='primary'
                          {...register('branch_from_esb', {
                            required: 'This is required'
                          })}
                          error={get(errors, 'branch_from_esb.message', '') === '' ? false : true}
                        />
                        {errors.branch_from_esb && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.branch_from_esb.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          label='Grab Name'
                          type='text'
                          size='small'
                          fullWidth
                          placeholder='Grab Name'
                          color='primary'
                          {...register('grab_name', {
                            required: 'This is required'
                          })}
                          error={get(errors, 'grab_name.message', '') === '' ? false : true}
                        />
                        {errors.grab_name && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.grab_name.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          label='Gobiz Name'
                          type='text'
                          size='small'
                          fullWidth
                          placeholder='Gobiz Name'
                          color='primary'
                          {...register('gobiz_name', {
                            required: 'This is required'
                          })}
                          error={get(errors, 'gobiz_name.message', '') === '' ? false : true}
                        />
                        {errors.gobiz_name && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.gobiz_name.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <TextField
                          label='Shopee Name'
                          type='text'
                          size='small'
                          fullWidth
                          placeholder='Shopee Name'
                          color='primary'
                          {...register('shopee_name', {
                            required: 'This is required'
                          })}
                          error={get(errors, 'shopee_name.message', '') === '' ? false : true}
                        />
                        {errors.shopee_name && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.shopee_name.message}</FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <FormControl fullWidth sx={{ mb: 3 }}>
                        <Grid container alignItems='center' sx={{ ml: 2 }}>
                          <Grid item>
                            <div>Status</div>
                          </Grid>
                          <Grid item>
                            <Switch defaultChecked={data?.status} {...register('status')} />
                          </Grid>
                        </Grid>
                      </FormControl>
                    </Grid>
                  </Grid>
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

export default ModalAdd
