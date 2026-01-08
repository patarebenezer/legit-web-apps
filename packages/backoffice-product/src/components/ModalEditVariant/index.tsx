import React, { useCallback, useEffect, useMemo, useContext } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { IDataVariant, IPropsUpdateVariant } from 'src/types'
import { useRouter } from 'next/router'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IPropsUpdateVariant) => void
  data?: IDataVariant
  fetchingEdit: any
}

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

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.id}>
        {option.name}
      </li>
    )
  }

  const onSubmit = useCallback(
    (data: IPropsUpdateVariant) => {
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
              Variant Detail Information
            </Typography>
            <Typography variant='body2'>Edit variant master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Variant Variant Cat name'
                      {...register('variantCatName', {
                        required: 'This is required'
                      })}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      sx={style}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'variantCatName.message', '') === '' ? false : true}
                    />
                    {errors.variantCatName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantCatName.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <TextField
                      size='small'
                      label='Variant Name'
                      id='outlined-search'
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      sx={style}
                      className='form-control'
                      placeholder='Enter Variant Name'
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'variantName.message', '') === '' ? false : true}
                      {...register('variantName', {
                        required: 'This is required'
                      })}
                    />
                    {errors.variantName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantName.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      defaultValue={
                        options && options[options?.findIndex((x: any) => x?.id === data?.variantCatId) ?? 0]
                      }
                      disablePortal
                      getOptionLabel={(options: any) => options.name}
                      id='combo-box-demo'
                      options={options}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      sx={style}
                      renderOption={renderOptions as any}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('variantCatId', {
                            required: 'This is required.'
                          })}
                          label='Variant Category'
                          id='outlined-search'
                          className='form-control'
                          placeholder='Category Variant'
                          size='small'
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          error={get(errors, 'variantCatId.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.variantCatId && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantCatId.message}</FormHelperText>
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
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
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
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            sx={style}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                  <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                        <Button size='large' disabled={fetchingEdit} type='submit' variant='contained'>
                          Save Changes
                        </Button>
                      )}
                      <Button
                        size='large'
                        disabled={fetchingEdit}
                        color='secondary'
                        variant='outlined'
                        onClick={toggle}
                      >
                        Cancel
                      </Button>
                    </Box>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [
    data?.isActive,
    data?.variantCatId,
    fetchingEdit,
    errors,
    ability,
    router,
    handleSubmit,
    onSubmit,
    openModal,
    options,
    register,
    toggle
  ])

  return renderMain
}

export default ModalEditVariant
