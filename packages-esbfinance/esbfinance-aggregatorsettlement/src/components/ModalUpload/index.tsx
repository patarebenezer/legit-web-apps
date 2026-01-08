import { useCallback, useEffect, useMemo } from 'react'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import {
  Autocomplete,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { Controller, useForm } from 'react-hook-form'

import { get } from 'lodash'
interface IFormInput {
  username: string
  userfullname: string
  useremail: string
  dept_code: string
  file: string
  aggregatortype: string
}

interface IProps {
  openModal: boolean
  isLoading: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
}

export function ModalUpload(props: IProps) {
  const { openModal, isLoading, toggle, setFormData } = props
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
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    const optionsAggregator = ['OVO', 'GOPAY', 'SHOPEEFOOD']

    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          {isLoading && (
            <div
              style={{
                position: 'fixed',
                top: '45%',
                left: '50%',
                zIndex: '1'
              }}
            >
              <CircularProgress />
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid>
              <DialogContent>
                <Typography variant='h5' gutterBottom>
                  Upload Aggregator Settlement
                </Typography>
                <Grid item xs={12} sx={{ marginTop: 5 }}>
                  <FormControl fullWidth sx={{ mb: 3 }}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={optionsAggregator}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('aggregatortype', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Select Aggregator'
                          size='small'
                          color='error'
                          error={get(errors, 'aggregatortype.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.aggregatortype && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.aggregatortype.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Controller
                      name='file'
                      control={control}
                      defaultValue=''
                      render={({ field }) => (
                        <input
                          style={{
                            border: '1px solid #ccc',
                            display: 'inline-block',
                            padding: '8px 12px',
                            cursor: 'pointer',
                            borderRadius: '8px'
                          }}
                          type='file'
                          onChange={e => {
                            field.onChange(e.target.files)
                          }}
                        />
                      )}
                    />
                    {errors.file && <FormHelperText sx={{ color: 'error.main' }}>{errors.file.message}</FormHelperText>}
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
  }, [control, errors, handleSubmit, onSubmit, openModal, register, toggle])

  return renderMain
}

export default ModalUpload
