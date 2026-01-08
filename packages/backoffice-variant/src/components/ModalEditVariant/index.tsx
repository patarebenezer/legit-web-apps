import React, { useCallback, useEffect, useMemo, useContext } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  TextField,
  InputAdornment,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { IData, IPropsUpdateVariant } from 'src/types'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IPropsUpdateVariant) => void
  data?: IData
  fetchingEdit: any
}

export function ModalEditVariant(props: IProps) {
  const { openModal, toggle, options, setFormData, fetchingEdit, data } = props
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsUpdateVariant>()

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

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('variantCatName', data.variantCatName)
      setValue('variantName', data.variantName)
      setValue('price', data.variantPrice)
      setValue('isActive', data.isActive)
      setValue('variantCatId', data?.variantCatId)
      return
    }
  }, [data, openModal, reset, setValue])

  const onSubmit = useCallback(
    (data: IPropsUpdateVariant) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: any) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Variant Detail Information
            </Typography>
            <Typography variant='body2'>Edit variant master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      disabled
                      sx={style}
                      label='Variant ID'
                      fullWidth
                      defaultValue={data?.variantId}
                      id='outlined-search'
                      className='form-control'
                      color='error'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      label='Variant Name'
                      id='outlined-search'
                      fullWidth
                      sx={style}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      className='form-control'
                      placeholder='Enter Variant name'
                      {...register('variantName', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'variantName.message', '') === '' ? false : true}
                    />
                    {errors.variantName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantName.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options}
                      defaultValue={
                        options && options[options?.findIndex((x: any) => x?.id === data?.variantCatId) ?? 0]
                      }
                      sx={style}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      renderOption={renderOptions}
                      getOptionLabel={(options: any) => options.name || options}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('variantCatId', {
                            required: 'This is required.'
                          })}
                          InputLabelProps={{ shrink: true }}
                          className='form-control'
                          placeholder='Choose Variant Category Name'
                          size='small'
                          color='error'
                          label='Variant Category Name'
                          error={get(errors, 'variantCatId.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <NumericFormat
                      size='small'
                      customInput={TextField}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      className='form-control'
                      label='Variant Price'
                      type='tel'
                      sx={style}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      id='outlined-search'
                      placeholder='Enter Variant Price'
                      color='error'
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      value={data?.variantPrice}
                      onValueChange={(val: any) => setValue('price', val.floatValue)}
                      error={get(errors, 'price.message', '') === '' ? false : true}
                      {...register('price', {
                        required: 'This is required',
                        minLength: 3
                      })}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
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
                            sx={style}
                            disabled={!ability?.can('MANAGE', router.pathname)}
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
                            sx={style}
                            disabled={!ability?.can('MANAGE', router.pathname)}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                {ability?.can('MANAGE', router.pathname) && (
                  <Button size='large' disabled={fetchingEdit} type='submit' variant='contained'>
                    Save Changes
                  </Button>
                )}
                <Button size='large' disabled={fetchingEdit} color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    data?.isActive,
    style,
    fetchingEdit,
    data?.variantCatId,
    errors,
    ability,
    router,
    handleSubmit,
    onSubmit,
    openModal,
    options,
    register,
    setValue,
    toggle,
    data?.variantId,
    data?.variantPrice
  ])

  return renderMain
}

export default ModalEditVariant
