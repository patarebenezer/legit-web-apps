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
import { Dropzone } from '../index'
import { get } from 'lodash'
import moment from 'moment'
interface IFormInput {
  itemId: any
  widgetId: number | null
  name: any
  url?: string | null
  linkUrl?: string | null
  lineUpName: any
  time?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionTypeProduct {
  productId: string
  productName: string
  productDetail: string
  imageUrl: string
  price?: number | null
  productOutletPrices: string
  productGroup: string
  brandNames: string
  outletNames: string
  templateName: string
  menuCategoriesOutlet: string
  categoriesGeneral: string
  hasVariant: boolean
  preferences: string
  isActive: boolean
  label: null
  totalFavourites: number
  isFavouritedByUser: boolean
}
interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string] | any
  setFormData: (_val: IFormInput) => void
  setLinkImage: any
  linkImage: any
  validFromPage: any
  validToPage: any
  fetchingSubmit: any
}

export function ModalAddItem(props: IProps) {
  const {
    openModal,
    toggle,
    options,
    setFormData,
    fetchingSubmit,
    linkImage,
    setLinkImage,
    validFromPage,
    validToPage
  } = props
  const [inputValue, setInputValue] = useState('')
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
      brandsId: [],
      brandsName: [],
      linkUrl: '',
      lineUpName: '',
      time: '',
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
        time: '',
        position: '',
        validFrom: '',
        brandsId: [],
        brandsName: [],
        validTo: ''
      })
      setLinkImage(null)
    }
  }, [openModal, reset, setLinkImage])

  const renderOptions = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.productId}>
        {option.productName} - {option.menuCode} - {option.external_id}
      </li>
    )
  }

  const filterOptionsProduct = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeProduct) => option.productName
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
              Add Item
            </Typography>
            <Typography variant='body2'>Add item widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <Autocomplete
                        multiple
                        disablePortal
                        id='combo-box-demo'
                        options={options || []}
                        defaultValue={[]}
                        renderOption={renderOptions}
                        getOptionLabel={(options: any) => options.productName}
                        filterOptions={filterOptionsProduct}
                        onChange={(e, values) => setValue('name', values)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Choose Product Name'
                            label='Product Name'
                            size='small'
                            color='error'
                            error={get(errors, 'name.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validFrom', {
                          required: 'This is required.'
                        })}
                        id='datetime-local'
                        label='Valid From'
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        onChange={(e: any) => {
                          setValidFromChild(e.target.value)
                        }}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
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
                      <Typography variant='body1'>Upload Image</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button color='primary' disabled={fetchingSubmit} type='submit' variant='contained'>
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
    handleSubmit,
    onSubmit,
    openModal,
    register,
    toggle,
    filterOptionsProduct,
    options,
    setValue,
    fetchingSubmit,
    linkImage,
    setLinkImage,
    validFromPage,
    validToPage,
    validFromChild
  ])

  return renderMain
}

export default ModalAddItem
