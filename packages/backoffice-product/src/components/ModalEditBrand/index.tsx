import React, { useCallback, useEffect, useMemo } from 'react'
import {
  Autocomplete,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { IDataBrand, IProsUpdateBrand } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IProsUpdateBrand) => void
  data?: IDataBrand
}

export function ModalEditBrand(props: IProps) {
  const { openModal, toggle, options, setFormData, data } = props

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IProsUpdateBrand>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('group', data.brandGroup)
      setValue('brandName', data.brandName)
      setValue('brandLogo', data.brandLogo)
      setValue('isActive', data.isActive)
      setValue('brandId', data.brandId)
      // setStatusBrand(data.isActive);
      return
    }
  }, [data, openModal, reset, setValue])

  const onSubmit = useCallback(
    (data: IProsUpdateBrand) => {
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
              Detail Brand
            </Typography>
            <Typography variant='body2'>Edit detail brand.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <FormControl fullWidth sx={{ mb: 5 }}>
                  <Autocomplete
                    defaultValue={options && options[options?.findIndex(x => x === data?.brandGroup) ?? 0]}
                    disablePortal
                    id='combo-box-demo'
                    options={options}
                    // sx={{ width: 300 }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('group', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Group Brand'
                        label='Group'
                        id='outlined-search'
                        size='small'
                        color='error'
                        InputLabelProps={{ shrink: true }}
                        error={get(errors, 'group.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.group && <FormHelperText sx={{ color: 'error.main' }}>{errors.group.message}</FormHelperText>}
                </FormControl>

                <FormControl fullWidth sx={{ mb: 5 }}>
                  <TextField
                    size='small'
                    className='form-control'
                    id='outlined-search'
                    label='Brand Name'
                    placeholder='Enter Brand Name'
                    {...register('brandName', {
                      required: 'This is required'
                    })}
                    color='error'
                    InputLabelProps={{ shrink: true }}
                    error={get(errors, 'brandName.message', '') === '' ? false : true}
                  />
                  {errors.brandName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.brandName.message}</FormHelperText>
                  )}
                </FormControl>

                <FormControl fullWidth sx={{ mb: 5 }}>
                  <TextField
                    size='small'
                    className='form-control'
                    placeholder='URL Brand Logo'
                    label='Brand Logo'
                    color='error'
                    InputLabelProps={{ shrink: true }}
                    id='outlined-search'
                    error={get(errors, 'brandLogo.message', '') === '' ? false : true}
                    {...register('brandLogo', {
                      required: 'This is required'
                    })}
                  />
                  {errors.brandLogo && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.brandLogo.message}</FormHelperText>
                  )}
                </FormControl>
                <Typography variant='body2'>Status</Typography>
                <FormControl fullWidth sx={{ mb: 5 }}>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                    defaultValue={data?.isActive}
                  >
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Active'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='InActive'
                    />
                  </RadioGroup>
                </FormControl>

                <DialogActions>
                  <Button onClick={toggle}>Close</Button>
                  <Button type='submit'> Save Changes</Button>
                </DialogActions>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [data?.brandGroup, data?.isActive, errors, handleSubmit, onSubmit, openModal, options, register, toggle])

  return renderMain
}

export default ModalEditBrand
