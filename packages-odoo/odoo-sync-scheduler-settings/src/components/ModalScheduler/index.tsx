import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Switch,
  TextField,
  Typography
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { get, isEqual } from 'lodash'
import { Sync } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import { Form } from 'src/types'
import { toInteger } from 'lodash'

interface IProps {
  openModal: boolean
  toggle: (_event?: any, _reason?: any) => void
  setFormData: (_val: any) => void
  rowSelected: any
  isFetching?: boolean
}

export function Modal(props: IProps) {
  const { openModal, toggle, rowSelected, isFetching, setFormData } = props

  const {
    watch,
    register,
    handleSubmit,
    setValue,
    reset,
    getValues,
    formState: { errors }
  } = useForm<Form>({
    defaultValues: {}
  })

  const [selectedType, setSelectedType] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [tempData, setTempData] = useState<Form | null>(null)
  const [active, setActive] = useState<boolean | undefined>(false)

  const watchAllField = watch()

  const onSubmit = useCallback(
    (data: Form) => {
      data.description = ''
      data.hours = data.hours === '' ? 0 : toInteger(data.hours)
      data.minutes = data.minutes === '' ? 0 : toInteger(data.minutes)
      data.at = data.at === '' ? '0' : data.at
      const payload: Form = {
        id: data.id,
        minutes: data.minutes,
        hours: data.hours,
        method: data.method,
        at: data.at,
        active: data.active,
        description: data.description
      }
      setFormData(payload)
    },
    [setFormData]
  )

  useEffect(() => {
    if (rowSelected && openModal) {
      setValue('id', rowSelected?.id)
      setValue('active', rowSelected?.active)
      setValue('method', rowSelected?.method)
      setValue('minutes', rowSelected?.minutes !== 0 ? rowSelected?.minutes : '')
      setValue('hours', rowSelected?.hours !== 0 ? rowSelected?.hours : '')
      setValue('at', rowSelected?.at !== '0' ? rowSelected?.at : '')
      setValue('timeType', rowSelected?.hours !== 0 ? 'hour' : 'minute')
      setActive(rowSelected?.active)
      setSelectedType(rowSelected?.at !== '0' ? 'Sync At' : 'Sync Every')
      setSelectedTime(rowSelected?.hours !== 0 ? 'hour' : 'minute')
    }
  }, [openModal, reset, rowSelected, setValue])

  useEffect(() => {
    if (
      getValues().minutes === rowSelected?.minutes &&
      getValues().hours === rowSelected?.hours &&
      getValues().active === rowSelected?.active &&
      getValues().id === rowSelected?.id &&
      (getValues().at === '' || getValues().at === rowSelected?.at) &&
      getValues().method === rowSelected?.method
    ) {
      setTempData({
        active: getValues().active,
        minutes: getValues().minutes,
        hours: getValues().hours,
        id: getValues().id,
        timeType: getValues().timeType,
        method: getValues().method,
        at: getValues().at
      })
    }
  }, [rowSelected, getValues])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='sm'>
          <DialogContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container>
                <Grid item xs={12} sx={{ mb: 3 }}>
                  <Grid item xs={12} display='flex' justifyContent='space-between' alignItems='center'>
                    <Typography variant='body1'>
                      {rowSelected?.method
                        ? rowSelected?.method
                            .split('_')
                            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(' ')
                        : ''}
                    </Typography>
                    <Switch
                      checked={active}
                      sx={{
                        '& .Mui-checked': {
                          color: '#b95b8c !important'
                        },
                        '& .MuiSwitch-track': {
                          backgroundColor: '#b95b8c !important'
                        }
                      }}
                      onChange={(e: any) => {
                        setValue('active', e.target.checked)
                        setActive(e.target.checked)
                      }}
                    />
                  </Grid>
                </Grid>
                <Grid item xs={4} display={'flex'} justifyContent={'center'}>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    sx={{
                      '& .Mui-checked': {
                        color: '#b95b8c !important'
                      },
                      '& .MuiSwitch-track': {
                        backgroundColor: '#b95b8c !important'
                      }
                    }}
                    value={selectedType}
                    onChange={(e: any) => {
                      setValue('minutes', '')
                      setValue('hours', '')
                      setValue('at', '')
                      setSelectedType(e.target.value)
                    }}
                  >
                    <FormControlLabel value='Sync Every' control={<Radio />} label='Sync Every' id='Sync Every' />
                    <FormControlLabel value='Sync At' control={<Radio />} label='Sync At' sx={{ mt: 5 }} id='Sync At' />
                  </RadioGroup>
                </Grid>
                <Grid item xs={8} display={'flex'}>
                  <Box display={'flex'} sx={{ flexDirection: 'column' }}>
                    <Box display={'flex'} flexDirection={'row'} sx={{ mb: 5 }}>
                      <TextField
                        type='number'
                        size='small'
                        inputProps={{ min: '0' }}
                        value={selectedTime === 'minute' ? getValues().minutes : getValues().hours}
                        {...(register(selectedTime === 'minute' ? 'minutes' : 'hours'),
                        { required: selectedType === 'Sync Every' ? true : false })}
                        error={
                          get(errors, selectedTime === 'minute' ? 'minutes.message' : 'hours.message', '') === ''
                            ? false
                            : true
                        }
                        helperText={get(
                          errors,
                          selectedTime === 'minute' ? 'minutes.message' : 'hours.message',
                          undefined
                        )}
                        onChange={(e: any) => {
                          if (selectedTime === 'minute') {
                            setValue('minutes', e.target.value)
                          } else {
                            setValue('hours', e.target.value)
                          }
                        }}
                        sx={{
                          '& .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled ': {
                            backgroundColor: 'rgb(239, 239, 239)',
                            borderRadius: '8px'
                          },
                          maxWidth: 125,
                          mr: 2,
                          '& .MuiOutlinedInput-root': {
                            '&.Mui-focused fieldset': {
                              borderColor: '#b95b8c'
                            }
                          }
                        }}
                        disabled={selectedType === 'Sync At'}
                      />
                      <TextField
                        select
                        InputLabelProps={{ shrink: true }}
                        size='small'
                        defaultValue={'minute'}
                        value={selectedTime}
                        {...register('timeType')}
                        onChange={(e: any) => {
                          setValue('minutes', '')
                          setValue('hours', '')
                          setValue('timeType', e.target.value)
                          setSelectedTime(e.target.value)
                        }}
                        sx={{
                          '& .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled ': {
                            backgroundColor: 'rgb(239, 239, 239)',
                            borderRadius: '8px'
                          },
                          '& .MuiOutlinedInput-root': {
                            '&.Mui-focused fieldset': {
                              borderColor: '#b95b8c'
                            }
                          }
                        }}
                        disabled={selectedType === 'Sync At'}
                      >
                        <MenuItem value={'minute'}>minute</MenuItem>
                        <MenuItem value={'hour'}>hour</MenuItem>
                      </TextField>
                    </Box>
                    <TextField
                      type='time'
                      variant='outlined'
                      size='small'
                      value={getValues().at !== '0' ? getValues().at : ''}
                      {...register('at', { required: selectedType === 'Sync At' ? 'This is Required' : false })}
                      error={get(errors, 'at.message', '') === '' ? false : true}
                      helperText={get(errors, selectedType === 'Sync At' ? 'at.message' : '', undefined)}
                      onChange={(e: any) => setValue('at', e.target.value)}
                      disabled={selectedType === 'Sync Every'}
                      sx={{
                        '& .MuiInputBase-input.MuiOutlinedInput-input.Mui-disabled ': {
                          backgroundColor: 'rgb(239, 239, 239)',
                          borderRadius: '8px'
                        },
                        maxWidth: 125,
                        '& .MuiOutlinedInput-root': {
                          '&.Mui-focused fieldset': {
                            borderColor: '#b95b8c'
                          }
                        }
                      }}
                    />
                  </Box>
                </Grid>
                <Grid item xs={12} display={'flex'} justifyContent={'flex-end'} sx={{ mt: 4 }}>
                  <Button
                    variant='outlined'
                    color='inherit'
                    size='small'
                    onClick={toggle}
                    sx={{ mr: 3, borderColor: '#b95b8c', color: '#b95b8c' }}
                  >
                    Cancel
                  </Button>
                  {!isFetching ? (
                    <Button
                      variant='contained'
                      color='inherit'
                      sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
                      size='small'
                      type='submit'
                      disabled={isEqual(tempData, watchAllField)}
                    >
                      Update
                    </Button>
                  ) : (
                    <LoadingButton loading loadingPosition='start' startIcon={<Sync />} variant='contained'>
                      Update
                    </LoadingButton>
                  )}
                </Grid>
              </Grid>
            </form>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [
    active,
    errors,
    getValues,
    handleSubmit,
    isFetching,
    onSubmit,
    openModal,
    register,
    rowSelected.method,
    selectedTime,
    selectedType,
    setValue,
    tempData,
    toggle,
    watchAllField
  ])

  return renderMain
}

export default Modal
