import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  FormHelperText,
  TextField,
  Grid,
  Typography,
  DialogActions,
  InputAdornment,
  Button,
  Box,
  DialogContentText
} from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { get, unionBy } from 'lodash'
import { NumericFormat } from 'react-number-format'

interface IFormInput {
  variantName: string
  price: number | null
  isActive: boolean
  variantCatId: string
}

interface optionsType {
  name: string
  id?: number
  isActive?: boolean
  valueName?: string //buat modal
}
interface IFormInputCategory {
  variantCatName: string
  isActive: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: optionsType[]
  variantNames: any
  setVariantName: any
  setFormData: (_val: IFormInput) => void
  fetchingSubmit: any
  setFormDataCategory: (_val: IFormInputCategory) => void
}

export function ModalAddCategory(props: IProps) {
  const { openModal, toggle, setVariantName, variantNames, fetchingSubmit, options, setFormData, setFormDataCategory } =
    props
  const [value, setValue] = useState<optionsType | null>(null)
  const [open, toggleOpen] = useState<boolean>(false)
  const {
    register,
    handleSubmit,
    reset,
    setValue: setVal,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      variantName: '',
      price: 0,
      isActive: true,
      variantCatId: ''
    }
  })
  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setVariantName(event.target.value)
      setVal('variantName', event.target.value)
    },
    [setVal, setVariantName]
  )

  useEffect(() => {
    if (openModal) {
      reset({
        variantName: '',
        price: null,
        isActive: true,
        variantCatId: ''
      })
    }
  }, [openModal, reset])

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
    setFormDataCategory({
      variantCatName: dialogValue.name,
      isActive: true
    })
    setDialogValue({
      name: dialogValue.name
    })
    handleClose()
  }

  const filterOptions = createFilterOptions<optionsType>({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.name
  })

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Variant
            </Typography>
            <Typography variant='body2'>Add variant master.</Typography>
          </DialogTitle>
          <form>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      label='Variant Name'
                      id='outlined-search'
                      value={variantNames}
                      className='form-control'
                      required
                      fullWidth
                      onChange={handleChange}
                      placeholder='Enter Variant Name'
                      color='error'
                      error={get(errors, 'variantName.message', '') === '' ? false : true}
                    />
                    {errors.variantName && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.variantName.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      value={value}
                      fullWidth
                      onChange={(event, newValue) => {
                        if (typeof newValue === 'string') {
                          // timeout to avoid instant validation of the dialog's form.
                          setTimeout(() => {
                            toggleOpen(true)
                            setDialogValue({
                              name: newValue
                            })
                          })
                        } else if (newValue && newValue.name && !newValue.id) {
                          toggleOpen(true)
                          setDialogValue({
                            name: newValue.valueName ?? ''
                          })
                        } else {
                          setValue(newValue)
                        }
                      }}
                      filterOptions={(options, params) => {
                        const filtered = filterOptions(options, params)

                        if (params.inputValue !== '') {
                          filtered.push({
                            name: `Add "${params.inputValue}"`,
                            valueName: params.inputValue
                          })
                        }
                        return filtered
                      }}
                      id='combo-box-demo'
                      options={unionBy(options, 'name')}
                      getOptionLabel={option => {
                        // e.g value selected with enter, right from the input
                        if (typeof option === 'string') {
                          return option
                        }
                        if (option.name) {
                          return option.name
                        }
                        return option.name
                      }}
                      selectOnFocus
                      clearOnBlur
                      handleHomeEndKeys
                      freeSolo
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('variantCatId', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Variant Category Name'
                          size='small'
                          label='Variant Category Name'
                          id='outlined-search'
                          color='error'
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
                      className='form-control'
                      fullWidth
                      label='Variant Price'
                      type='tel'
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                      }}
                      id='outlined-search'
                      placeholder='Enter Variant Price'
                      color='error'
                      onValueChange={(val: any) => setVal('price', val.floatValue)}
                      error={get(errors, 'price.message', '') === '' ? false : true}
                      {...register('price', {
                        required: 'This is required'
                      })}
                    />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <Button
                  size='large'
                  disabled={fetchingSubmit}
                  type='submit'
                  variant='contained'
                  onClick={handleSubmit(onSubmit)}
                >
                  Add Variant
                </Button>
                <Button size='large' disabled={fetchingSubmit} color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    errors,
    filterOptions,
    fetchingSubmit,
    variantNames,
    handleSubmit,
    handleChange,
    onSubmit,
    openModal,
    options,
    register,
    toggle,
    setVal,
    value
  ])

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
            <Button onClick={handleClose}>Cancel</Button>
            <Button type='submit'>Add</Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}

export default ModalAddCategory
