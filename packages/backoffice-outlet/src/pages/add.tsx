import React, { useMemo, useCallback, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useAddOutlet, useGetListGroup, useGetListBrand } from '../hooks'
import * as Utils from '@backoffice/utils'
import { toString, isEmpty } from 'lodash'
import {
  Button,
  DialogActions,
  Grid,
  TextField,
  Typography,
  Card,
  CardHeader,
  Box,
  CardContent,
  DialogContent,
  FormHelperText
} from '@mui/material'
import { Dropzone, DropzonePdf } from '../components'

interface IFormInput {
  group: string
  outletName: string
  fullAddress: string
  province: string
  city: string
  postalCode: string
  longitude: number | null
  latitude: number | null
  whatsApp: string
  mapUrl: string | null
  instagramAccount: string | null
  phone: string
  email: string
  image: string
  isActive: boolean
  brands: any
  descriptionTitle: string | null
  description: string | null
  urlReservation: string | null
  benchmark: string | null
  urlPdfMenu: string | null
}

export function AddOutlet() {
  const router = useRouter()
  const mutation = useAddOutlet()
  const dispatch = useAppDispatch()
  const { data: listGroup } = useGetListGroup()
  const { data: listBrands } = useGetListBrand()
  const filter = createFilterOptions()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [dataListBrand, setDataListBrand] = useState<any>([])
  const [linkPdf, setLinkPdf] = useState<any>(null)
  const [dataOptionsBrands, setDataOptionsBrands] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      group: '',
      outletName: '',
      fullAddress: '',
      province: '',
      city: '',
      postalCode: '',
      longitude: null,
      latitude: null,
      whatsApp: '',
      phone: '',
      email: '',
      image: '',
      benchmark: '',
      isActive: true,
      brands: []
    }
  })

  useEffect(() => {
    if (!isEmpty(listBrands?.data)) {
      let brands = []
      brands.push({ brandName: 'Select All', brandId: 0 })
      for (let key1 in listBrands?.data) {
        brands.push(listBrands?.data[key1])
      }
      setDataOptionsBrands(brands)
    }
  }, [listBrands?.data])

  const onChangeBrands = useCallback(
    (values: any) => {
      let dataBrand = []
      let dataBrandName = []
      for (let key in values) {
        if (values[key] === 'Select All' || values[key]?.brandName === 'Select All') {
          dataBrand = []
          dataBrandName = []
          for (let key in listBrands?.data) {
            dataBrand.push(listBrands?.data[key].brandId)
            dataBrandName.push(listBrands?.data[key])
          }
          break
        } else {
          dataBrand.push(values[key].brandId)
          dataBrandName.push(values[key])
        }
      }
      if (listBrands?.data.length === dataBrand.length) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else if (values.some((e: any) => e.brandId === 0)) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else {
        setDataListBrand(dataBrandName)
      }
      setValue('brands', dataBrand)
    },
    [listBrands, setValue]
  )

  const onSubmit = useCallback(
    (val: IFormInput) => {
      if (linkImage === null) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
        return
      }
      if (val?.instagramAccount && !val.instagramAccount.startsWith('@')) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Instagram Account must start with @'
          })
        )
        return
      }
      try {
        mutation.mutate(
          {
            group: val?.group,
            outletName: val?.outletName,
            fullAddress: val?.fullAddress,
            province: val?.province,
            city: val?.city,
            postalCode: val?.postalCode,
            longitude: Number(val?.longitude),
            latitude: Number(val?.latitude),
            whatsApp: val?.whatsApp,
            mapUrl: val?.mapUrl,
            instagramAccount: val?.instagramAccount,
            phone: val?.phone,
            email: val?.email,
            descriptionTitle: val?.descriptionTitle,
            description: val?.description,
            urlReservation: val?.urlReservation,
            urlPdfMenu: linkPdf?.data?.data?.link ?? null,
            image: linkImage?.data?.data?.link ?? null,
            brands: val.brands ? val.brands : [],
            benchmark: val?.benchmark ?? '',
            isActive: toString(val?.isActive) === 'true'
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/outlets`)
                reset({
                  group: '',
                  outletName: '',
                  fullAddress: '',
                  province: '',
                  city: '',
                  postalCode: '',
                  longitude: 0,
                  latitude: 0,
                  whatsApp: '',
                  urlPdfMenu: '',
                  descriptionTitle: '',
                  description: '',
                  urlReservation: '',
                  phone: '',
                  benchmark: '',
                  email: '',
                  image: '',
                  isActive: true,
                  brands: []
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Outlet'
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
    [dispatch, mutation, reset, router, linkImage, linkPdf]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Add Outlet' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Outlet Name'
                        placeholder='Enter Outlet Name'
                        {...register('outletName', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'outletName.message', '') === '' ? false : true}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={listGroup?.data}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('group', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Group'
                            label='Group'
                            size='small'
                            color='error'
                            fullWidth
                            error={get(errors, 'group.message', '') === '' ? false : true}
                          />
                        )}
                      />
                      {errors.group && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.group.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        options={dataOptionsBrands || []}
                        value={dataOptionsBrands?.filter(
                          (_e: { brandId: number }) =>
                            dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                        )}
                        onChange={(e, values) => onChangeBrands(values)}
                        getOptionLabel={(options: any) => options.brandName || options}
                        sx={{ width: '100%' }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Brand Name'
                            size='small'
                            label='Brand'
                            color='error'
                            error={get(errors, 'brands.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Postal Code'
                        label='Postal Code'
                        {...register('postalCode', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'postalCode.message', '') === '' ? false : true}
                      />
                      {errors.postalCode && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.postalCode.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Province'
                        label='Province'
                        {...register('province', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'province.message', '') === '' ? false : true}
                      />
                      {errors.province && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.province.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter City'
                        label='City'
                        {...register('city', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'city.message', '') === '' ? false : true}
                      />
                      {errors.city && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.city.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Full Address'
                        placeholder='Enter Full Address'
                        {...register('fullAddress', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'fullAddress.message', '') === '' ? false : true}
                      />
                      {errors.fullAddress && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.fullAddress.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Longitude'
                        label='Longitude'
                        {...register('longitude', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'longitude.message', '') === '' ? false : true}
                      />
                      {errors.longitude && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.longitude.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        label='Latitude'
                        className='form-control'
                        placeholder='Enter Latitude'
                        {...register('latitude', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'latitude.message', '') === '' ? false : true}
                      />
                      {errors.latitude && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.latitude.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter phone'
                        label='Phone'
                        {...register('phone', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'phone.message', '') === '' ? false : true}
                      />
                      {errors.phone && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.phone.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='No Whatsapp'
                        placeholder='Enter Whatsapp No'
                        {...register('whatsApp', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'whatsApp.message', '') === '' ? false : true}
                      />
                      {errors.whatsApp && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.whatsApp.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Email'
                        label='Email'
                        {...register('email', {
                          required: 'This is required'
                        })}
                        color='error'
                        fullWidth
                        error={get(errors, 'email.message', '') === '' ? false : true}
                      />
                      {errors.email && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Instagram Account'
                        label='Instagram Account'
                        {...register('instagramAccount', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'instagramAccount.message', '') === '' ? false : true}
                      />
                      {errors.instagramAccount && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.instagramAccount.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Link Maps'
                        label='Link Maps'
                        {...register('mapUrl', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'mapUrl.message', '') === '' ? false : true}
                      />
                      {errors.mapUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mapUrl.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Link Reserve Table'
                        label='Link Reserve Table'
                        {...register('urlReservation', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'urlReservation.message', '') === '' ? false : true}
                      />
                      {errors.urlReservation && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.urlReservation.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Outlet Title'
                        label='Outlet Title'
                        {...register('descriptionTitle', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'descriptionTitle.message', '') === '' ? false : true}
                      />
                      {errors.descriptionTitle && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.descriptionTitle.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Outlet Description'
                        label='Outlet Description'
                        {...register('description', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'description.message', '') === '' ? false : true}
                      />
                      {errors.description && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        placeholder='Enter Patokan'
                        label='Patokan'
                        {...register('benchmark', {})}
                        color='error'
                        fullWidth
                        error={get(errors, 'benchmark.message', '') === '' ? false : true}
                      />
                      {errors.benchmark && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.benchmark.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Upload Image</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Upload Menu</Typography>
                      <DropzonePdf setLinkPdf={setLinkPdf} linkPdf={linkPdf} />
                    </Grid>
                  </Grid>
                </DialogContent>
              </Grid>
              <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                <Box className='demo-space-x'>
                  <Button size='large' disabled={mutation?.isLoading} type='submit' variant='contained'>
                    Save Outlet
                  </Button>
                  <Button
                    size='large'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      reset({
                        group: '',
                        outletName: '',
                        fullAddress: '',
                        province: '',
                        city: '',
                        postalCode: '',
                        urlPdfMenu: '',
                        longitude: 0,
                        latitude: 0,
                        descriptionTitle: '',
                        description: '',
                        benchmark: '',
                        urlReservation: '',
                        whatsApp: '',
                        phone: '',
                        email: '',
                        image: '',
                        isActive: true,
                        brands: []
                      })
                      router.push(`/outlets`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </DialogActions>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    handleSubmit,
    mutation?.isLoading,
    onSubmit,
    dataListBrand,
    errors,
    register,
    dataOptionsBrands,
    router,
    listGroup?.data,
    reset,
    linkImage,
    linkPdf,
    setLinkPdf,
    setLinkImage,
    onChangeBrands
  ])

  return RenderMain
}

export default AddOutlet
