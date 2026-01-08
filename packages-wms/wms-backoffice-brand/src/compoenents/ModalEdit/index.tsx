/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Box,
  Autocomplete
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { get, isEmpty, debounce } from 'lodash'
import { useGetListSite } from 'src/hooks'

/* Type Imports */
import type { IFormInput, TDetail, IListSite } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  data: TDetail
  isLoading: boolean
}

const ModalEdit: React.FC<IProps> = props => {
  const { openModal, toggle, setFormData, data, isLoading } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)
  const [siteQueryString, setSiteQueryString] = useState('')

  /** Queries */
  const dataListSite = useGetListSite(siteQueryString)
  const { data: siteList } = dataListSite

  /* Hooks */
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      brandCode: '',
      brandName: ''
    }
  })

  /* Effects */
  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      setValue('brandCode', data?.brandCode)
      setValue('brandName', data?.brandName)
      setValue(
        'sites',
        data.sitesId ? { sitesCode: data.sitesCode, sitesId: data.sitesId, sitesName: data.sitesName } : null
      )
    }
  }, [data, openModal, setValue])

  /* Functions */
  const onSearchSite = debounce((sitesCode: string) => setSiteQueryString(sitesCode), 1000)

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  return (
    <>
      <Dialog
        open={openModal}
        onClose={toggle}
        aria-labelledby='alert-dialog-slide-title'
        fullWidth
        TransitionProps={{
          onExited: () => {
            setIsClosingModal(false)
            reset({
              brandCode: '',
              brandName: ''
            })
          }
        }}
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Edit Brand
          </Typography>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={12}>
                  <Box display='flex' gap={2}>
                    <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                      <Typography color='#4C4E64AD'>Brand Code</Typography>
                      <Typography color='#4C4E64AD'>:</Typography>
                    </Box>
                    <Typography>{data?.brandCode || '-'}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={12}>
                  <TextField
                    label='Brand Name'
                    id='outlined-search'
                    className='form-control'
                    fullWidth
                    placeholder='Enter Brand Name'
                    {...register('brandName', {
                      required: 'This is required'
                    })}
                    error={get(errors, 'brandName.message', '') === '' ? false : true}
                    helperText={get(errors, 'brandName.message', undefined)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} sm={12}>
                  <Controller
                    control={control}
                    name='sites'
                    rules={{ required: true }}
                    defaultValue={null}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={siteList?.data ?? []}
                        getOptionLabel={(option: IListSite) => `${option.sitesCode} - ${option.sitesName}` || ''}
                        isOptionEqualToValue={(option, value) => option.sitesId == value.sitesId}
                        onChange={(_, value) => onChange(value)}
                        disabled
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Site Code'
                            onChange={e => onSearchSite(e.target.value)}
                            onBlur={() => onSearchSite('')}
                            error={Boolean(errors?.sites)}
                            helperText={errors?.sites ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <LoadingButton
                size='large'
                color='secondary'
                variant='outlined'
                loading={isClosingModal}
                onClick={() => {
                  toggle?.()
                  setIsClosingModal(true)
                }}
              >
                Cancel
              </LoadingButton>
              <LoadingButton size='large' type='submit' variant='contained' loading={isLoading}>
                Submit
              </LoadingButton>
            </Box>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalEdit
