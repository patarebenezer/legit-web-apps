import React, { useCallback, useEffect, useMemo, useContext, ChangeEvent } from 'react'
import Autocomplete from '@mui/material/Autocomplete'
import {
  Dialog,
  DialogActions,
  DialogContent,
  FormControlLabel,
  FormHelperText,
  Grid,
  Radio,
  RadioGroup,
  TextField,
  Button,
  Typography,
  DialogTitle,
  Box
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get, isEmpty } from 'lodash'
import { IData, IProsUpdateBrand } from 'src/types'
import { Dropzone } from '../index'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string]
  setFormData: (_val: IProsUpdateBrand) => void
  data?: IData
  setLinkImage: (_val: string | null) => void
  fetchingEdit: boolean
  linkImage: string | null
}

export function ModalEditBrand(props: IProps) {
  const { openModal, toggle, options, setFormData, fetchingEdit, data, linkImage, setLinkImage } = props
  const ability = useContext(AbilityContext)
  const router = useRouter()

  const style = useMemo(
    () => ({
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
    }),
    []
  )

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch
  } = useForm<IProsUpdateBrand>()

  const watchValue = watch()

  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      //show data in form
      setValue('group', data.brandGroup)
      setValue('brandName', data.brandName)
      setValue('brandLogo', data.brandLogo)
      setValue('isActive', data.isActive)
      setValue('brandId', data.brandId)
      setValue('letterColor', data.letterColor || '#ffffff')
      setLinkImage(data.brandLogo)
    }
  }, [data, openModal, reset, setValue, setLinkImage])

  const onSubmit = useCallback(
    (data: IProsUpdateBrand) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Brand Detail Information
          </Typography>
          <Typography variant='body2'>Edit brand master.</Typography>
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
                    label='Brand ID'
                    fullWidth
                    defaultValue={data?.brandId}
                    id='outlined-search'
                    className='form-control'
                    color='error'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    size='small'
                    className='form-control'
                    id='outlined-search'
                    label='Brand Name'
                    disabled={!ability?.can('MANAGE', router.pathname)}
                    sx={style}
                    defaultValue={data?.brandName}
                    fullWidth
                    placeholder='Enter Brand Name'
                    color='error'
                    InputLabelProps={{ shrink: true }}
                    error={get(errors, 'brandName.message', '') !== ''}
                    {...register('brandName', {
                      required: 'This is required'
                    })}
                  />
                  {errors.brandName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.brandName.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    defaultValue={options && options[options?.findIndex(x => x === data?.brandGroup) ?? 0]}
                    disablePortal
                    sx={style}
                    disabled={!ability?.can('MANAGE', router.pathname)}
                    fullWidth
                    id='combo-box-demo'
                    options={options}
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
                        error={get(errors, 'group.message', '') !== ''}
                      />
                    )}
                  />
                  {errors.group && <FormHelperText sx={{ color: 'error.main' }}>{errors.group.message}</FormHelperText>}
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Brand Logo</Typography>
                  <Dropzone
                    setLinkImage={setLinkImage}
                    linkImage={linkImage}
                    disabled={!ability?.can('MANAGE', router.pathname)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1' mb={4}>
                    QDS Settings
                  </Typography>
                  <TextField
                    id='letterColor'
                    type='color'
                    label='Color for text on QDS'
                    fullWidth
                    size='small'
                    color='error'
                    {...register('letterColor')}
                    value={watchValue.letterColor}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                    defaultValue={data?.isActive}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      e.target.value == 'true' ? setValue('isActive', true) : setValue('isActive', false)
                    }}
                  >
                    <FormControlLabel
                      value={true}
                      control={<Radio disabled={!ability?.can('MANAGE', router.pathname)} />}
                      label='Active'
                    />
                    <FormControlLabel
                      value={false}
                      control={<Radio disabled={!ability?.can('MANAGE', router.pathname)} />}
                      label='InActive'
                    />
                  </RadioGroup>
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              {ability?.can('MANAGE', router.pathname) && (
                <Button size='large' type='submit' disabled={fetchingEdit} variant='contained'>
                  Submit
                </Button>
              )}
              <Button size='large' color='secondary' disabled={fetchingEdit} variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    )
  }, [
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    style,
    data?.brandId,
    data?.brandName,
    data?.isActive,
    data?.brandGroup,
    ability,
    router.pathname,
    errors,
    register,
    options,
    setLinkImage,
    linkImage,
    watchValue.letterColor,
    fetchingEdit,
    setValue
  ])

  return renderMain
}

export default ModalEditBrand
