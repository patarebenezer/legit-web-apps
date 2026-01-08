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
  Grid,
  Typography,
  DialogActions,
  Button,
  Box,
  Autocomplete
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { IData, IPropsUpdateCategory } from 'src/types'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'
interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IPropsUpdateCategory) => void
  data?: IData
  options: [key: string]
  fetchingEdit: any
}

export function ModalEditCategory(props: IProps) {
  const { openModal, toggle, setFormData, data, options, fetchingEdit } = props
  const ability = useContext(AbilityContext)
  const router = useRouter()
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
  } = useForm<IPropsUpdateCategory>()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('categoryGeneral', data.categoryGeneral)
      setValue('groupCategory', data.grupCategory)
      setValue('isActive', data.isActive)
      return
    }
  }, [data, openModal, reset, setValue])

  const onSubmit = useCallback(
    (data: IPropsUpdateCategory) => {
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
              Category Detail Information
            </Typography>
            <Typography variant='body2'>Edit category master.</Typography>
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
                      label='Category ID'
                      defaultValue={data?.categoryId}
                      id='outlined-search'
                      className='form-control'
                      fullWidth
                      color='error'
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      freeSolo
                      options={options || []}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      sx={style}
                      fullWidth
                      defaultValue={options && options[options?.findIndex(x => x === data?.grupCategory) ?? 0]}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('groupCategory', {})}
                          className='form-control'
                          placeholder='Choose Group Category'
                          size='small'
                          label='Group Category'
                          id='outlined-search'
                          color='error'
                          error={get(errors, 'groupCategory.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.groupCategory && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.groupCategory.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      label='Menu Category (General)'
                      id='outlined-search'
                      className='form-control'
                      fullWidth
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      sx={style}
                      placeholder='Enter Variant Menu Category (General)'
                      {...register('categoryGeneral', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'categoryGeneral.message', '') === '' ? false : true}
                    />
                    {errors.categoryGeneral && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.categoryGeneral.message}</FormHelperText>
                    )}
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
                            disabled={!ability?.can('MANAGE', router.pathname)}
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
                            disabled={!ability?.can('MANAGE', router.pathname)}
                            sx={style}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
              <Box className='demo-space-x'>
                {ability?.can('MANAGE', router.pathname) && (
                  <Button size='large' type='submit' disabled={fetchingEdit} variant='contained'>
                    Save Changes
                  </Button>
                )}
                <Button size='large' color='secondary' disabled={fetchingEdit} variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [data, errors, ability, router, handleSubmit, onSubmit, openModal, register, fetchingEdit, toggle, options, style])

  return renderMain
}

export default ModalEditCategory
