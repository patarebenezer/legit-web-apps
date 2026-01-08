import React, { useMemo, useEffect, useCallback, useState, useContext } from 'react'
import {
  Switch,
  Box,
  TextField,
  FormControlLabel,
  Checkbox,
  Typography,
  DialogActions,
  Button,
  Card,
  CardHeader,
  CardContent
} from '@mui/material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import { useGetBussinessHours, useUpdateBussinessHours } from '../hooks'
import { isEmpty, get } from 'lodash'
import { useForm } from 'react-hook-form'
import { IDataBussinessHours, IPropsUpdateBussinessHours } from 'src/types'
import * as Utils from '@backoffice/utils'
import LinearProgress from '@mui/material/LinearProgress'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  outletID: number
}

export function EditBussinessHour(props: IProps) {
  const { outletID } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateBussinessHours()
  const { data: dataBussinessHours, refetch } = useGetBussinessHours({
    outletId: outletID
  })
  const [mondayOpen, setMondayOpen] = useState<boolean>(true)
  const [mondayOpen24H, setMondayOpen24H] = useState<boolean>(false)
  const [tuesdayOpen, setTuesdayOpen] = useState<boolean>(true)
  const [tuesdayOpen24H, setTuesdayOpen24H] = useState<boolean>(false)
  const [wednesdayOpen, setWednesdayOpen] = useState<boolean>(true)
  const [wednesdayOpen24H, setWednesdayOpen24H] = useState<boolean>(false)
  const [thursdayOpen, setThursdayOpen] = useState<boolean>(true)
  const [thursdayOpen24H, setThursdayOpen24H] = useState<boolean>(false)
  const [fridayOpen, setFridayOpen] = useState<boolean>(true)
  const [fridayOpen24H, setFridayOpen24H] = useState<boolean>(false)
  const [saturdayOpen, setSaturdayOpen] = useState<boolean>(true)
  const [saturdayOpen24H, setSaturdayOpen24H] = useState<boolean>(false)
  const [sundayOpen, setSundayOpen] = useState<boolean>(true)
  const [sundayOpen24H, setSundayOpen24H] = useState<boolean>(false)
  const ability = useContext(AbilityContext)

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
    },
    '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
      WebkitTextFillColor: '#9A9CB2',
      color: '#9A9CB2'
    }
  }

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IDataBussinessHours>()

  useEffect(() => {
    if (!isEmpty(dataBussinessHours)) {
      //show data in form
      setValue('mondayFrom', dataBussinessHours?.data?.mondayFrom)
      setValue('mondayTo', dataBussinessHours?.data?.mondayTo)
      setMondayOpen(
        dataBussinessHours?.data?.mondayFrom === '00:00' && dataBussinessHours?.data?.mondayTo === '00:00'
          ? false
          : true
      )
      setMondayOpen24H(
        dataBussinessHours?.data?.mondayFrom === '00:00' && dataBussinessHours?.data?.mondayTo === '23:59'
          ? true
          : false
      )
      setValue('tuesdayFrom', dataBussinessHours?.data?.tuesdayFrom)
      setValue('tuesdayTo', dataBussinessHours?.data?.tuesdayTo)
      setTuesdayOpen(
        dataBussinessHours?.data?.tuesdayFrom === '00:00' && dataBussinessHours?.data?.tuesdayTo === '00:00'
          ? false
          : true
      )
      setTuesdayOpen24H(
        dataBussinessHours?.data?.tuesdayFrom === '00:00' && dataBussinessHours?.data?.tuesdayTo === '23:59'
          ? true
          : false
      )
      setValue('wednesdayFrom', dataBussinessHours?.data?.wednesdayFrom)
      setValue('wednesdayTo', dataBussinessHours?.data?.wednesdayTo)
      setWednesdayOpen(
        dataBussinessHours?.data?.wednesdayFrom === '00:00' && dataBussinessHours?.data?.wednesdayTo === '00:00'
          ? false
          : true
      )
      setWednesdayOpen24H(
        dataBussinessHours?.data?.wednesdayFrom === '00:00' && dataBussinessHours?.data?.wednesdayTo === '23:59'
          ? true
          : false
      )
      setValue('thursdayFrom', dataBussinessHours?.data?.thursdayFrom)
      setValue('thursdayTo', dataBussinessHours?.data?.thursdayTo)
      setThursdayOpen(
        dataBussinessHours?.data?.thursdayFrom === '00:00' && dataBussinessHours?.data?.thursdayTo === '00:00'
          ? false
          : true
      )
      setThursdayOpen24H(
        dataBussinessHours?.data?.thursdayFrom === '00:00' && dataBussinessHours?.data?.thursdayTo === '23:59'
          ? true
          : false
      )
      setValue('fridayFrom', dataBussinessHours?.data?.fridayFrom)
      setValue('fridayTo', dataBussinessHours?.data?.fridayTo)
      setFridayOpen(
        dataBussinessHours?.data?.fridayFrom === '00:00' && dataBussinessHours?.data?.fridayTo === '00:00'
          ? false
          : true
      )
      setFridayOpen24H(
        dataBussinessHours?.data?.fridayFrom === '00:00' && dataBussinessHours?.data?.fridayTo === '23:59'
          ? true
          : false
      )
      setValue('saturdayFrom', dataBussinessHours?.data?.saturdayFrom)
      setValue('saturdayTo', dataBussinessHours?.data?.saturdayTo)
      setSaturdayOpen(
        dataBussinessHours?.data?.saturdayFrom === '00:00' && dataBussinessHours?.data?.saturdayTo === '00:00'
          ? false
          : true
      )
      setSaturdayOpen24H(
        dataBussinessHours?.data?.saturdayFrom === '00:00' && dataBussinessHours?.data?.saturdayTo === '23:59'
          ? true
          : false
      )
      setValue('sundayFrom', dataBussinessHours?.data?.sundayFrom)
      setValue('sundayTo', dataBussinessHours?.data?.sundayTo)
      setSundayOpen(
        dataBussinessHours?.data?.sundayFrom === '00:00' && dataBussinessHours?.data?.sundayTo === '00:00'
          ? false
          : true
      )
      setSundayOpen24H(
        dataBussinessHours?.data?.sundayFrom === '00:00' && dataBussinessHours?.data?.sundayTo === '23:59'
          ? true
          : false
      )
    }
  }, [dataBussinessHours?.data, setValue])

  const onSubmit = useCallback(
    (val: IPropsUpdateBussinessHours) => {
      try {
        mutationUpdate.mutate(
          {
            sundayFrom: val.sundayFrom,
            mondayFrom: val.mondayFrom,
            tuesdayFrom: val.tuesdayFrom,
            wednesdayFrom: val.wednesdayFrom,
            thursdayFrom: val.thursdayFrom,
            fridayFrom: val.fridayFrom,
            saturdayFrom: val.saturdayFrom,
            sundayTo: val.sundayTo,
            mondayTo: val.mondayTo,
            tuesdayTo: val.tuesdayTo,
            wednesdayTo: val.wednesdayTo,
            thursdayTo: val.thursdayTo,
            fridayTo: val.fridayTo,
            saturdayTo: val.saturdayTo,
            outletId: Number(outletID)
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/outlets`)
                reset({
                  sundayFrom: '',
                  mondayFrom: '',
                  tuesdayFrom: '',
                  wednesdayFrom: '',
                  thursdayFrom: '',
                  fridayFrom: '',
                  saturdayFrom: '',
                  sundayTo: '',
                  mondayTo: '',
                  tuesdayTo: '',
                  wednesdayTo: '',
                  thursdayTo: '',
                  fridayTo: '',
                  saturdayTo: '',
                  outletId: 0
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Bussiness Hours'
                  })
                )
                refetch()
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [mutationUpdate, outletID, router, reset, dispatch, refetch]
  )

  const RenderMain = useMemo(() => {
    if (dataBussinessHours?.data?.sundayTo === undefined) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <>
          <Card>
            <CardHeader title='Detail Information Outlet Bussiness Hours' titleTypographyProps={{ variant: 'h6' }} />
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className='demo-space-x' autoComplete='off'>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        checked={mondayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        onChange={() => {
                          setMondayOpen(!mondayOpen)
                          if (mondayOpen === true) {
                            setValue('mondayFrom', '00:00')
                            setValue('mondayTo', '00:00')
                          } else {
                            setValue('mondayFrom', '08:00')
                            setValue('mondayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Monday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='mt-2 form-control'
                    placeholder='Enter Open At'
                    {...register('mondayFrom')}
                    color='error'
                    error={get(errors, 'mondayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      mondayOpen24H ||
                      mondayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('mondayTo')}
                    color='error'
                    disabled={
                      mondayOpen24H ||
                      mondayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    error={get(errors, 'mondayTo.message', '') === '' ? false : true}
                    label='Close at'
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={mondayOpen24H}
                        onChange={() => {
                          setMondayOpen24H(!mondayOpen24H)
                          if (mondayOpen24H === false) {
                            setValue('mondayFrom', '00:00')
                            setValue('mondayTo', '23:59')
                          }
                        }}
                        disabled={mondayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        checked={tuesdayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        onChange={() => {
                          setTuesdayOpen(!tuesdayOpen)
                          if (tuesdayOpen === true) {
                            setValue('tuesdayFrom', '00:00')
                            setValue('tuesdayTo', '00:00')
                          } else {
                            setValue('tuesdayFrom', '08:00')
                            setValue('tuesdayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Tuesday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('tuesdayFrom')}
                    color='error'
                    error={get(errors, 'tuesdayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      tuesdayOpen24H ||
                      tuesdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('tuesdayTo')}
                    color='error'
                    disabled={
                      tuesdayOpen24H ||
                      tuesdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    error={get(errors, 'tuesdayTo.message', '') === '' ? false : true}
                    label='Close at'
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={tuesdayOpen24H}
                        onChange={() => {
                          setTuesdayOpen24H(!tuesdayOpen24H)
                          if (tuesdayOpen24H == false) {
                            setValue('tuesdayFrom', '00:00')
                            setValue('tuesdayTo', '23:59')
                          }
                        }}
                        disabled={tuesdayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        checked={wednesdayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        onChange={() => {
                          setWednesdayOpen(!wednesdayOpen)
                          if (wednesdayOpen === true) {
                            setValue('wednesdayFrom', '00:00')
                            setValue('wednesdayTo', '00:00')
                          } else {
                            setValue('wednesdayFrom', '08:00')
                            setValue('wednesdayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Wednesday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('wednesdayFrom')}
                    color='error'
                    error={get(errors, 'wednesdayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      wednesdayOpen24H ||
                      wednesdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('wednesdayTo')}
                    disabled={
                      wednesdayOpen24H ||
                      wednesdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    color='error'
                    error={get(errors, 'wednesdayTo.message', '') === '' ? false : true}
                    label='Close at'
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={wednesdayOpen24H}
                        onChange={() => {
                          setWednesdayOpen24H(!wednesdayOpen24H)
                          if (wednesdayOpen24H == false) {
                            setValue('wednesdayFrom', '00:00')
                            setValue('wednesdayTo', '23:59')
                          }
                        }}
                        disabled={
                          wednesdayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={thursdayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={() => {
                          setThursdayOpen(!thursdayOpen)
                          if (thursdayOpen === true) {
                            setValue('thursdayFrom', '00:00')
                            setValue('thursdayTo', '00:00')
                          } else {
                            setValue('thursdayFrom', '08:00')
                            setValue('thursdayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Thursday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('thursdayFrom')}
                    color='error'
                    error={get(errors, 'thursdayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      thursdayOpen24H ||
                      thursdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('thursdayTo')}
                    color='error'
                    disabled={
                      thursdayOpen24H ||
                      thursdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    error={get(errors, 'thursdayTo.message', '') === '' ? false : true}
                    label='Close at'
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={thursdayOpen24H}
                        onChange={() => {
                          setThursdayOpen24H(!thursdayOpen24H)
                          if (thursdayOpen24H == false) {
                            setValue('thursdayFrom', '00:00')
                            setValue('thursdayTo', '23:59')
                          }
                        }}
                        disabled={
                          thursdayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={fridayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={() => {
                          setFridayOpen(!fridayOpen)
                          if (fridayOpen === true) {
                            setValue('fridayFrom', '00:00')
                            setValue('fridayTo', '00:00')
                          } else {
                            setValue('fridayFrom', '08:00')
                            setValue('fridayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Friday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('fridayFrom')}
                    color='error'
                    error={get(errors, 'fridayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      fridayOpen24H ||
                      fridayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('fridayTo')}
                    color='error'
                    error={get(errors, 'fridayTo.message', '') === '' ? false : true}
                    label='Close at'
                    disabled={
                      fridayOpen24H ||
                      fridayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={fridayOpen24H}
                        onChange={() => {
                          setFridayOpen24H(!fridayOpen24H)
                          if (fridayOpen24H == false) {
                            setValue('fridayFrom', '00:00')
                            setValue('fridayTo', '23:59')
                          }
                        }}
                        disabled={fridayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={saturdayOpen}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={() => {
                          setSaturdayOpen(!saturdayOpen)
                          if (saturdayOpen === true) {
                            setValue('saturdayFrom', '00:00')
                            setValue('saturdayTo', '00:00')
                          } else {
                            setValue('saturdayFrom', '08:00')
                            setValue('saturdayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Satuday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('saturdayFrom')}
                    color='error'
                    error={get(errors, 'saturdayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      saturdayOpen24H ||
                      saturdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('saturdayTo')}
                    color='error'
                    error={get(errors, 'saturdayTo.message', '') === '' ? false : true}
                    label='Close at'
                    disabled={
                      saturdayOpen24H ||
                      saturdayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={saturdayOpen24H}
                        onChange={() => {
                          setSaturdayOpen24H(!saturdayOpen24H)
                          if (saturdayOpen24H == false) {
                            setValue('saturdayFrom', '00:00')
                            setValue('saturdayTo', '23:59')
                          }
                        }}
                        disabled={
                          saturdayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        }
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <Box className='demo-space-x' sx={{ display: 'flex' }}>
                  <FormControlLabel
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        checked={sundayOpen}
                        onChange={() => {
                          setSundayOpen(!sundayOpen)
                          if (sundayOpen === true) {
                            setValue('sundayFrom', '00:00')
                            setValue('sundayTo', '00:00')
                          } else {
                            setValue('sundayFrom', '08:00')
                            setValue('sundayTo', '22:00')
                          }
                        }}
                      />
                    }
                    label=''
                  />
                  <Typography variant='body2'>Open</Typography>
                  <Typography variant='body2' sx={{ width: 80 }}>
                    Sunday
                  </Typography>
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Open At'
                    {...register('sundayFrom')}
                    color='error'
                    error={get(errors, 'sundayFrom.message', '') === '' ? false : true}
                    label='Open at'
                    disabled={
                      sundayOpen24H ||
                      sundayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                    style={{ width: '25vw' }}
                  />
                  <TextField
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    className='form-control'
                    placeholder='Enter Close At'
                    {...register('sundayTo')}
                    color='error'
                    error={get(errors, 'sundayTo.message', '') === '' ? false : true}
                    label='Close at'
                    style={{ width: '25vw' }}
                    disabled={
                      sundayOpen24H ||
                      sundayOpen === false ||
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                    }
                    sx={style}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={sundayOpen24H}
                        onChange={() => {
                          setSundayOpen24H(!sundayOpen24H)
                          if (sundayOpen24H == false) {
                            setValue('sundayFrom', '00:00')
                            setValue('sundayTo', '23:59')
                          }
                        }}
                        disabled={sundayOpen === false || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                      />
                    }
                    label='Open 24 Hours'
                  />
                </Box>
                <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                  <Box className='demo-space-x'>
                    {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button size='large' disabled={mutationUpdate?.isLoading} type='submit' variant='contained'>
                        Save Outlet
                      </Button>
                    )}
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      disabled={mutationUpdate?.isLoading}
                      onClick={() => {
                        reset({
                          sundayFrom: '',
                          mondayFrom: '',
                          tuesdayFrom: '',
                          wednesdayFrom: '',
                          thursdayFrom: '',
                          fridayFrom: '',
                          saturdayFrom: '',
                          sundayTo: '',
                          mondayTo: '',
                          tuesdayTo: '',
                          wednesdayTo: '',
                          thursdayTo: '',
                          fridayTo: '',
                          saturdayTo: '',
                          outletId: 0
                        })
                        router.push(`/outlets`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                </DialogActions>
              </form>
            </CardContent>
          </Card>
        </>
      )
    }
  }, [
    dataBussinessHours,
    mutationUpdate?.isLoading,
    handleSubmit,
    onSubmit,
    register,
    errors,
    ability,
    router,
    mondayOpen24H,
    mondayOpen,
    tuesdayOpen24H,
    tuesdayOpen,
    wednesdayOpen24H,
    wednesdayOpen,
    thursdayOpen24H,
    thursdayOpen,
    fridayOpen24H,
    fridayOpen,
    saturdayOpen24H,
    saturdayOpen,
    sundayOpen24H,
    sundayOpen,
    setValue,
    reset,
    router
  ])

  return RenderMain
}

export default EditBussinessHour
