import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
  Tooltip,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { IData, IPropsUpdateCustomerList } from 'src/types'
import { InfoRounded } from '@mui/icons-material'

interface IFormInput {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  dob: string | null
  gender: string | null
  isActive: boolean
  isBlocked?: boolean
  blockReason?: string | null
  tier: string | null
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  // options: [key: string];
  setFormData: (_val: IPropsUpdateCustomerList) => void
  data?: IData
}

const tierOptions = [
  { label: 'Basic', value: 'Basic' },
  { label: 'Silver', value: 'Silver' },
  { label: 'Gold', value: 'Gold' },
  { label: 'Platinum', value: 'Platinum' },
  { label: 'Classic', value: 'Classic' },
  { label: 'Diamond', value: 'Diamond' }
]

export function ModalUpdateMember(props: IProps) {
  const { openModal, toggle, setFormData, data } = props
  const [status, setStatus] = useState<string>('')

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsUpdateCustomerList>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('name', data?.name)
      setValue('mobilePhoneNumber', data?.mobilePhoneNumber)
      setValue('email', data?.email)
      setValue('dob', data?.dob)
      setValue('gender', data?.gender)
      setValue('isBlocked', data?.isBlocked)
      setValue('blockReason', data?.blockedReason)
      setStatus(data?.isBlocked === true ? 'Block' : 'Active')
      return
    }
  }, [data, setValue, openModal, reset])

  const onSubmit = useCallback(
    (data: IPropsUpdateCustomerList) => {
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
              Edit User Information
            </Typography>
            <Typography variant='body2'>Updating user details will receive a privacy audit..</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      disabled
                      fullWidth
                      className='form-control'
                      label='Member Code'
                      id='outlined-search'
                      defaultValue={data?.memberCode}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      id='date'
                      disabled
                      size='small'
                      label='Register At'
                      type='date'
                      fullWidth
                      defaultValue={data?.createdAt}
                      InputLabelProps={{
                        shrink: true
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Name'
                      fullWidth
                      InputLabelProps={{
                        shrink: true
                      }}
                      id='outlined-search'
                      defaultValue={data?.name}
                      placeholder='Enter Name'
                      {...register('name', {
                        required: 'This is required'
                      })}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Tooltip title='After change name, you will not be able to change it for 30 days'>
                              <IconButton>
                                <InfoRounded />
                              </IconButton>
                            </Tooltip>
                          </InputAdornment>
                        )
                      }}
                      color='error'
                      error={get(errors, 'name.message', '') === '' ? false : true}
                    />
                    {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    {/* <Autocomplete
                  disablePortal
                  id="combo-box-demo"
                  options={tierOptions || []}
                  defaultValue={
                    tierOptions &&
                    tierOptions[
                      tierOptions?.findIndex(
                        (x) => x === data?.tier,
                      ) ?? 0
                    ]
                  }
                  fullWidth
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      {...register('tier', {
                        required: 'This is required.',
                      })}
                      className="form-control"
                      placeholder="Choose Tier"
                      size="small"
                      label="Tier"
                      id="outlined-search"
                      color="error"
                      error={
                        get(errors, 'tier.message', '') === ''
                          ? false
                          : true
                      }
                    />
                  )}
                /> */}
                    {/* {errors.tier && (
                  <FormHelperText sx={{ color: 'error.main' }}>
                    {errors.tier.message}
                  </FormHelperText>
                )} */}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='No Handphone'
                      id='outlined-search'
                      fullWidth
                      defaultValue={data?.mobilePhoneNumber}
                      InputLabelProps={{
                        shrink: true
                      }}
                      placeholder='Enter No Handphone'
                      {...register('mobilePhoneNumber', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'mobilePhoneNumber.message', '') === '' ? false : true}
                    />
                    {errors.mobilePhoneNumber && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.mobilePhoneNumber.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      {...register('dob', {
                        required: 'This is required.'
                      })}
                      defaultValue={data?.dob}
                      id='date'
                      label='Date of Birth'
                      type='date'
                      size='small'
                      fullWidth
                      InputLabelProps={{
                        shrink: true
                      }}
                      color='error'
                      error={get(errors, 'dob.message', '') === '' ? false : true}
                    />
                    {errors.dob && <FormHelperText sx={{ color: 'error.main' }}>{errors.dob.message}</FormHelperText>}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Email'
                      fullWidth
                      id='outlined-search'
                      defaultValue={data?.email}
                      placeholder='Enter Email'
                      {...register('email', {
                        required: 'This is required',
                        minLength: 3
                      })}
                      InputLabelProps={{
                        shrink: true
                      }}
                      color='error'
                      error={get(errors, 'email.message', '') === '' ? false : true}
                    />
                    {errors.email && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>
                    )}
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <Typography variant='body2'>Gender</Typography>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={data?.gender}
                    >
                      <FormControlLabel
                        value={'M'}
                        control={
                          <Radio
                            {...register('gender', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Male'
                      />
                      <FormControlLabel
                        value={'F'}
                        control={
                          <Radio
                            {...register('gender', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Female'
                      />
                      <FormControlLabel
                        value={'-'}
                        control={
                          <Radio
                            {...register('gender', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Other'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={data?.isBlocked}
                    >
                      <FormControlLabel
                        value={false}
                        control={
                          <Radio
                            {...register('isBlocked', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatus('Active')
                            }}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={true}
                        control={
                          <Radio
                            {...register('isBlocked', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatus('Block')
                            }}
                          />
                        }
                        label='Block'
                      />
                    </RadioGroup>
                  </FormControl>
                  {status === 'Block' && (
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Reason'
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Reason'
                        {...register('blockReason', {})}
                      />
                    </Grid>
                  )}
                  <DialogActions sx={{ textAlign: 'center' }}>
                    <Button color='primary' type='submit' variant='contained'>
                      Submit
                    </Button>
                    <Button onClick={toggle}>Cancel</Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [errors, handleSubmit, onSubmit, openModal, register, toggle, data, status])

  return renderMain
}

export default ModalUpdateMember
