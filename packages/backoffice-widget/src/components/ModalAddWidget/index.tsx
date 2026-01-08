import React, { useMemo, useCallback, useEffect, useState } from 'react'
import {
  Button,
  DialogActions,
  Grid,
  TextField,
  Box,
  DialogContent,
  FormHelperText,
  Dialog,
  DialogTitle,
  Typography,
  InputAdornment
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import moment from 'moment'
import Dropzone from '../Dropzone'
import { get, isEmpty } from 'lodash'
import { useGetDropdownPosition, useGetDropdownView } from 'src/hooks'
import { styled } from '@mui/material/styles'
import { startCase, camelCase } from 'lodash'

interface IFormInput {
  widgetType: string | null
  widgetTitle: string | null
  widgetDescription: string | null
  view: string | null
  ctaButton: string | null
  linkUrl: string | null
  duration: number | null
  validFrom: string | null
  show: any
  listImages: any
  validTo: string | null
  isActive: boolean | null
  excludeCustomerGroup: any
  backgroundImage: string | null
  mealTime: string | null
  customerGroup: any
  isSortPreference: boolean | null
  dineInMode: boolean | null
  splashImage: string | null
  popupImage: string | null
  limitShowPopup: number | null
  smallBannerImage: string | null
}
interface optionTypeCustomerGroup {
  id: string
  groupDescription: string
  groupName: string
  sourceData: Date
  status: Date
  generateGroup: any
}
interface optionTypeEvent {
  id: string
  name: string
}
interface optionTypeBrand {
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
interface IAdditionalSplash {
  linkUrlImage: string | null
}

const ImgStyled = styled('img')(({ theme }) => ({
  width: 24,
  height: 24,
  borderRadius: 12,
  marginTop: theme.spacing(-1.5)
}))

interface IProps {
  openModal: boolean
  toggle?: () => void
  setFormData: (_val: IFormInput) => void
  options: [key: string] | any
  optionsMealTime: [key: string] | any
  optionsCustGroup: optionTypeCustomerGroup[]
  optionsBrand: optionTypeBrand[]
  optionsEvent: optionTypeEvent[]
  linkImageBackground: any
  setLinkImageBackground: any
  linkImageSplashScreen: any
  setLinkImageSplashScreen: any
  fetchingSubmit: any
  customerGroupValue: any
  setCustomerGroupValue: any
  setLinkImagePopUp: any
  linkImagePopUp: any
  linkImageSmallBanner: any
  setLinkImageSmallBanner: any
  optionsScreen: [key: string] | any
}

const positionOptions = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
  { label: '7', value: 7 },
  { label: '8', value: 8 },
  { label: '9', value: 9 },
  { label: '10', value: 10 }
]

interface IAdditionalObj {
  screen?: string
  position?: number
  brandId?: number | null
  eventId?: string | null
}

const showOnOptions = [
  { label: 'Delivery', value: 'DELIVERY' },
  { label: 'Home Page', value: 'HOME_SCREEN' },
  { label: 'Explore', value: 'EXPLORE' },
  { label: 'Reservation', value: 'RESERVATION' },
  { label: 'Pickup', value: 'PICKUP' }
]

export function ModalAddWidget(props: IProps) {
  const {
    openModal,
    toggle,
    setFormData,
    optionsCustGroup,
    setLinkImageBackground,
    linkImageBackground,
    options,
    optionsMealTime,
    fetchingSubmit,
    setLinkImageSplashScreen,
    linkImageSplashScreen,
    setCustomerGroupValue,
    customerGroupValue,
    linkImagePopUp,
    setLinkImagePopUp,
    linkImageSmallBanner,
    optionsEvent,
    optionsBrand,
    setLinkImageSmallBanner,
    optionsScreen
  } = props
  const [validFromChild, setValidFromChild] = useState<any>(null)
  const [widgetCategory, setWidgetCategory] = useState<string>('')
  const [pagePosition, setPagePosition] = useState<string>('')
  const [positionDelivery, setPositionDelivery] = useState<any>([])
  const [positionPickup, setPositionPickup] = useState<any>([])
  const [positionReservation, setPositionReservation] = useState<any>([])
  const [positionHome, setPositionHome] = useState<any>([])
  const [positionExplore, setPositionExplore] = useState<any>([])
  const filter = createFilterOptions()
  const { data: listPosition } = useGetDropdownPosition({ page: pagePosition })
  const { data: listView, refetch } = useGetDropdownView()
  const [dataOptions, setDataOptions] = useState<any>([])
  const [dataOptionsScreen, setDataOptionsScreen] = useState<any>([])
  const [dataOptionsSplashScreen, setDataOptionsSplashScreen] = useState<any>([])
  const [dataOptionsPopUp, setDataOptionsPopUp] = useState<any>([])
  const [dataOptionsSmallBanner, setDataOptionsSmallBanner] = useState<any>([])
  const [additionalDatas, setAdditionalDatas] = useState<IAdditionalObj[]>([
    {
      screen: '',
      position: 0,
      brandId: null,
      eventId: null
    }
  ])
  const [additionalImageSplash, setAdditionalImageSplash] = useState<IAdditionalSplash[]>([
    {
      linkUrlImage: null
    }
  ])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      widgetType: '',
      widgetDescription: '',
      view: 'DEFAULT_VIEW',
      validFrom: '',
      validTo: '',
      isActive: null,
      ctaButton: '',
      duration: null,
      backgroundImage: '',
      mealTime: '',
      customerGroup: '',
      widgetTitle: '',
      isSortPreference: false
    }
  })

  const watchState = watch()

  useEffect(() => {
    if (openModal) {
      reset({
        widgetType: '',
        widgetDescription: '',
        widgetTitle: '',
        view: 'DEFAULT_VIEW',
        validFrom: '',
        validTo: '',
        isActive: true,
        ctaButton: '',
        linkUrl: '',
        duration: null,
        backgroundImage: '',
        mealTime: '',
        customerGroup: '',
        isSortPreference: false
      })
      setWidgetCategory('')
      setAdditionalDatas([
        {
          screen: '',
          position: 0,
          brandId: null,
          eventId: null
        }
      ])
      setAdditionalImageSplash([
        {
          linkUrlImage: null
        }
      ])
      refetch()
    }
  }, [openModal, refetch, reset])

  useEffect(() => {
    if (pagePosition === 'delivery') {
      setPositionDelivery(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'pickup') {
      setPositionPickup(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'home') {
      setPositionHome(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'explore') {
      setPositionExplore(listPosition?.data?.map((e: any) => e))
    }
    if (pagePosition === 'reservation') {
      setPositionReservation(listPosition?.data?.map((e: any) => e))
    }
  }, [listPosition?.data, pagePosition])

  const toPascalCase = (str: any) => {
    return startCase(camelCase(str)).replace(/ /g, ' ')
  }

  useEffect(() => {
    if (!isEmpty(listView?.data)) {
      let view = []
      for (let key4 in listView?.data) {
        view.push({ id: key4, value: listView?.data[key4], label: toPascalCase(listView?.data[key4]) })
      }
      setDataOptions(view)
    }
  }, [listView?.data])

  useEffect(() => {
    if (!isEmpty(optionsScreen)) {
      let screen: any = []
      let splashScreen: any = []
      let popUp: any = []
      let smallBanner: any = []
      for (let key in optionsScreen) {
        if (key < '5') {
          screen.push({ key: key, value: optionsScreen[key], label: toPascalCase(optionsScreen[key]) })
        }
        if (key === '0') {
          splashScreen.push({ key: key, value: optionsScreen[key], label: toPascalCase(optionsScreen[key]) })
        }
        if (key === '0' || key === '5' || key === '6') {
          popUp.push({ key: key, value: optionsScreen[key], label: toPascalCase(optionsScreen[key]) })
        }
        if (key === '0' || key === '1' || key === '3' || key === '4' || key === '5' || key === '7' || key === '8') {
          smallBanner.push({ key: key, value: optionsScreen[key], label: toPascalCase(optionsScreen[key]) })
        }
      }
      setDataOptionsScreen(screen)
      setDataOptionsSplashScreen(splashScreen)
      setDataOptionsPopUp(popUp)
      setDataOptionsSmallBanner(smallBanner)
    }
  }, [optionsScreen])

  const onSubmit = useCallback(
    (data: IFormInput) => {
      const newData: any = { ...data }
      newData.show = additionalDatas

      if (additionalImageSplash && additionalImageSplash.every(item => item && item.linkUrlImage !== null)) {
        newData.listImages = additionalImageSplash.map(item => item.linkUrlImage)
      } else {
        newData.listImages = null
      }

      setFormData(newData)
    },
    [additionalDatas, additionalImageSplash, setFormData]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerGroupValue(['Select All'])
        setValue('customerGroup', 'Select All')
      } else {
        setCustomerGroupValue(values?.map((e: any) => e))
        setValue('customerGroup', values?.map((e: any) => e?.id))
      }
    },
    [setValue, setCustomerGroupValue]
  )

  const filterOptionsCustomerGroup = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionTypeCustomerGroup) => option.groupName
  })

  const addAdditionalDatas = useCallback(() => {
    setAdditionalDatas([
      ...additionalDatas,
      {
        screen: '',
        position: 0,
        brandId: null,
        eventId: null
      }
    ])
  }, [additionalDatas])

  const removeAdditionalData = useCallback(
    (index: number) => {
      const fields = [...additionalDatas]
      fields.splice(index, 1)
      setAdditionalDatas(fields)
    },
    [additionalDatas]
  )

  const handleChange = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.value, ['position']: 0, brandId: null, eventId: null }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
      if (from === 'screen' && value?.value === 'DELIVERY') {
        setPagePosition('delivery')
      }
      if (from === 'screen' && value?.value === 'HOME_SCREEN') {
        setPagePosition('home')
      }
      if (from === 'screen' && value?.value === 'EXPLORE') {
        setPagePosition('explore')
      }
      if (from === 'screen' && value?.value === 'PICKUP') {
        setPagePosition('pickup')
      }
      if (from === 'screen' && value?.value === 'RESERVATION') {
        setPagePosition('reservation')
      }
    },
    [additionalDatas]
  )

  const handleChangePosition = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const handleChangeBrand = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.brandId }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const handleChangeEvent = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalDatas = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.id }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalDatas)
    },
    [additionalDatas]
  )

  const addAdditionalSplash = useCallback(() => {
    setAdditionalImageSplash([
      ...additionalImageSplash,
      {
        linkUrlImage: null
      }
    ])
  }, [additionalImageSplash])

  const removeAdditionalSplash = useCallback(
    (index: number) => {
      const fields = [...additionalImageSplash]
      fields.splice(index, 1)
      setAdditionalImageSplash(fields)
    },
    [additionalImageSplash]
  )

  const handleChangeImage = useCallback(
    (index: number, image: any) => {
      const newAdditionalDatas = additionalImageSplash.map((item, i) => {
        if (index === i) {
          return { ...item, linkUrlImage: image?.data?.data?.link ? image?.data?.data?.link : image }
        }
        return item
      })
      setAdditionalImageSplash(newAdditionalDatas)
    },
    [additionalImageSplash]
  )

  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Item
            </Typography>
            <Typography variant='body2'>Add item widget.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  {(widgetCategory === 'Image Carousel With Background' ||
                    widgetCategory === 'Image Carousel' ||
                    widgetCategory === 'Grid Thumbnail' ||
                    widgetCategory === 'Ticket' ||
                    widgetCategory === 'Video') && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Widget Title'
                        fullWidth
                        placeholder='Enter Widget Title'
                        {...register('widgetTitle', {
                          required:
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Ticket' ||
                            widgetCategory === 'Video'
                        })}
                        color='error'
                        error={get(errors, 'widgetTitle.message', '') === '' ? false : true}
                      />
                      {errors.widgetTitle && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetTitle.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Widget Description'
                      fullWidth
                      placeholder='Enter Widget Description'
                      {...register('widgetDescription', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'widgetDescription.message', '') === '' ? false : true}
                    />
                    {errors.widgetDescription && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetDescription.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={
                      widgetCategory === 'Main Banner' ||
                      widgetCategory === 'Image Carousel' ||
                      widgetCategory === 'Grid Thumbnail' ||
                      widgetCategory === 'Image Carousel With Background'
                        ? 6
                        : 12
                    }
                  >
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={options || []}
                      sx={{ width: '100%' }}
                      onChange={(event, value: any) => {
                        setWidgetCategory(value)
                        setAdditionalDatas([{}])
                        setValue('view', '')
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('widgetType', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Widget Category'
                          size='small'
                          label='Widget Category'
                          color='error'
                          error={get(errors, 'widgetType.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.widgetType && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.widgetType.message}</FormHelperText>
                    )}
                  </Grid>
                  {(widgetCategory === 'Main Banner' ||
                    widgetCategory === 'Image Carousel' ||
                    widgetCategory === 'Grid Thumbnail' ||
                    widgetCategory === 'Image Carousel With Background') && (
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={
                          (widgetCategory === 'Main Banner'
                            ? dataOptions
                                ?.filter((e: any) => e?.value !== 'TOP_PLU')
                                ?.filter((e: any) => e?.value !== 'EVENT')
                                ?.filter((e: any) => e?.value !== 'PREFERENCE_PROMO')
                            : widgetCategory === 'Image Carousel' ||
                              widgetCategory === 'Grid Thumbnail' ||
                              widgetCategory === 'Image Carousel With Background'
                            ? dataOptions
                            : dataOptions?.filter((e: any) => e?.value !== 'EVENT')) || []
                        }
                        sx={{ width: '100%' }}
                        value={watchState?.view ? dataOptions?.find((e: any) => e?.value === watchState?.view) : null}
                        getOptionLabel={(options: any) => options.label}
                        {...register('view', {
                          required:
                            (widgetCategory === 'Main Banner' ||
                              widgetCategory === 'Image Carousel' ||
                              widgetCategory === 'Grid Thumbnail' ||
                              widgetCategory === 'Image Carousel With Background') &&
                            'This is required.'
                        })}
                        onChange={(event, value) => setValue('view', value?.value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Choose View Type'
                            size='small'
                            label='View Type'
                            color='error'
                            InputLabelProps={{ shrink: true }}
                          />
                        )}
                      />
                    </Grid>
                  )}
                  {widgetCategory === 'Splash Screen' && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Duration'
                        fullWidth
                        onKeyPress={event => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position='end'>
                              <Typography
                                sx={{
                                  color: '#9ea0ab',
                                  marginRight: 3
                                }}
                              >
                                Second
                              </Typography>
                            </InputAdornment>
                          )
                        }}
                        placeholder='Enter Duration'
                        {...register('duration', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'duration.message', '') === '' ? false : true}
                      />
                      {errors.duration && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.duration.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                  {widgetCategory === 'Pop Up Banner' && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Show Per Day'
                        fullWidth
                        onKeyPress={event => {
                          if (!/[0-9]/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        placeholder='Enter Show Per Day'
                        {...register('limitShowPopup', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'limitShowPopup.message', '') === '' ? false : true}
                      />
                      {errors.limitShowPopup && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.limitShowPopup.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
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
                      inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                      color='error'
                      error={get(errors, 'validFrom.message', '') === '' ? false : true}
                    />
                    {errors.validFrom && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.validFrom.message}</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      {...register('validTo', {
                        required: 'This is required.'
                      })}
                      id='datetime-local'
                      label='Valid To'
                      disabled={validFromChild === null}
                      type='datetime-local'
                      fullWidth
                      InputLabelProps={{
                        shrink: true
                      }}
                      inputProps={{
                        min: moment(validFromChild).format('YYYY-MM-DDTHH:mm')
                      }}
                      color='error'
                      error={get(errors, 'validTo.message', '') === '' ? false : true}
                    />
                    {errors.validTo && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.validTo.message}</FormHelperText>
                    )}
                  </Grid>
                  {(widgetCategory === 'Image Carousel' ||
                    widgetCategory === 'Grid Thumbnail' ||
                    widgetCategory === 'Image Carousel With Background' ||
                    widgetCategory === 'Listing Category' ||
                    widgetCategory === 'Main Banner') && (
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={optionsMealTime}
                        sx={{ width: '100%' }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('mealTime', {
                              required:
                                widgetCategory === 'Image Carousel' ||
                                widgetCategory === 'Grid Thumbnail' ||
                                widgetCategory === 'Image Carousel With Background' ||
                                widgetCategory === 'Listing Category' ||
                                widgetCategory === 'Main Banner'
                            })}
                            className='form-control'
                            InputLabelProps={{ shrink: true }}
                            placeholder='Choose Meal Time'
                            size='small'
                            color='error'
                            label='Meal Time'
                            error={get(errors, 'mealTime.message', '') === '' ? false : true}
                          />
                        )}
                      />
                      {errors.mealTime && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mealTime.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      value={customerGroupValue}
                      options={optionsCustGroup || []}
                      onChange={(e, values) => {
                        onChangeCustomerGroup(values)
                      }}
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
                    {errors.customerGroup && (
                      <FormHelperText sx={{ color: 'error.main' }}>This is required</FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Autocomplete
                      disablePortal
                      multiple
                      id='combo-box-demo'
                      options={optionsCustGroup || []}
                      onChange={(_, values) => setValue('excludeCustomerGroup', values)}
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
                          className='form-control'
                          placeholder='Enter Exclude Customer Group'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Exclude Customer Group'
                          color='error'
                          error={get(errors, 'excludeCustomerGroup.message', '') === '' ? false : true}
                        />
                      )}
                    />
                  </Grid>
                  {widgetCategory === 'Ticket' && (
                    <>
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='CTA Button Name'
                          fullWidth
                          placeholder='Enter CTA Button Name'
                          {...register('ctaButton', {
                            required: 'This is required'
                          })}
                          color='error'
                          error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                        />
                        {errors.ctaButton && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.ctaButton.message}</FormHelperText>
                        )}
                      </Grid>
                    </>
                  )}
                  {(widgetCategory === 'Small Banner' || widgetCategory === 'Pop Up Banner') && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Link Url'
                        fullWidth
                        placeholder='Enter Link Url'
                        {...register('linkUrl', {})}
                        color='error'
                        error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                      />
                      {errors.linkUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                  {(widgetCategory === 'Image Carousel With Background' || widgetCategory === 'Ticket') && (
                    <Grid item xs={12}>
                      <Typography variant='body1'>Image Background</Typography>
                      <Dropzone setLinkImage={setLinkImageBackground} linkImage={linkImageBackground} />
                    </Grid>
                  )}
                  {widgetCategory === 'Splash Screen' && (
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Link URL / Event Id'
                        fullWidth
                        placeholder='Enter Link URL / Event Id'
                        {...register('linkUrl', {})}
                        color='error'
                        error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                      />
                      {errors.linkUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                      )}
                    </Grid>
                  )}
                  {widgetCategory === 'Splash Screen' && (
                    <Grid item xs={12}>
                      <Typography variant='body1'>Splash Image</Typography>
                      <Dropzone setLinkImage={setLinkImageSplashScreen} linkImage={linkImageSplashScreen} />
                    </Grid>
                  )}
                  {widgetCategory === 'Pop Up Banner' && (
                    <Grid item xs={12}>
                      <Typography variant='body1'>Pop Up Banner</Typography>
                      <Dropzone setLinkImage={setLinkImagePopUp} linkImage={linkImagePopUp} />
                    </Grid>
                  )}
                  {widgetCategory === 'Small Banner' && (
                    <Grid item xs={12}>
                      <Typography variant='body1'>Small Banner Image</Typography>
                      <Dropzone setLinkImage={setLinkImageSmallBanner} linkImage={linkImageSmallBanner} />
                    </Grid>
                  )}
                  {widgetCategory === 'Splash Screen' && (
                    <Grid item xs={12}>
                      {additionalImageSplash?.map((field: any, index: any) => (
                        <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                          <Grid item xs={12} sm={10}>
                            <Typography variant='body1'>{`Image ${index + 1}`}</Typography>
                            <Dropzone
                              setLinkImage={(linkUrlImage: any) => {
                                handleChangeImage(index, linkUrlImage)
                              }}
                              linkImage={field.linkUrlImage}
                            />
                          </Grid>
                          <Grid
                            item
                            xs={12}
                            sm={2}
                            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                          >
                            <Box className='demo-space-x'>
                              {additionalImageSplash && additionalImageSplash?.length > 1 && (
                                <ImgStyled
                                  sx={{ mr: 1 }}
                                  src={'/images/icon/icon-remove-group.png'}
                                  alt='Icon Remove'
                                  onClick={() => removeAdditionalSplash(index)}
                                />
                              )}
                              {additionalImageSplash?.length - 1 === index && (
                                <ImgStyled
                                  src={'/images/icon/icon-add-group.png'}
                                  alt='Icon Add'
                                  onClick={addAdditionalSplash}
                                />
                              )}
                            </Box>
                          </Grid>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                  {widgetCategory === 'Splash Screen' && (
                    <>
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='CTA Last Image'
                          fullWidth
                          placeholder='Enter CTA Last Image'
                          {...register('ctaButton', {})}
                          color='error'
                          error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                        />
                        {errors.ctaButton && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.ctaButton.message}</FormHelperText>
                        )}
                      </Grid>
                    </>
                  )}
                  <Grid item xs={12}>
                    {additionalDatas?.map((field: any, index: any) => (
                      <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                        <Grid
                          item
                          xs={12}
                          sm={
                            widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket' ||
                            field?.screen === 'BRAND' ||
                            field?.screen === 'EVENT' ||
                            (widgetCategory === 'Small Banner' && field?.screen === 'DELIVERY') ||
                            (widgetCategory === 'Small Banner' && field?.screen === 'HOME_SCREEN') ||
                            (widgetCategory === 'Small Banner' && field?.screen === 'RESERVATION') ||
                            (widgetCategory === 'Small Banner' && field?.screen === 'PICKUP')
                              ? 6
                              : 10
                          }
                        >
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={
                              widgetCategory === 'Splash Screen'
                                ? additionalDatas[0]?.screen === ''
                                  ? dataOptionsSplashScreen
                                  : dataOptionsSplashScreen.filter((ad: any) =>
                                      additionalDatas.every((fd: any) => fd.screen !== ad.value)
                                    ) || []
                                : widgetCategory === 'Pop Up Banner'
                                ? additionalDatas[0]?.screen === ''
                                  ? dataOptionsPopUp
                                  : dataOptionsPopUp.filter((ad: any) =>
                                      additionalDatas.every((fd: any) => fd.screen !== ad.value)
                                    ) || []
                                : widgetCategory === 'Small Banner'
                                ? additionalDatas[0]?.screen === ''
                                  ? dataOptionsSmallBanner
                                  : dataOptionsSmallBanner.filter((ad: any) =>
                                      additionalDatas.every((fd: any) => fd.screen !== ad.value)
                                    ) || []
                                : additionalDatas[0]?.screen === ''
                                ? dataOptionsScreen
                                : dataOptionsScreen.filter((ad: any) =>
                                    additionalDatas.every((fd: any) => fd.screen !== ad.value)
                                  ) || []
                            }
                            onChange={(_e, value) => {
                              handleChange(_e, value, index, 'screen')
                            }}
                            value={toPascalCase(field?.screen)}
                            fullWidth
                            filterOptions={options => options}
                            renderInput={(params: any) => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Choose Show On'
                                required
                                size='small'
                                label='Show On'
                                id='outlined-search'
                                color='error'
                              />
                            )}
                          />
                        </Grid>
                        {field?.screen === 'DELIVERY' &&
                          (widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Small Banner' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={positionDelivery || []}
                                onChange={(_e, value) => {
                                  handleChangePosition(_e, value, index, 'position')
                                }}
                                fullWidth
                                filterOptions={options => options}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Position Delivery'
                                    size='small'
                                    color='error'
                                    label='Position Delivery'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        {field?.screen === 'HOME_SCREEN' &&
                          (widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Small Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={positionHome || []}
                                onChange={(_e, value) => {
                                  handleChangePosition(_e, value, index, 'position')
                                }}
                                fullWidth
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Position Home'
                                    size='small'
                                    color='error'
                                    label='Position Home'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        {field?.screen === 'EXPLORE' &&
                          (widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={positionExplore || []}
                                onChange={(_e, value) => {
                                  handleChangePosition(_e, value, index, 'position')
                                }}
                                fullWidth
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Position Explore'
                                    size='small'
                                    color='error'
                                    label='Position Explore'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        {field?.screen === 'PICKUP' &&
                          (widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Grid Thumbnail' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Small Banner' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={positionPickup || []}
                                onChange={(_e, value) => {
                                  handleChangePosition(_e, value, index, 'position')
                                }}
                                fullWidth
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Position Pickup'
                                    size='small'
                                    color='error'
                                    label='Position Pickup'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        {field?.screen === 'RESERVATION' &&
                          (widgetCategory === 'Image Carousel' ||
                            widgetCategory === 'Image Carousel With Background' ||
                            widgetCategory === 'Listing Category' ||
                            widgetCategory === 'Main Banner' ||
                            widgetCategory === 'Listing Brand' ||
                            widgetCategory === 'Promo / Event' ||
                            widgetCategory === 'Small Banner' ||
                            widgetCategory === 'Video' ||
                            widgetCategory === 'Ticket') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={positionReservation || []}
                                onChange={(_e, value) => {
                                  handleChangePosition(_e, value, index, 'position')
                                }}
                                fullWidth
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Position Reservation'
                                    size='small'
                                    color='error'
                                    label='Position Reservation'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        {field?.screen === 'BRAND' && widgetCategory === 'Pop Up Banner' && (
                          <Grid item xs={12} sm={4}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={optionsBrand || []}
                              onChange={(_e, value) => {
                                handleChangeBrand(_e, value, index, 'brandId')
                              }}
                              fullWidth
                              getOptionLabel={(options: any) => options.brandName}
                              renderInput={params => (
                                <TextField
                                  {...params}
                                  className='form-control'
                                  placeholder='Choose Brand'
                                  size='small'
                                  color='error'
                                  label='Brand'
                                />
                              )}
                            />
                          </Grid>
                        )}
                        {field?.screen === 'EVENT' &&
                          (widgetCategory === 'Pop Up Banner' || widgetCategory === 'Small Banner') && (
                            <Grid item xs={12} sm={4}>
                              <Autocomplete
                                disablePortal
                                id='combo-box-demo'
                                options={optionsEvent || []}
                                onChange={(_e, value) => {
                                  handleChangeEvent(_e, value, index, 'eventId')
                                }}
                                fullWidth
                                getOptionLabel={(options: any) => options.name}
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    className='form-control'
                                    placeholder='Choose Event'
                                    size='small'
                                    color='error'
                                    label='Event'
                                  />
                                )}
                              />
                            </Grid>
                          )}
                        <Grid item xs={12} sm={2}>
                          <Box className='demo-space-x'>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              {additionalDatas?.length > 1 && (
                                <ImgStyled
                                  sx={{ mr: 1 }}
                                  src={'/images/icon/icon-remove-group.png'}
                                  alt='Icon Remove'
                                  onClick={() => removeAdditionalData(index)}
                                />
                              )}
                              {widgetCategory === 'Pop Up Banner'
                                ? additionalDatas?.length - 1 === index &&
                                  dataOptionsPopUp.length !== additionalDatas?.length && (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  )
                                : widgetCategory === 'Splash Screen'
                                ? additionalDatas?.length - 1 === index &&
                                  dataOptionsSplashScreen.length !== additionalDatas?.length && (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  )
                                : widgetCategory === 'Small Banner'
                                ? additionalDatas?.length - 1 === index &&
                                  dataOptionsSmallBanner.length !== additionalDatas?.length && (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  )
                                : additionalDatas?.length - 1 === index &&
                                  dataOptionsScreen?.length !== additionalDatas?.length && (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  )}
                            </Box>
                          </Box>
                        </Grid>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' type='submit' disabled={fetchingSubmit} variant='contained'>
                  Submit
                </Button>
                <Button size='large' color='secondary' disabled={fetchingSubmit} variant='outlined' onClick={toggle}>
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
    widgetCategory,
    register,
    errors,
    options,
    dataOptions,
    watchState?.view,
    validFromChild,
    optionsMealTime,
    customerGroupValue,
    optionsCustGroup,
    setLinkImageBackground,
    linkImageBackground,
    setLinkImageSplashScreen,
    linkImageSplashScreen,
    setLinkImagePopUp,
    linkImagePopUp,
    setLinkImageSmallBanner,
    linkImageSmallBanner,
    additionalImageSplash,
    additionalDatas,
    fetchingSubmit,
    setValue,
    onChangeCustomerGroup,
    filter,
    addAdditionalSplash,
    handleChangeImage,
    removeAdditionalSplash,
    dataOptionsSplashScreen,
    dataOptionsPopUp,
    dataOptionsSmallBanner,
    dataOptionsScreen,
    positionDelivery,
    positionHome,
    positionExplore,
    positionPickup,
    positionReservation,
    optionsBrand,
    optionsEvent,
    addAdditionalDatas,
    handleChange,
    handleChangePosition,
    handleChangeBrand,
    handleChangeEvent,
    removeAdditionalData
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm1}</>
  }, [RenderForm1])
  return RenderMain
}

export default ModalAddWidget
