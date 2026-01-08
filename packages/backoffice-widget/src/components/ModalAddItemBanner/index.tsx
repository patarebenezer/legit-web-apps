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
  lineUpName: any
  url?: string | null
  linkUrl?: string | null
  time?: string | null
  customerGroup?: string | null
  position?: string | null
  validFrom: string
  validTo: string
  brandsId: any | null
  brandsName: any | null
  contentId: any | null
}

interface optionTypeCustomerGroup {
  id: string | null
  groupName: string | null
  groupDescription: string | null
  status: string | null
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
  optionsCustomerGroup: optionTypeCustomerGroup[] | any
  setFormData: (_val: IFormInput) => void
  setLinkImage: any
  linkImage: any
  validFromPage: any
  validToPage: any
  fetchingSubmit: any
  setCustomerGroupValue: any
  customerGroupValue: any
}

export function ModalAddItemBanner(props: IProps) {
  const {
    openModal,
    toggle,
    options,
    setFormData,
    optionsCustomerGroup,
    linkImage,
    setLinkImage,
    validFromPage,
    fetchingSubmit,
    validToPage,
    customerGroupValue,
    setCustomerGroupValue
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)
  const filter = createFilterOptions()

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
      brandsId: [],
      lineUpName: '',
      brandsName: [],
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
        brandsId: [],
        brandsName: [],
        position: '',
        validFrom: '',
        validTo: ''
      })
      setLinkImage(null)
      setCustomerGroupValue([])
    }
  }, [openModal, reset, setLinkImage, setCustomerGroupValue])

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

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerGroupValue(['Select All'])
        setValue('customerGroup', 'Select All')
      } else {
        setCustomerGroupValue(values?.map((e: any) => e))
        setValue(
          'customerGroup',
          values?.map((e: any) => e?.id)
        )
      }
    },
    [setCustomerGroupValue, setValue]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Item
            </Typography>
            <Typography variant='body2'>Add item banner widget.</Typography>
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
                        // getOptionLabel={option => `${option.productName} - ${option.brandNames} - ${option.price}`}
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
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={optionsCustomerGroup || []}
                        multiple
                        value={customerGroupValue}
                        onChange={(e, values) => onChangeCustomerGroup(values)}
                        getOptionLabel={(options: any) => options.groupName || options}
                        sx={{ width: '100%' }}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return [{ groupName: 'Select All' }, ...filtered]
                        }}
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.id}>
                              {option.groupName}
                            </li>
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('customerGroup', {})}
                            className='form-control'
                            placeholder='Enter Customer Group'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Customer Group'
                            color='error'
                            error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        {...register('validFrom', {
                          required: 'This is required'
                        })}
                        inputProps={{
                          min: moment(validFromPage).format('YYYY-MM-DD')
                        }}
                        onChange={(e: any) => {
                          setValidFromChild(e.target.value)
                        }}
                        id='datetime-local'
                        label='Valid From'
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
                          required: 'This is required'
                        })}
                        id='datetime-local'
                        label='Valid To'
                        disabled={validFromChild === null}
                        inputProps={{
                          min: moment(validFromChild).format('YYYY-MM-DD')
                        }}
                        type='datetime-local'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        color='error'
                        error={get(errors, 'validTo.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Image/Video</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button
                  disabled={linkImage || !fetchingSubmit ? false : true}
                  color='primary'
                  type='submit'
                  variant='contained'
                >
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
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    options,
    filterOptionsProduct,
    optionsCustomerGroup,
    customerGroupValue,
    register,
    validFromPage,
    errors,
    validFromChild,
    setLinkImage,
    linkImage,
    fetchingSubmit,
    setValue,
    onChangeCustomerGroup,
    filter
  ])

  return renderMain
}

export default ModalAddItemBanner
