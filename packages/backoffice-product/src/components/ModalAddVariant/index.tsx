import React, { useCallback, useEffect, useMemo, useState } from 'react'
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
  Box,
  DialogContentText
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'

interface IFormInput {
  variantCatId: string
}

interface optionsType {
  name: string
  id?: number
  isActive?: boolean
  valueName?: string //buat modal
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: optionsType[]
  setFormData: (_val: IFormInput) => void
  fetchingSubmit: any
}

export function ModalAddVariant(props: IProps) {
  const { openModal, toggle, options, setFormData, fetchingSubmit } = props

  const [open, toggleOpen] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      variantCatId: ''
    }
  })

  useEffect(() => {
    if (openModal && options) {
      reset({
        variantCatId: ''
      })
    }
  }, [openModal, options, reset])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const handleClose = () => {
    setDialogValue({
      name: ''
    })
    toggleOpen(false)
  }

  const [dialogValue, setDialogValue] = useState({
    name: ''
  })

  const handleSubmitAdd = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDialogValue({
      name: dialogValue.name
    })
    handleClose()
  }

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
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
              Add Variant
            </Typography>
            <Typography variant='body2'>Add variant product.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <FormControl fullWidth sx={{ mb: 5 }}>
                    <Autocomplete
                      disablePortal
                      getOptionLabel={(options: any) => options.name}
                      id='combo-box-demo'
                      renderOption={renderOptions}
                      options={options}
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
                  <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                    <Box className='demo-space-x'>
                      <Button size='large' type='submit' variant='contained'>
                        Add Variant
                      </Button>
                      <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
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
  }, [errors, handleSubmit, onSubmit, openModal, options, register, toggle])

  return (
    <>
      {renderMain}

      <Dialog open={open} onClose={handleClose}>
        <form onSubmit={handleSubmitAdd}>
          <DialogTitle>Add a new category</DialogTitle>
          <DialogContent>
            <DialogContentText>Did you miss any category in our list? Please, add it!</DialogContentText>
            <TextField
              autoFocus
              margin='dense'
              id='name'
              value={dialogValue.name}
              onChange={event =>
                setDialogValue({
                  ...dialogValue,
                  name: event.target.value
                })
              }
              label='Name Category'
              type='text'
              variant='standard'
            />
          </DialogContent>
          <DialogActions>
            <Button disabled={fetchingSubmit} type='submit'>
              Add
            </Button>
            <Button disabled={fetchingSubmit} onClick={handleClose}>
              Cancel
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalAddVariant
