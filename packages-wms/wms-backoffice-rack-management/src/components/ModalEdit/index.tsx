/* React Imports */
import React, { useCallback, useEffect } from 'react'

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
  InputAdornment
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { isEmpty } from 'lodash'
import { NumericFormat } from 'react-number-format'

/* Type Imports */
import type { TFormEditLevel, TLevelList } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  data: TLevelList | null
  onUpdateLevel: (data: TLevelList) => void
}

const ModalEdit: React.FC<IProps> = props => {
  const { openModal, toggle, data, onUpdateLevel } = props

  /* Hooks */
  const {
    setValue,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<TFormEditLevel>()

  /* Effects */
  useEffect(() => {
    if (openModal && !isEmpty(data)) {
      setValue('editLevel', data)
    }
  }, [data, openModal, setValue])

  /* Functions */
  const onSubmit = useCallback(
    (data: TFormEditLevel) => {
      onUpdateLevel(data.editLevel)
    },
    [onUpdateLevel]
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
            toggle
          }
        }}
      >
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h4' component='span' sx={{ mb: 2 }}>
            Edit Level
          </Typography>
        </DialogTitle>
        <Grid container spacing={5}>
          <DialogContent sx={{ padding: 10 }}>
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name={`editLevel.levelName`}
                  rules={{
                    required: {
                      value: true,
                      message: 'This Is Required'
                    }
                  }}
                  render={({ field: { onChange, value, ...rest } }) => (
                    <TextField
                      {...rest}
                      value={value}
                      fullWidth
                      label='Input Level Name'
                      onChange={onChange}
                      error={Boolean(errors.editLevel?.levelName)}
                      helperText={errors.editLevel?.levelName?.message}
                      disabled={Boolean(data?.rackId)}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name={`editLevel.capacity`}
                  rules={{
                    required: {
                      value: true,
                      message: 'This Is Required'
                    }
                  }}
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      fullWidth
                      className='form-control'
                      customInput={TextField}
                      thousandSeparator=','
                      label='Input Capacity'
                      allowNegative={false}
                      decimalScale={2}
                      onValueChange={({ floatValue }) => {
                        onChange(floatValue)
                      }}
                      error={Boolean(errors.editLevel?.capacity)}
                      helperText={errors.editLevel?.capacity?.message}
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Kg </InputAdornment>
                      }}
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
              onClick={() => {
                toggle()
              }}
            >
              Cancel
            </LoadingButton>
            <LoadingButton size='large' type='submit' variant='contained' onClick={handleSubmit(onSubmit)}>
              Submit
            </LoadingButton>
          </Box>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ModalEdit
