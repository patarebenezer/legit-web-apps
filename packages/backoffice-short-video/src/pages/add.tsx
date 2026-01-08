import React, { useCallback, useMemo, useState, useEffect } from 'react'
import { Card, CardHeader, CardContent, Grid, TextField, Button, Box, FormHelperText } from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { Dropzone, DropzoneVideo } from 'src/components'
import { IListShortVideo } from 'src/types'
import { get, isEmpty } from 'lodash'
import {
  useAddShortVideo,
  useGetDropdownPosition,
  useGetListPreferences,
  useGetListBrand,
  useGetListCustomerGroup
} from 'src/hook'
import * as Utils from '@backoffice/utils'
import moment from 'moment'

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

export function AddShortVideo() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddShortVideo()
  const { data: listPosition } = useGetDropdownPosition()
  const { data: listBrand } = useGetListBrand()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listPreferences } = useGetListPreferences()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkVideo, setLinkVideo] = useState<any>(null)
  const [fetchingUploadVideo, setFetchingUploadVideo] = useState<boolean>(false)
  const filter = createFilterOptions()
  const [dataOptionsPreferences] = useState<any>([])
  const [brandValue, setBrandValue] = useState<any>([])
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [preferencesValue, setPreferencesValue] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IListShortVideo>({
    defaultValues: {
      title: '',
      caption: '',
      linkUrl: '',
      urlVideo: '',
      urlThumbnail: '',
      position: null,
      ctaButton: '',
      startDate: '',
      endDate: '',
      status: '',
      brandId: null,
      preferenceId: [],
      preferenceName: [],
      customerGroup: [],
      excludeCustomerGroup: []
    }
  })

  const watchState = watch()
  console.log(watchState)

  useEffect(() => {
    if (!isEmpty(listPreferences?.data)) {
      dataOptionsPreferences.push({ preferenceItem: 'Select All', preferenceId: 0 })
      for (let key in listPreferences?.data) {
        dataOptionsPreferences.push({
          no: key,
          preferenceItem: listPreferences?.data[key]?.preferenceItem,
          preferenceId: listPreferences?.data[key]?.preferenceId
        })
      }
    }
  }, [listPreferences?.data, dataOptionsPreferences])

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.brandName
  })

  const onSubmit = useCallback(
    (val: IListShortVideo, status: string) => {
      if (!linkVideo) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Video Required'
          })
        )
        return
      }
      if (!linkImage) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Thumbnail Required'
          })
        )
        return
      }
      try {
        mutation.mutate(
          {
            ...val,
            linkUrl: val?.linkUrl.trim(),
            brandId: listBrand?.data?.find((_e: { brandName: number }) => val?.brandId === _e?.brandName)?.brandId,
            urlVideo: linkVideo ? linkVideo?.data?.data?.link : null,
            urlThumbnail: linkImage ? linkImage?.data?.data?.link : null,
            position: Number(val?.position),
            customerGroup: customerGroupValue?.some((e: any) => e === 'Select All')
              ? ['ALL']
              : customerGroupValue.map((e: any) => e?.id) ?? [],
            status: status,
            startDate: moment(val?.startDate).format('YYYY-MM-DD HH:mm'),
            endDate: moment(val?.endDate).format('YYYY-MM-DD HH:mm'),
            excludeCustomerGroup: val?.excludeCustomerGroup?.map((e: any) => e?.id) ?? []
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/short-video`)
                reset({
                  title: '',
                  caption: '',
                  linkUrl: '',
                  urlVideo: '',
                  urlThumbnail: '',
                  position: null,
                  ctaButton: '',
                  startDate: '',
                  endDate: '',
                  status: '',
                  brandId: null,
                  preferenceId: [],
                  preferenceName: [],
                  customerGroup: [],
                  excludeCustomerGroup: []
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Short Video'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, linkImage, linkVideo, mutation, reset, router]
  )

  const renderOptionsPreference = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
    return (
      <li {...props} key={option.no}>
        {option.preferenceItem}
      </li>
    )
  }

  const onChangeBrands = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setBrandValue(['Select All'])
        setValue(
          'brandsId',
          listBrand?.data?.map((e: any) => e?.brandId)
        )
        setValue(
          'brandsName',
          listBrand?.data?.map((e: any) => e?.brandName)
        )
      } else {
        setBrandValue(values?.map((e: any) => e))
        setValue(
          'brandsId',
          values?.map((e: any) => e?.brandId)
        )
        setValue(
          'brandsName',
          values?.map((e: any) => e?.brandName)
        )
      }
    },
    [setValue, listBrand?.data]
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
    [setValue]
  )

  const onChangePreferences = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setPreferencesValue(['Select All'])
        setValue(
          'preferenceId',
          listPreferences?.data?.map((e: any) => e?.preferenceId)
        )
        setValue(
          'preferenceName',
          listPreferences?.data?.map((e: any) => e?.preferenceItem)
        )
      } else {
        setPreferencesValue(values?.map((e: any) => e))
        setValue(
          'preferenceId',
          values?.map((e: any) => e?.preferenceId)
        )
        setValue(
          'preferenceName',
          values?.map((e: any) => e?.preferenceItem)
        )
      }
    },
    [setValue, listPreferences?.data]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            CMS
          </Link>
          <Link underline='hover' color='inherit' href='/en/short-video'>
            Short Video
          </Link>
          <Typography color='text.primary'>Add Short Video</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Short Video' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Video Titles'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter Video Titles'
                    {...register('title', {
                      required: 'This is required',
                      maxLength: {
                        value: 200,
                        message: 'Character max 200'
                      }
                    })}
                    color='error'
                    error={get(errors, 'title.message', '') === '' ? false : true}
                  />
                  {errors.title && <FormHelperText sx={{ color: 'error.main' }}>{errors.title.message}</FormHelperText>}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Video Captions'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter Video Captions'
                    {...register('caption', {
                      required: 'This is required',
                      maxLength: {
                        value: 200,
                        message: 'Character max 200'
                      }
                    })}
                    color='error'
                    error={get(errors, 'caption.message', '') === '' ? false : true}
                  />
                  {errors.caption && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.caption.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Link Url'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter Link Url'
                    {...register('linkUrl', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                  />
                  {errors.linkUrl && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='CTA Button Text'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter CTA Button Text'
                    {...register('ctaButton', {
                      required: 'This is required',
                      maxLength: {
                        value: 12,
                        message: 'Character max 12'
                      }
                    })}
                    color='error'
                    error={get(errors, 'ctaButton.message', '') === '' ? false : true}
                  />
                  {errors.ctaButton && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.ctaButton.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Video Thumbnail</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Video</Typography>
                  <DropzoneVideo
                    setLinkVideo={setLinkVideo}
                    linkVideo={linkVideo}
                    setFetchingUploadVideo={setFetchingUploadVideo}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('startDate', {
                      required: 'This is required'
                    })}
                    id='datetime-local'
                    label='Start Period'
                    type='datetime-local'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    color='error'
                    error={get(errors, 'startDate.message', '') === '' ? false : true}
                  />
                  {errors.startDate && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.startDate.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('endDate', {
                      required: 'This is required'
                    })}
                    id='datetime-local'
                    disabled={watchState?.startDate === '' ? true : false}
                    label='End Period'
                    type='datetime-local'
                    fullWidth
                    inputProps={{ min: moment(watchState?.startDate).format('YYYY-MM-DD HH:mm') }}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'endDate.message', '') === '' ? false : true}
                  />
                  {errors.endDate && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.endDate.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listPosition?.data || []}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('position', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Video Position'
                        size='small'
                        color='error'
                        label='Video Position'
                        error={get(errors, 'position.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors.position && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.position.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listBrand?.data || []}
                    getOptionLabel={(options: any) => options.brandName || options}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('brandId', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Enter Brand'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Brand'
                        color='error'
                        error={get(errors, 'brandId.message', '') === '' ? false : true}
                        helperText={get(errors, 'brandId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    value={customerGroupValue}
                    options={listCustomerGroup || []}
                    onChange={(e, values) => {
                      onChangeCustomerGroup(values)
                    }}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    getOptionLabel={(options: any) => options.groupName || options}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('customerGroup', {
                          required: customerGroupValue?.length === 0 && 'This is required'
                        })}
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
                    options={listCustomerGroup || []}
                    onChange={(_, values) => setValue('excludeCustomerGroup', values)}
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
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    multiple
                    value={preferencesValue}
                    options={listPreferences?.data || []}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    getOptionLabel={(options: any) => options.preferenceItem || options}
                    fullWidth
                    onChange={(e, values) => onChangePreferences(values)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Preferences Item'
                        size='small'
                        color='error'
                        InputLabelProps={{ shrink: true }}
                        label='Preferences Item'
                        error={get(errors, 'preferenceItems.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: '26px'
                  }}
                >
                  <Box
                    sx={{
                      pl: 5,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    <Button
                      onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                      disabled={mutation?.isLoading || fetchingUploadVideo}
                      size='medium'
                      variant='contained'
                    >
                      Submit
                    </Button>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        reset({
                          title: '',
                          caption: '',
                          linkUrl: '',
                          urlVideo: '',
                          urlThumbnail: '',
                          position: null,
                          ctaButton: '',
                          startDate: '',
                          endDate: '',
                          status: '',
                          brandId: null,
                          preferenceId: [],
                          preferenceName: [],
                          customerGroup: [],
                          excludeCustomerGroup: []
                        })
                        router.push(`/short-video`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                    disabled={mutation?.isLoading}
                  >
                    Save As Draft
                  </Button>
                </Box>
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    register,
    errors,
    reset,
    customerGroupValue,
    preferencesValue,
    listPreferences?.data,
    mutation?.isLoading,
    fetchingUploadVideo,
    linkVideo,
    filter,
    onChangePreferences,
    listCustomerGroup,
    onChangeCustomerGroup,
    setValue,
    watchState?.startDate,
    listBrand?.data,
    listPosition?.data,
    linkImage,
    handleSubmit,
    router,
    onSubmit
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddShortVideo
