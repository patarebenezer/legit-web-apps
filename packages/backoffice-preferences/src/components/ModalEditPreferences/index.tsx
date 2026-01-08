import React, { useCallback, useEffect, useMemo, useContext } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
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
import { IData, IPropsUpdatePreferences } from 'src/types'
import { useRouter } from 'next/router'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IPropsUpdatePreferences) => void
  data?: IData
  fetchingEdit: any
}

export function ModalEditPreferences(props: IProps) {
  const { openModal, toggle, options, setFormData, data, fetchingEdit } = props
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsUpdatePreferences>()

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
      setValue('category', data.category)
      setValue('preferenceItem', data.preferenceItem)
      return
    }
  }, [data, openModal, reset, setValue])

  const onSubmit = useCallback(
    (data: IPropsUpdatePreferences) => {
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
              Preferences Detail Information
            </Typography>
            <Typography variant='body2'>Edit category master.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <TextField
                      size='small'
                      disabled
                      sx={style}
                      label='Preference ID'
                      defaultValue={data?.preferenceId}
                      id='outlined-search'
                      className='form-control'
                      color='error'
                      InputLabelProps={{ shrink: true }}
                    />
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      defaultValue={options && options[options?.findIndex(x => x === data?.category) ?? 0]}
                      disablePortal
                      id='combo-box-demo'
                      sx={style}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      options={options}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('category', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Select category'
                          size='small'
                          label='Category'
                          id='outlined-search'
                          color='error'
                          InputLabelProps={{ shrink: true }}
                          error={get(errors, 'category.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.category && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.category.message}</FormHelperText>
                    )}
                  </FormControl>
                  <FormControl fullWidth sx={{ mb: 5, mt: 2 }}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Preference Item'
                      label='Preference Item'
                      id='outlined-search'
                      sx={style}
                      disabled={!ability?.can('MANAGE', router.pathname)}
                      {...register('preferenceItem', {
                        required: 'This is required'
                      })}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'preferenceItem.message', '') === '' ? false : true}
                    />
                    {errors.preferenceItem && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.preferenceItem.message}</FormHelperText>
                    )}
                  </FormControl>
                  <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      {ability?.can('MANAGE', router.pathname) && (
                        <Button size='large' type='submit' disabled={fetchingEdit} variant='contained'>
                          Add Preferences
                        </Button>
                      )}
                      <Button
                        size='large'
                        color='secondary'
                        disabled={fetchingEdit}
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
    data?.category,
    errors,
    ability,
    router,
    handleSubmit,
    style,
    onSubmit,
    openModal,
    fetchingEdit,
    options,
    register,
    toggle,
    data?.preferenceId
  ])

  return renderMain
}

export default ModalEditPreferences
