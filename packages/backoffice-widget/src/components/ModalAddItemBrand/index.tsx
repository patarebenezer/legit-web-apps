import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { get } from 'lodash'
import moment from 'moment'
import { Dropzone } from '../index'

interface IFormInput {
  itemId: any
  widgetId: number | null
  name: any
  url?: string | null
  lineUpName: any
  linkUrl?: string | null
  time?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionsType {
  brandId: number
  brandIdInternal?: string
  brandGroup: string
  brandName: string
  brandLogo?: string
  outlets?: []
  inactiveDatetime?: string | null
  isActive?: boolean
  createdAt?: string | null
  updatedAt?: string | null
}

interface optionTypeBrandReservation {
  brandId: number | null
  brandGroup: string | null
  brandName: string | null
  brandLogo: string | null
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string] | any
  setFormData: (_val: IFormInput) => void
  optionsReservation: optionTypeBrandReservation[] | any
  setLinkImage: any
  linkImage: any
  validFromPage: any
  reservation: any
  validToPage: any
  fetchingSubmit: any
}

export function ModalAddItemBrand(props: IProps) {
  const {
    openModal,
    toggle,
    options,
    setFormData,
    fetchingSubmit,
    reservation,
    optionsReservation,
    linkImage,
    setLinkImage,
    validFromPage,
    validToPage
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      itemId: '',
      widgetId: null,
      name: '',
      url: '',
      linkUrl: '',
      lineUpName: '',
      time: '',
      brandsId: [],
      brandsName: [],
      position: '',
      validFrom: '',
      validTo: ''
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        itemId: '',
        widgetId: null,
        name: '',
        url: '',
        linkUrl: '',
        brandsId: [],
        brandsName: [],

        time: '',
        position: '',
        validFrom: '',
        validTo: ''
      })
      setLinkImage(null)
    }
  }, [openModal, reset, setLinkImage])

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.brandName
  })

  const onSubmit = useCallback(
    (data: IFormInput) => {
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
              Add Item Brand
            </Typography>
            <Typography variant='body2'>Please fill in the item brand widget data correctly.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <Grid container spacing={6}>
                    {reservation === true ? (
                      <>
                        <Grid item xs={12}>
                          <Autocomplete
                            multiple
                            disablePortal
                            id='combo-box-demo'
                            options={optionsReservation || []}
                            defaultValue={[]}
                            getOptionLabel={(options: any) => options.brandName}
                            filterOptions={filterOptions}
                            onChange={(e, values) => setValue('name', values)}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Choose Item Name'
                                label='Item Name'
                                size='small'
                                color='error'
                                error={get(errors, 'name.message', '') === '' ? false : true}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    ) : (
                      <>
                        <Grid item xs={12}>
                          <Autocomplete
                            multiple
                            disablePortal
                            id='combo-box-demo'
                            options={options || []}
                            defaultValue={[]}
                            getOptionLabel={(options: any) => options.brandName}
                            filterOptions={filterOptions}
                            onChange={(e, values) => setValue('name', values)}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Choose Item Name'
                                label='Item Name'
                                size='small'
                                color='error'
                                error={get(errors, 'name.message', '') === '' ? false : true}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validFrom', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        label='Valid From'
                        onChange={(e: any) => {
                          setValidFromChild(e.target.value)
                        }}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
                        }}
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validFrom.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validTo', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        label='Valid To'
                        type='datetime-local'
                        fullWidth
                        disabled={validFromChild === null}
                        inputProps={{
                          min: moment(validFromChild).format('YYYY-MM-DD')
                        }}
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validTo.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Brand Logo</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button color='primary' type='submit' disabled={fetchingSubmit} variant='contained'>
                  Submit
                </Button>
                <Button disabled={fetchingSubmit} onClick={toggle}>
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
    reservation,
    handleSubmit,
    optionsReservation,
    fetchingSubmit,
    onSubmit,
    openModal,
    register,
    toggle,
    options,
    setValue,
    filterOptions,
    setLinkImage,
    linkImage,
    validFromChild,
    validFromPage,
    validToPage
  ])

  return renderMain
}

export default ModalAddItemBrand
