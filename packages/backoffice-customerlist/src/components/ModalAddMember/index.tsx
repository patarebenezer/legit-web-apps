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
  InputAdornment,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { get } from 'lodash'
interface IFormInput {
  name: string | null
  mobilePhoneNumber: string | null
  email: string | null
  emailFacebook: string | null
  dob: string | null
  gender: string | null
  isActive: boolean
  isBlocked?: boolean | null
  reason?: string | null
  tierId: string | null
}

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
  setFormData: (_val: IFormInput) => void
  fetchingSubmit: any
}

export function ModalAddMember(props: IProps) {
  const { openModal, toggle, setFormData, options, fetchingSubmit } = props
  const [status, setStatus] = useState<string>('')

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      name: '',
      mobilePhoneNumber: '',
      email: '',
      dob: '',
      gender: '',
      isActive: true,
      isBlocked: null,
      reason: ''
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        name: '',
        mobilePhoneNumber: '',
        email: '',
        dob: '',
        gender: '',
        isActive: true,
        isBlocked: null,
        reason: '',
        tierId: ''
      })
    }
  }, [openModal, reset])

  useEffect(() => {
    if (openModal) {
      const vartier = options?.find((x: any) => x?.level === 1)
      setValue('tierId', vartier?.tierName ?? '')
    }
  }, [setValue, openModal, reset, options])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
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
              Add Member
            </Typography>
            <Typography variant='body2'>Add member customer.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Name'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Name'
                      {...register('name', {
                        required: 'This is required'
                      })}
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
                      defaultValue={options && options[options?.findIndex(x => x?.level === 1) ?? 0]}
                      getOptionLabel={(options: any) => options.tierName}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('tierId', {})}
                          className='form-control'
                          placeholder='Choose Tier'
                          size='small'
                          label='Tier'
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
                      placeholder='Enter No Handphone'
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>+62</InputAdornment>
                      }}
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
                      id='date'
                      label='Date of Birth'
                      type='date'
                      size='small'
                      fullWidth
                      defaultValue='2017-05-24'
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
                      placeholder='Enter Email'
                      {...register('email', {})}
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
                      placeholder='Enter Email Facebook'
                      {...register('emailFacebook', {})}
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
                    >
                      <FormControlLabel value={'M'} control={<Radio {...register('gender', {})} />} label='Male' />
                      <FormControlLabel value={'F'} control={<Radio {...register('gender', {})} />} label='Female' />
                      <FormControlLabel value={'-'} control={<Radio {...register('gender', {})} />} label='Other' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <DialogActions sx={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
                    <Button color='primary' type='submit' disabled={fetchingSubmit} variant='contained'>
                      Submit
                    </Button>
                    <Button onClick={toggle} disabled={fetchingSubmit}>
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
  }, [errors, handleSubmit, onSubmit, openModal, register, fetchingSubmit, toggle, filterOptions, options])

  return renderMain
}

export default ModalAddMember
