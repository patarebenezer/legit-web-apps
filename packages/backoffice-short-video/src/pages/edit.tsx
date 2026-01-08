import React, { useCallback, useMemo, useState, useEffect, useContext } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Button,
  Box,
  FormHelperText,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  LinearProgress
} from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import { Dropzone, DropzoneVideo } from 'src/components'
import { IListShortVideo } from 'src/types'
import { get, isEmpty } from 'lodash'
import {
  useGetDropdownPosition,
  useGetListPreferences,
  useGetListBrand,
  useGetListCustomerGroup,
  useGetDetailShortVideo,
  useUpdateShortVideo
} from 'src/hook'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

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

type IProps = {
  storyId: string
  status: string
  position: number
}

export function EditShortVideo(props: IProps) {
  const { storyId, status, position } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useUpdateShortVideo()
  const { data: dataDetail } = useGetDetailShortVideo({ storyId })
  const { data: listPosition } = useGetDropdownPosition()
  const { data: listBrand } = useGetListBrand()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listPreferences } = useGetListPreferences()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkVideo, setLinkVideo] = useState<any>(null)
  const [fetchingUploadVideo, setFetchingUploadVideo] = useState<boolean>(false)
  const filter = createFilterOptions()
  const [dataOptionsPreferences] = useState<any>([])
  const ability = useContext(AbilityContext)
  const [brandValue, setBrandValue] = useState<any>()
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [preferencesValue, setPreferencesValue] = useState<any>([])
  const [exCustomerGroupValue, setExCustomerGroupValue] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IListShortVideo>()

  const style = {
    '& .MuiInputBase-input.Mui-disabled': {
      WebkitTextFillColor: '#9A9CB2'
    },
    '& .MuiFormLabel-root.Mui-disabled': {
      color: '#9A9CB2'
    },
    '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
      opacity: '0.70'
    },
    '&, &.Mui-checked': {
      color: '#9A9CB2'
    }
  }

  const watchState = watch()

  useEffect(() => {
    if (
      !isEmpty(dataDetail?.data) ||
      !isEmpty(listBrand?.data) ||
      !isEmpty(listCustomerGroup) ||
      !isEmpty(listPreferences?.data)
    ) {
      setValue('title', dataDetail?.data?.title)
      setValue('caption', dataDetail?.data?.caption)
      setValue('linkUrl', dataDetail?.data?.linkUrl)
      setValue('urlVideo', dataDetail?.data?.urlVideo)
      setValue('urlThumbnail', dataDetail?.data?.urlThumbnail)
      setValue('position', position)
      setValue('ctaButton', dataDetail?.data?.ctaButton)
      setValue('startDate', dataDetail?.data?.startDate)
      setValue('endDate', dataDetail?.data?.endDate)
      setValue('status', dataDetail?.data?.status)
      setValue('brandId', dataDetail?.data?.brandId)
      setValue('preferenceId', dataDetail?.data?.preferenceId)
      setValue('preferenceName', dataDetail?.data?.preferenceName)
      setValue('customerGroup', dataDetail?.data?.customerGroup)
      setValue('excludeCustomerGroup', dataDetail?.data?.excludeCustomerGroup)
      setLinkImage(dataDetail?.data?.urlThumbnail ? dataDetail?.data?.urlThumbnail : null)
      setLinkVideo(dataDetail?.data?.urlVideo ? dataDetail?.data?.urlVideo : null)
      setBrandValue(
        listBrand?.data?.find((_e: { brandId: number }) => dataDetail?.data?.brandId === _e?.brandId)?.brandName
      )
      setCustomerGroupValue(
        dataDetail?.data?.customerGroup?.[0] === 'ALL'
          ? ['Select All']
          : listCustomerGroup?.filter((_e: { id: string }) =>
              !dataDetail?.data?.customerGroup
                ? 0
                : dataDetail?.data?.customerGroup?.find((_f: string) => _f === _e?.id)
            )
      )
      setPreferencesValue(
        dataDetail?.data?.preferenceName?.length === listPreferences?.data?.length
          ? ['Select All']
          : listPreferences?.data?.filter((_e: { preferenceItem: string }) =>
              dataDetail?.data?.preferenceName?.find((_f: string) => _f === _e?.preferenceItem)
            )
      )
      setExCustomerGroupValue(
        listCustomerGroup?.filter((e: any) => dataDetail?.data?.excludeCustomerGroup?.find((f: any) => e?.id === f))
      )
    }
  }, [setValue, position, listCustomerGroup, listPreferences?.data, listBrand?.data, dataDetail?.data])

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
    (val: IListShortVideo, statusShortVideo: string) => {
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
            brandId:
              typeof val?.brandId === 'string'
                ? listBrand?.data?.find((_e: { brandName: number }) => val?.brandId === _e?.brandName)?.brandId
                : val?.brandId,
            storyId: storyId,
            urlVideo: linkVideo?.data?.data?.link ? linkVideo?.data?.data?.link : val?.urlVideo,
            urlThumbnail: linkImage?.data?.data?.link ? linkImage?.data?.data?.link : val?.urlThumbnail,
            position: Number(val?.position),
            customerGroup: customerGroupValue?.some((e: any) => e === 'Select All')
              ? ['ALL']
              : customerGroupValue.map((e: any) => e?.id || e) ?? [],
            status: status !== 'DRAFT' ? val.status : statusShortVideo,
            startDate: moment(val?.startDate).format('YYYY-MM-DD HH:mm'),
            endDate: moment(val?.endDate).format('YYYY-MM-DD HH:mm')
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
                    msg: 'Success Edit Short Video'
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
    [linkVideo, linkImage, dispatch, mutation, listBrand?.data, storyId, status, router, reset, customerGroupValue]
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
    if (
      !dataDetail?.data ||
      !listBrand?.data ||
      !listCustomerGroup ||
      !listPreferences?.data ||
      !listPosition?.data ||
      brandValue === undefined
    ) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='View Detail' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Video Titles'
                    fullWidth
                    id='outlined-search'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    placeholder='Enter Video Titles'
                    {...register('title', {
                      required: 'This is required',
                      maxLength: {
                        value: 200,
                        message: 'Character max 200'
                      }
                    })}
                    color='error'
                    InputLabelProps={{ shrink: true }}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    placeholder='Enter Video Captions'
                    {...register('caption', {
                      required: 'This is required',
                      maxLength: {
                        value: 200,
                        message: 'Character max 200'
                      }
                    })}
                    color='error'
                    InputLabelProps={{ shrink: true }}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    placeholder='Enter Link Url'
                    {...register('linkUrl', {
                      required: 'This is required'
                    })}
                    color='error'
                    InputLabelProps={{ shrink: true }}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    id='outlined-search'
                    InputLabelProps={{ shrink: true }}
                    placeholder='Enter CTA Button Text'
                    {...register('ctaButton', {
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
                  <Dropzone
                    setLinkImage={setLinkImage}
                    linkImage={linkImage}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Video</Typography>
                  <DropzoneVideo
                    setLinkVideo={setLinkVideo}
                    linkVideo={linkVideo}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    fullWidth
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    InputLabelProps={{
                      shrink: true
                    }}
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
                    sx={style}
                    disabled={
                      watchState?.startDate === '' || !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                        ? true
                        : false
                    }
                    label='End Period'
                    inputProps={{ min: moment(watchState?.startDate).format('YYYY-MM-DD HH:mm') }}
                    type='datetime-local'
                    fullWidth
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    defaultValue={position}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('position', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Video Position'
                        size='small'
                        InputLabelProps={{ shrink: true }}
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
                    onChange={(e, values) => setBrandValue(values?.brandName ?? '')}
                    value={brandValue}
                    getOptionLabel={(options: any) => options.brandName || options}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                    onChange={(e, values) => onChangeCustomerGroup(values)}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    getOptionLabel={(options: any) => options.groupName || options}
                    fullWidth
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                        error={get(errors, 'customerGroups.message', '') === '' ? false : true}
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
                    onChange={(_, values) => {
                      setValue('excludeCustomerGroup', values?.map((e: any) => e?.id) ?? []),
                        setExCustomerGroupValue(values?.map((e: any) => e))
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    getOptionLabel={(options: any) => options.groupName || options}
                    fullWidth
                    value={exCustomerGroupValue}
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
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={status}
                      >
                        <FormControlLabel
                          value={'ACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          value={'INACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='InActive'
                        />
                      </RadioGroup>
                      {errors?.status && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          <>{errors?.status?.message}</>
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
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
                    {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button
                        onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                        disabled={mutation?.isLoading || fetchingUploadVideo}
                        size='medium'
                        variant='contained'
                      >
                        {dataDetail?.data?.status === 'DRAFT' ? 'Publish' : 'Save Changes'}
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        reset({
                          title: '',
                          caption: '',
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
                  {status === 'DRAFT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                      disabled={mutation?.isLoading}
                    >
                      Save As Draft
                    </Button>
                  )}
                </Box>
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    dataDetail?.data,
    listBrand?.data,
    listCustomerGroup,
    listPreferences?.data,
    listPosition?.data,
    brandValue,
    ability,
    router,
    style,
    register,
    errors,
    position,
    linkImage,
    linkVideo,
    watchState?.startDate,
    customerGroupValue,
    exCustomerGroupValue,
    preferencesValue,
    status,
    handleSubmit,
    mutation?.isLoading,
    fetchingUploadVideo,
    onChangeCustomerGroup,
    filter,
    setValue,
    onChangePreferences,
    onSubmit,
    reset
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditShortVideo
