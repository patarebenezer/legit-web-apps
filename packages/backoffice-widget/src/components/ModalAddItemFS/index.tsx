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
import { get, isEmpty } from 'lodash'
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

interface IProps {
  openModal: boolean
  toggle?: () => void
  options: [key: string] | any
  optionsBrand: [key: string] | any
  optionsCustomerGroup: optionTypeCustomerGroup[] | any
  setFormData: (_val: IFormInput) => void
  optionsContent: any
  fetchingSubmit: any
  validFromPage: any
  validToPage: any
  setLinkImage: any
  linkImage: any
  setCustomerGroupValue: any
  customerGroupValue: any
}

export function ModalAddItemVideo(props: IProps) {
  const {
    openModal,
    toggle,
    options,
    optionsBrand,
    setFormData,
    optionsContent,
    fetchingSubmit,
    optionsCustomerGroup,
    validFromPage,
    validToPage,
    linkImage,
    setLinkImage,
    customerGroupValue,
    setCustomerGroupValue
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)
  const [dataOptionsBrand, setDataOptionsBrand] = useState<any>([])
  const [dataListBrand, setDataListBrand] = useState<any>([])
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
        position: '',
        validFrom: '',
        validTo: ''
      })
      setLinkImage(null)
      setDataListBrand([])
      setCustomerGroupValue([])
    }
  }, [openModal, reset, setLinkImage, setCustomerGroupValue])

  useEffect(() => {
    if (!isEmpty(optionsBrand)) {
      let brands = []
      brands.push({ brandName: 'Select All', brandId: 0 })
      for (let key1 in optionsBrand) {
        brands.push(optionsBrand[key1])
      }
      setDataOptionsBrand(brands)
    }
  }, [optionsBrand])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      setFormData(data)
    },
    [setFormData]
  )

  const onChangeBrands = useCallback(
    (values: any) => {
      let dataBrand = []
      let dataBrandId = []
      let dataBrandName = []
      for (let key in values) {
        if (values[key] === 'Select All' || values[key]?.brandName === 'Select All') {
          dataBrand = []
          dataBrandId = []
          dataBrandName = []
          for (let key in optionsBrand) {
            dataBrand.push(optionsBrand[key].brandName)
            dataBrandId.push(optionsBrand[key].brandId)
            dataBrandName.push({
              brandId: optionsBrand[key].brandId,
              brandName: optionsBrand[key].brandName
            })
          }
          break
        } else {
          dataBrand.push(values[key].brandName)
          dataBrandId.push(values[key].brandId)
          dataBrandName.push({
            brandId: values[key].brandId,
            brandName: values[key].brandName
          })
        }
      }
      if (optionsBrand?.length === dataBrandName.length) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else if (values.some((e: any) => e.brandId === 0)) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else {
        setDataListBrand(dataBrandName)
      }
      setValue('brandsId', dataBrandId)
      setValue('brandsName', dataBrand)
    },
    [setValue, optionsBrand]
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
            <Typography variant='body2'>Add item promo / event widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid item xs={12}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <TextField
                        {...register('name', {
                          required: 'This is required.'
                        })}
                        fullWidth
                        className='form-control'
                        placeholder='Enter Name'
                        label='Name'
                        size='small'
                        color='error'
                        error={get(errors, 'name.message', '') === '' ? false : true}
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
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={optionsCustomerGroup || []}
                        multiple
                        value={customerGroupValue}
                        onChange={(e, values) => onChangeCustomerGroup(values)}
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
                        getOptionLabel={(options: any) => options.groupName || options}
                        sx={{ width: '100%' }}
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
                            error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        options={dataOptionsBrand || []}
                        value={dataOptionsBrand?.filter((_e: { brandId: number }) =>
                          dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                        )}
                        onChange={(e, values) => onChangeBrands(values)}
                        getOptionLabel={(options: any) => options.brandName || options}
                        sx={{ width: '100%' }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Brands'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Brands'
                            color='error'
                            error={get(errors, 'brands.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={optionsContent?.data}
                        sx={{ width: '100%' }}
                        onChange={(event, value) => setValue('contentId', value?.contentId ?? '')}
                        getOptionLabel={(options: any) => options.contentName || options}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Choose Mapping CMS'
                            size='small'
                            label='Mapping CMS'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                          />
                        )}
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
    openModal,
    toggle,
    handleSubmit,
    onSubmit,
    register,
    errors,
    validFromPage,
    validFromChild,
    optionsCustomerGroup,
    customerGroupValue,
    dataOptionsBrand,
    optionsContent?.data,
    setLinkImage,
    linkImage,
    fetchingSubmit,
    onChangeCustomerGroup,
    filter,
    dataListBrand,
    onChangeBrands,
    setValue
  ])

  return renderMain
}

export default ModalAddItemVideo
