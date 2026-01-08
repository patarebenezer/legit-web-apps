import React, { useMemo, useCallback, useEffect, useState, useContext } from 'react'
// import Dropzone from 'react-dropzone';
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get, isEmpty } from 'lodash'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListGroup, useGetListBrand, useGetDetailOutlet, useUpdateOutlet } from '../hooks'
import * as Utils from '@backoffice/utils'
import LinearProgress from '@mui/material/LinearProgress'
import { IPropsUpdateOutlet, IData } from 'src/types'
import {
  Button,
  DialogActions,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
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
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  outletID: number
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

export function EditOutlet(props: IProps) {
  const { outletID } = props
  const router = useRouter()
  const mutationUpdate = useUpdateOutlet()
  const dispatch = useAppDispatch()
  const { data: listGroup } = useGetListGroup()
  const { data: listBrands } = useGetListBrand()
  const [linkImage, setLinkImage] = useState<any>(null)
  const { data: dataDetailOutlet, refetch } = useGetDetailOutlet({
    outletId: outletID
  })
  const [defaultBrands, setDefaultBrands] = useState([])
  const [linkPdf, setLinkPdf] = useState<any>(null)
  const ability = useContext(AbilityContext)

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

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IData>()

  useEffect(() => {
    if (!isEmpty(dataDetailOutlet?.data)) {
      //show data in form
      setValue('outletName', dataDetailOutlet?.data?.outletName)
      setValue('address', dataDetailOutlet?.data?.address)
      setValue('longitude', dataDetailOutlet?.data?.longitude)
      setValue('latitude', dataDetailOutlet?.data?.latitude)
      setValue('outletGroup', dataDetailOutlet?.data?.outletGroup)
      setValue('province', dataDetailOutlet?.data?.province)
      setValue('city', dataDetailOutlet?.data?.city)
      setValue('postalCode', dataDetailOutlet?.data?.postalCode)
      setValue('phone', dataDetailOutlet?.data?.phone)
      setValue('instagramAccount', dataDetailOutlet?.data?.instagramAccount)
      setValue('mapUrl', dataDetailOutlet?.data?.mapUrl)
      setValue('email', dataDetailOutlet?.data?.email)
      setValue('whatsappNumber', dataDetailOutlet?.data?.whatsappNumber)
      setValue('outletImage', dataDetailOutlet?.data?.outletImage)
      setValue('brands', dataDetailOutlet?.data?.brands)
      setValue('descriptionTitle', dataDetailOutlet?.data?.descriptionTitle)
      setValue('description', dataDetailOutlet?.data?.description)
      setValue('benchmark', dataDetailOutlet?.data?.benchmark)
      setValue('urlReservation', dataDetailOutlet?.data?.urlReservation)
      setValue('urlPdfMenu', dataDetailOutlet?.data?.urlPdfMenu)
      setValue('isActive', dataDetailOutlet?.data?.isActive)
      setLinkImage(dataDetailOutlet?.data?.outletImage)
      setLinkPdf(dataDetailOutlet?.data?.urlPdfMenu)
      setDefaultBrands(dataDetailOutlet?.data?.brands)
    }
  }, [dataDetailOutlet?.data, setValue])

  const onSubmit = useCallback(
    (val: IPropsUpdateOutlet) => {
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
        mutationUpdate.mutate(
          {
            outletId: Number(outletID),
            outletGroup: val.outletGroup,
            mapUrl: val?.mapUrl,
            instagramAccount: val?.instagramAccount,
            image: linkImage?.data?.data?.link ? linkImage?.data?.data?.link : linkImage ?? null,
            descriptionTitle: val?.descriptionTitle,
            description: val?.description,
            benchmark: val?.benchmark,
            urlReservation: val?.urlReservation,
            urlPdfMenu: linkPdf?.data?.data?.link ? linkPdf?.data?.data?.link : linkPdf ?? null
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/outlets`)
                reset({
                  outletId: 0,
                  outletGroup: ''
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Outlet'
                  })
                )
                refetch()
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
    [linkImage, dispatch, mutationUpdate, outletID, linkPdf, router, reset, refetch]
  )

  const filterOptions = createFilterOptions({
    matchFrom: 'start',
    stringify: (option: optionsType) => option.brandName
  })

  const RenderMain = useMemo(() => {
    if (dataDetailOutlet?.data?.isActive === undefined) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <>
          <Card>
            <CardHeader title='Detail Information Outlet' titleTypographyProps={{ variant: 'h6' }} />
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={5}>
                  <DialogContent sx={{ padding: 10 }}>
                    <Grid container spacing={6}>
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          label='OutletId ID'
                          value={dataDetailOutlet?.data?.outletId}
                          id='outlined-search'
                          fullWidth
                          className='form-control'
                          color='error'
                          InputLabelProps={{ shrink: true }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Outlet'
                          disabled
                          sx={style}
                          InputLabelProps={{ shrink: true }}
                          placeholder='Enter Outlet Name'
                          {...register('outletName')}
                          color='error'
                          fullWidth
                          error={get(errors, 'outletName.message', '') === '' ? false : true}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          id='combo-box-demo'
                          options={listGroup?.data ?? []}
                          defaultValue={
                            listGroup?.data &&
                            listGroup?.data[
                              listGroup?.data?.findIndex((x: any) => x === dataDetailOutlet?.data?.outletGroup) ?? 0
                            ]
                          }
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          fullWidth
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('outletGroup', {
                                required: 'This is required.'
                              })}
                              className='form-control'
                              placeholder='Choose Group'
                              label='Group'
                              InputLabelProps={{ shrink: true }}
                              size='small'
                              color='error'
                              fullWidth
                              error={get(errors, 'outletGroup.message', '') === '' ? false : true}
                            />
                          )}
                        />
                        {errors.outletGroup && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.outletGroup.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <Autocomplete
                          disablePortal
                          fullWidth
                          multiple
                          id='combo-box-demo'
                          options={listBrands?.data ?? []}
                          defaultValue={dataDetailOutlet?.data?.brands}
                          disabled
                          filterOptions={filterOptions}
                          getOptionLabel={(options: any) => options}
                          sx={style}
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('brands')}
                              InputLabelProps={{ shrink: true }}
                              className='form-control'
                              placeholder='Choose Brand Name'
                              sx={style}
                              size='small'
                              color='error'
                              label='Brand Name'
                              fullWidth
                              error={get(errors, 'brands.message', '') === '' ? false : true}
                            />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          label='Postal Code'
                          fullWidth
                          placeholder='Enter Postal Code'
                          {...register('postalCode', {})}
                          color='error'
                          error={get(errors, 'postalCode.message', '') === '' ? false : true}
                        />
                        {errors.postalCode && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.postalCode.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          label='Province'
                          fullWidth
                          placeholder='Enter Province'
                          {...register('province', {})}
                          color='error'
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
                          disabled
                          sx={style}
                          InputLabelProps={{ shrink: true }}
                          label='City'
                          fullWidth
                          placeholder='Enter City'
                          {...register('city', {})}
                          color='error'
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
                          disabled
                          sx={style}
                          label='Full Address'
                          InputLabelProps={{ shrink: true }}
                          placeholder='Enter Full Address'
                          {...register('address')}
                          color='error'
                          fullWidth
                          error={get(errors, 'address.message', '') === '' ? false : true}
                        />
                        {errors.address && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.address.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          placeholder='Enter Longitude'
                          label='Longitude'
                          fullWidth
                          {...register('longitude', {})}
                          color='error'
                          error={get(errors, 'longitude.message', '') === '' ? false : true}
                        />
                        {errors.longitude && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.longitude.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          label='Latitude'
                          fullWidth
                          placeholder='Enter Latitude'
                          {...register('latitude', {})}
                          color='error'
                          error={get(errors, 'latitude.message', '') === '' ? false : true}
                        />
                        {errors.latitude && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.latitude.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          placeholder='Enter phone'
                          InputLabelProps={{ shrink: true }}
                          label='Phone'
                          fullWidth
                          {...register('phone', {})}
                          color='error'
                          error={get(errors, 'phone.message', '') === '' ? false : true}
                        />
                        {errors.phone && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.phone.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          InputLabelProps={{ shrink: true }}
                          label='No Whatsapp'
                          placeholder='Enter Whatsapp No'
                          {...register('whatsappNumber', {})}
                          color='error'
                          fullWidth
                          error={get(errors, 'whatsappNumber.message', '') === '' ? false : true}
                        />
                        {errors.whatsappNumber && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.whatsappNumber.message}</FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          disabled
                          sx={style}
                          className='form-control'
                          placeholder='Enter Email'
                          label='Email'
                          InputLabelProps={{ shrink: true }}
                          {...register('email', {})}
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
                          sx={style}
                          className='form-control'
                          placeholder='Enter Instagram Account'
                          label='Instagram Account'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          InputLabelProps={{ shrink: true }}
                          {...register('instagramAccount', {})}
                          color='error'
                          fullWidth
                          error={get(errors, 'instagramAccount.message', '') === '' ? false : true}
                        />
                        {errors.instagramAccount && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors.instagramAccount.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          sx={style}
                          className='form-control'
                          placeholder='Enter Link Maps'
                          label='Link Maps'
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          InputLabelProps={{ shrink: true }}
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
                          InputLabelProps={{ shrink: true }}
                          {...register('urlReservation', {})}
                          color='error'
                          fullWidth
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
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
                          InputLabelProps={{ shrink: true }}
                          {...register('descriptionTitle', {})}
                          color='error'
                          fullWidth
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          error={get(errors, 'descriptionTitle.message', '') === '' ? false : true}
                        />
                        {errors.descriptionTitle && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            {errors.descriptionTitle.message}
                          </FormHelperText>
                        )}
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          placeholder='Enter Outlet Description'
                          label='Outlet Description'
                          InputLabelProps={{ shrink: true }}
                          {...register('description', {})}
                          color='error'
                          fullWidth
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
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
                        <Dropzone
                          setLinkImage={setLinkImage}
                          linkImage={linkImage}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant='body1'>Upload Menu</Typography>
                        <DropzonePdf
                          setLinkPdf={setLinkPdf}
                          linkPdf={linkPdf}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <Typography variant='body2'>Status</Typography>
                        <FormControl fullWidth sx={{ mb: 5 }}>
                          <RadioGroup
                            aria-labelledby='demo-controlled-radio-buttons-group'
                            name='controlled-radio-buttons-group'
                            row
                            value={dataDetailOutlet?.data?.isActive}
                          >
                            <FormControlLabel
                              value={true}
                              control={<Radio disabled sx={style} {...register('isActive', {})} />}
                              label='Active'
                            />
                            <FormControlLabel
                              value={false}
                              control={<Radio disabled sx={style} {...register('isActive', {})} />}
                              label='InActive'
                            />
                          </RadioGroup>
                        </FormControl>
                      </Grid>
                    </Grid>
                  </DialogContent>
                </Grid>
                <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
                  <Box className='demo-space-x'>
                    {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button size='large' disabled={mutationUpdate?.isLoading} type='submit' variant='contained'>
                        Save Outlet
                      </Button>
                    )}
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      disabled={mutationUpdate?.isLoading}
                      onClick={() => {
                        reset({
                          outletId: 0,
                          outletGroup: ''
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
    }
  }, [
    dataDetailOutlet,
    handleSubmit,
    onSubmit,
    style,
    ability,
    register,
    errors,
    listGroup?.data,
    listBrands?.data,
    filterOptions,
    linkImage,
    linkPdf,
    mutationUpdate?.isLoading,
    reset,
    router
  ])

  return RenderMain
}

export default EditOutlet
