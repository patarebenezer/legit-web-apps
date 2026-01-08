import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Autocomplete,
  Button,
  Dialog,
  DialogContent,
  FormControl,
  FormHelperText,
  Grid,
  Skeleton,
  Switch,
  TextField,
  Typography
} from '@mui/material'
import { IListColumnReason, dataResponseAccount } from 'src/types'
import { useForm } from 'react-hook-form'
import { get, isEqual } from 'lodash'
import { LoadingButton } from '@mui/lab'
import { Sync } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle: () => void
  dataCoa?: dataResponseAccount[]
  rowSelected: IListColumnReason
  setFormData: (_val: any) => void
  isAdd: boolean
  isFetch: boolean
}

interface Form {
  id?: number
  code?: string
  coa?: any
  reason?: string
  active?: boolean
}

export function Modal(props: IProps) {
  const { openModal, toggle, dataCoa, rowSelected, isAdd, setFormData, isFetch } = props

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

  const [coa, setCoa] = useState<any>({})
  const [tempData, setTempData] = useState<Form>({})
  const [active, setActive] = useState<boolean | undefined>(false)
  const watchAllField = watch()

  const onSubmit = useCallback(
    (data: Form) => {
      if (data.coa.value) {
        data.coa = data.coa.value
      } else {
        data.coa = data.coa.split('-')[0].trim()
      }
      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    if (!isAdd && rowSelected.coa && openModal) {
      const dataCoaAssign = dataCoa?.find((value: any) => value.code === rowSelected.coa)
      setValue('id', rowSelected?.id)
      setValue('active', rowSelected?.active)
      setActive(rowSelected?.active)
      setValue('coa', {
        value: `${dataCoaAssign?.code}`,
        label: `${dataCoaAssign?.code} - ${dataCoaAssign?.name}`
      })
      setCoa({
        value: `${dataCoaAssign?.code}`,
        label: `${dataCoaAssign?.code} - ${dataCoaAssign?.name}`
      })
      setValue('code', rowSelected?.code)
      setValue('reason', rowSelected?.reason)
    } else {
      reset({})
      setCoa(null)
    }
  }, [dataCoa, isAdd, openModal, reset, rowSelected, setValue])

  useEffect(() => {
    const dataCoaAssign = dataCoa?.find((value: any) => value.code === rowSelected?.coa)
    if (
      getValues().coa?.value === `${dataCoaAssign?.code}` &&
      getValues().coa?.label === `${dataCoaAssign?.code} - ${dataCoaAssign?.name}` &&
      getValues().active === rowSelected?.active &&
      getValues().id === rowSelected?.id &&
      getValues().code === rowSelected?.code &&
      getValues().reason === rowSelected?.reason
    ) {
      setTempData({
        active: getValues().active,
        code: getValues().code,
        reason: getValues().reason,
        id: getValues().id,
        coa: {
          value: getValues().coa?.value,
          label: getValues().coa?.label
        }
      })
    }
  }, [dataCoa, rowSelected, getValues])

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} fullWidth maxWidth='md'>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            {
              <Grid container spacing={3}>
                <Grid item xs={12} display='flex' justifyContent='space-between' alignItems='center'>
                  <Typography variant='body1'>
                    {isAdd
                      ? 'Add Reason Petty Cash'
                      : `Edit Reason ${
                          rowSelected?.code
                            ? rowSelected?.code
                                .toLowerCase()
                                .split('_')
                                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(' ')
                            : ''
                        }`}
                  </Typography>
                  {!isAdd ? (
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
                  ) : null}
                </Grid>
                <Grid item xs={5.5}>
                  <FormControl fullWidth>
                    {coa || coa === null ? (
                      <Autocomplete
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        value={coa}
                        sx={{
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#b95b8c !important'
                          }
                        }}
                        isOptionEqualToValue={(option, value) => option.value == value.value}
                        options={
                          dataCoa
                            ? dataCoa.map((value: any) => ({
                                value: value.code,
                                label: `${value.code} - ${value.name}`
                              }))
                            : []
                        }
                        onChange={(e: any, value: any) => {
                          setValue('coa', value)
                          setCoa(value)
                        }}
                        getOptionLabel={option => option.label}
                        renderInput={params => (
                          <>
                            <TextField
                              {...params}
                              size='small'
                              label='Coa'
                              className='form-control'
                              {...register('coa', { required: 'This is required.' })}
                              error={get(errors, 'coa.message', '') === '' ? false : true}
                              placeholder='Coa'
                              InputLabelProps={{ shrink: true, color: 'secondary' }}
                            />
                            {get(errors, 'coa.message') && (
                              <FormHelperText sx={{ color: 'error.main' }}>
                                {get(errors, 'code.message', undefined)}
                              </FormHelperText>
                            )}
                          </>
                        )}
                      />
                    ) : (
                      <Skeleton variant='rounded' width='100%' height={40} />
                    )}
                  </FormControl>
                </Grid>
                <Grid item xs={3}>
                  <FormControl fullWidth>
                    <TextField
                      size='small'
                      label='Code'
                      placeholder='Code'
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '&.Mui-focused fieldset': {
                            borderColor: '#b95b8c'
                          }
                        }
                      }}
                      InputLabelProps={{ shrink: true, color: 'secondary' }}
                      {...register('code', { required: 'This is required.' })}
                      error={get(errors, 'code.message', '') === '' ? false : true}
                      helperText={get(errors, 'code.message', undefined)}
                      onChange={(e: any) => {
                        setValue('code', e.target.value)
                      }}
                    />
                  </FormControl>
                </Grid>
                <Grid item xs={3.5}>
                  <FormControl fullWidth>
                    <TextField
                      size='small'
                      label='Reason'
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          '&.Mui-focused fieldset': {
                            borderColor: '#b95b8c'
                          }
                        }
                      }}
                      placeholder='Reason'
                      InputLabelProps={{ shrink: true, color: 'secondary' }}
                      {...register('reason', { required: 'This is required.' })}
                      error={get(errors, 'reason.message', '') === '' ? false : true}
                      helperText={get(errors, 'reason.message', undefined)}
                      onChange={(e: any) => {
                        setValue('reason', e.target.value)
                      }}
                    />
                  </FormControl>
                </Grid>
                <Grid item xs={12} display={'flex'} justifyContent={'flex-end'} sx={{ mt: 4 }}>
                  <Button
                    variant='outlined'
                    sx={{ mr: 3, borderColor: '#b95b8c', color: '#b95b8c' }}
                    color='inherit'
                    size='small'
                    onClick={toggle}
                  >
                    Cancel
                  </Button>
                  {!isFetch ? (
                    <Button
                      variant='contained'
                      color='inherit'
                      sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
                      size='small'
                      type='submit'
                      disabled={!isAdd ? isEqual(watchAllField, tempData) : false}
                    >
                      {isAdd ? 'Add' : 'Update'}
                    </Button>
                  ) : (
                    <LoadingButton loading loadingPosition='start' startIcon={<Sync />} variant='contained'>
                      {isAdd ? 'Add' : 'Update'}
                    </LoadingButton>
                  )}
                </Grid>
              </Grid>
            }
          </form>
        </DialogContent>
      </Dialog>
    )
  }, [
    active,
    coa,
    dataCoa,
    errors,
    handleSubmit,
    isAdd,
    isFetch,
    onSubmit,
    openModal,
    register,
    rowSelected.code,
    setValue,
    tempData,
    toggle,
    watchAllField
  ])

  return renderMain
}

export default Modal
