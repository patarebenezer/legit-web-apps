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
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'

interface optionsType {
  level: number | null
  minFrequency: number | null
  minSpending: number | null
  id: string
  specialTier: boolean
  tierName: string
  urlImage: string | null
}
interface IProps {
  openModal: boolean
  toggle?: () => void
  options: optionsType[]
  setFormData: (_val: IPropsUpdateCustomerList) => void
  data?: IData
  fetchingEdit: any
}

enum UserStatus {
  active = 'ACTIVE',
  block = 'BLOCK',
  suspend = 'SUSPEND'
}

type TEditForm = IPropsUpdateCustomerList & {
  blockedReason?: string | null
  suspendReason?: string | null
}

export function ModalUpdateMember(props: IProps) {
  const { openModal, toggle, setFormData, data, options, fetchingEdit } = props
  const [status, setStatus] = useState<UserStatus>(UserStatus.active)
  const style = {
    '& .MuiInputBase-input.Mui-disabled': {
      WebkitTextFillColor: '#9A9CB2'
    },
    '& .MuiFormLabel-root.Mui-disabled': {
      color: '#9A9CB2'
    },
    '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
      opacity: '0.70'
    },
    '&, &.Mui-checked': {
      color: '#9A9CB2'
    }
  }
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<TEditForm>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('name', data?.name)
      setValue('mobilePhoneNumber', data?.mobilePhoneNumber)
      setValue('email', data?.email)
      setValue('emailFacebook', data?.emailFacebook)
      setValue('dob', data?.dob)
      setValue('gender', data?.gender)
      setValue('tierId', data?.tier)
      setValue('isBlocked', data?.isBlocked)
      setValue('isSuspend', data?.isSuspend)

      if (data?.isBlocked) {
        setValue('reason', data?.blockedReason)
        setValue('blockedReason', data?.blockedReason)
      } else if (data?.isSuspend) {
        setValue('reason', data?.suspendReason)
        setValue('suspendReason', data?.suspendReason)
      }

      setStatus(data?.isBlocked ? UserStatus.block : data?.isSuspend ? UserStatus.suspend : UserStatus.active)
      return
    }
  }, [data, setValue, openModal, reset])

  const onSubmit = useCallback(
    (data: TEditForm) => {
      const { suspendReason, blockedReason, ...requiredField } = data

      const payload = {
        ...requiredField,
        isBlocked: status === UserStatus.active ? false : status === UserStatus.suspend ? false : true,
        isSuspend: status === UserStatus.active ? false : status === UserStatus.block ? false : true,
        reason: status === UserStatus.suspend ? suspendReason : UserStatus.block ? blockedReason : null
      }

      if (status === UserStatus.suspend) {
        reset({ blockedReason: '' })
      } else if (status === UserStatus.block) {
        reset({ suspendReason: '' })
      } else {
        reset({ blockedReason: '', suspendReason: '' })
      }

      setFormData(payload)
    },
    [setFormData, status, reset]
  )

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.tierName
  })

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
                      sx={style}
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
                      sx={style}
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
                      disabled={data?.canUpdateName === false}
                      InputLabelProps={{
                        shrink: true
                      }}
                      sx={style}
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
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options || []}
                      filterOptions={filterOptions}
                      defaultValue={options && options[options?.findIndex(x => x?.tierName === data?.tier) ?? 0]}
                      fullWidth
                      getOptionLabel={(options: any) => options.tierName}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('tierId', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Tier'
                          size='small'
                          label='Tier'
                          InputLabelProps={{
                            shrink: true
                          }}
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'tierId.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.tierId && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.tierId.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='No Handphone'
                      id='outlined-search'
                      fullWidth
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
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
                      {...register('dob', {})}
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
                      {...register('email', {})}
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
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Email Facebook'
                      fullWidth
                      id='outlined-search'
                      defaultValue={data?.emailFacebook}
                      placeholder='Enter Email Facebook'
                      {...register('emailFacebook', {})}
                      InputLabelProps={{
                        shrink: true
                      }}
                      color='error'
                      error={get(errors, 'emailFacebook.message', '') === '' ? false : true}
                    />
                    {errors.emailFacebook && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.emailFacebook.message}</FormHelperText>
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
                      <FormControlLabel value={'M'} control={<Radio {...register('gender', {})} />} label='Male' />
                      <FormControlLabel value={'F'} control={<Radio {...register('gender', {})} />} label='Female' />
                      <FormControlLabel value={'-'} control={<Radio {...register('gender', {})} />} label='Other' />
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
                      value={status}
                    >
                      <FormControlLabel
                        value={UserStatus.active}
                        control={
                          <Radio
                            {...register('isBlocked', {})}
                            onChange={() => {
                              setStatus(UserStatus.active)
                            }}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={UserStatus.block}
                        control={
                          <Radio
                            {...register('isBlocked', {})}
                            onChange={() => {
                              setStatus(UserStatus.block)
                            }}
                          />
                        }
                        label='Block Coin Use'
                      />

                      <FormControlLabel
                        value={UserStatus.suspend}
                        control={
                          <Radio
                            {...register('isSuspend', {})}
                            onChange={() => {
                              setStatus(UserStatus.suspend)
                            }}
                          />
                        }
                        label='Suspend'
                      />
                    </RadioGroup>
                  </FormControl>
                  {status === UserStatus.block && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Block Reason'
                        fullWidth
                        id='outlined-search'
                        placeholder='Insert block coin use reason'
                        {...register('blockedReason', {
                          required: status === UserStatus.block
                        })}
                        color='error'
                        error={get(errors, 'blockedReason.message', '') === '' ? false : true}
                      />
                      {errors.blockedReason && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.blockedReason.message}</FormHelperText>
                      )}
                    </Grid>
                  )}

                  {status === UserStatus.suspend && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Suspension Reason'
                        fullWidth
                        id='outlined-search'
                        placeholder='Insert suspension reason'
                        {...register('suspendReason', {
                          required: status === UserStatus.suspend
                        })}
                        color='error'
                        error={get(errors, 'suspendReason.message', '') === '' ? false : true}
                      />
                      {errors.suspendReason && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.suspendReason.message}</FormHelperText>
                      )}
                    </Grid>
                  )}

                  <DialogActions sx={{ textAlign: 'center' }}>
                    <Button color='primary' type='submit' disabled={fetchingEdit} variant='contained'>
                      Submit
                    </Button>
                    <Button onClick={toggle} disabled={fetchingEdit}>
                      Cancel
                    </Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [
    errors,
    handleSubmit,
    onSubmit,
    openModal,
    register,
    toggle,
    fetchingEdit,
    data,
    status,
    options,
    filterOptions,
    style
  ])

  return renderMain
}

export default ModalUpdateMember
