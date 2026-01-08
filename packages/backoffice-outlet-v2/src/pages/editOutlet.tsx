import React, { useMemo, useCallback, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get, isEmpty } from 'lodash'
import Autocomplete from '@mui/material/Autocomplete'
import {
  useGetDetailOutlet,
  useGetListGroup,
  useGetListBrand,
  useUpdateOutlet,
  useGetListProvicnce,
  useGetListCity,
  useGetListDistrict,
  useGetListSubDistrict,
  useGetEnumTimezone
} from '../hooks'
import * as Utils from '@backoffice/utils'
import columnLocation from './columnLocation'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { IFormInput, IPropsLocation, IPropsSalesMode, TIME_ZONE } from 'src/types'
import {
  Button,
  Grid,
  TextField,
  Typography,
  Card,
  CardHeader,
  CardContent,
  InputAdornment,
  Box,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Switch
} from '@mui/material'
import { Dropzone } from '../components'
import columnSalesMode from './columnSalesMode'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { locationTypeOptions, outletTypeOptions, timezoneOptions } from './add'

type IProps = {
  outletID: number
}

export function EditOutlet(props: IProps) {
  const { outletID } = props
  const router = useRouter()
  const mutationUpdate = useUpdateOutlet()
  const dispatch = useAppDispatch()
  const { data: listGroup } = useGetListGroup()
  const { data: listBrands } = useGetListBrand()
  const { data: dataDetailOutlet, refetch } = useGetDetailOutlet({
    outletId: outletID
  })
  const [isGripLink, setIsGripLink] = useState<boolean>()

  const [paramCity, setParamCity] = useState<number | undefined>(-99)
  const [paramDistrict, setParamDistrict] = useState<number | undefined>(-99)
  const [paramSubDistrict, setParamSubDistrict] = useState<number | undefined>(-99)

  const { data: listProvince } = useGetListProvicnce({ regionId: 1 })
  const { data: listCity } = useGetListCity({ regionId: paramCity })
  const { data: listDistrict } = useGetListDistrict({ regionId: paramDistrict })
  const { data: listSubDistrict } = useGetListSubDistrict({ regionId: paramSubDistrict })
  const { data: enumTimezone } = useGetEnumTimezone()

  const [cityValue, setCityValue] = useState<{ id: number | undefined; name: string | undefined }>({
    id: -99,
    name: ''
  })
  const [districtValue, setDistrictValue] = useState<{ id: number | undefined; name: string | undefined }>({
    id: -99,
    name: ''
  })
  const [subDistrictValue, setSubDistrictValue] = useState<{ id: number | undefined; name: string | undefined }>({
    id: -99,
    name: ''
  })

  const [outletImage, setOutletImage] = useState<any>(null)
  const [billHeaderImage, setBillHeaderImage] = useState<any>(null)
  const [billFooterImage, setBillFooterImage] = useState<any>(null)

  const [dataLocation, setDataLocation] = useState<any>(() => [])
  const [dataSalesMode, setDataSalesMode] = useState<any>(() => [])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      outletCode: '',
      outletInitial: '',
      outletName: '',
      type: '',
      group: [],
      brands: [],
      province: -99,
      city: -99,
      district: -99,
      subDistrict: -99,
      postalCode: '',
      address: '',
      phone: '',
      whatsAppNumber: '',
      email: '',
      link: '',
      description: '',
      outletImage: null,
      billHeader: null,
      billFooter: null,
      outletLocations: [],
      salesMode: [],
      accountName: '',
      accountNumber: 0,
      bank: '',
      emailSettlement: '',
      useGriplink: false,
      timezone: TIME_ZONE.WIB
    }
  })

  const watchState = watch()
  const watchGroup = watch('group', [])
  const watchBrands = watch('brands', [])

  useEffect(() => {
    if (!isEmpty(dataDetailOutlet)) {
      //show data in form
      setValue('outletCode', dataDetailOutlet?.data?.outletCode)
      setValue('outletInitial', dataDetailOutlet?.data?.outletInitial)
      setValue('outletName', dataDetailOutlet?.data?.outletName)
      setValue('type', dataDetailOutlet?.data?.type)
      setValue('group', dataDetailOutlet?.data?.group)
      setValue('brands', dataDetailOutlet?.data?.brands)
      setValue('province', dataDetailOutlet?.data?.province?.id)
      setValue('city', dataDetailOutlet?.data?.city?.id)
      setCityValue(dataDetailOutlet?.data?.city)
      setValue('district', dataDetailOutlet?.data?.district?.id)
      setDistrictValue(dataDetailOutlet?.data?.district)
      setValue('subDistrict', dataDetailOutlet?.data?.subDistrict?.id)
      setSubDistrictValue(dataDetailOutlet?.data?.subDistrict)
      setValue('postalCode', dataDetailOutlet?.data?.postalCode)
      setValue('address', dataDetailOutlet?.data?.address)
      setValue('longitude', dataDetailOutlet?.data?.longitude)
      setValue('latitude', dataDetailOutlet?.data?.latitude)
      setValue('timezone', dataDetailOutlet?.data?.timezone ?? TIME_ZONE.WIB)
      setValue('phone', dataDetailOutlet?.data?.phone)
      setValue('whatsAppNumber', dataDetailOutlet?.data?.whatsAppNumber)
      setValue('email', dataDetailOutlet?.data?.email)
      setValue('isActive', dataDetailOutlet?.data?.isActive)
      setValue('link', dataDetailOutlet?.data?.link)
      setValue('description', dataDetailOutlet?.data?.description)
      setOutletImage(dataDetailOutlet?.data?.outletImage ?? '')
      setBillHeaderImage(dataDetailOutlet?.data?.billHeader ?? '')
      setBillFooterImage(dataDetailOutlet?.data?.billFooter ?? '')
      setDataLocation(dataDetailOutlet?.data?.outletLocations)
      setDataSalesMode(dataDetailOutlet?.data?.salesMode)
      setValue('accountName', dataDetailOutlet?.data?.accountName)
      setValue('accountNumber', dataDetailOutlet?.data?.accountNumber)
      setValue('bank', dataDetailOutlet?.data?.bank)
      setValue('emailSettlement', dataDetailOutlet?.data?.emailSettlement)
      setIsGripLink(dataDetailOutlet?.data?.useGriplink)
    }
  }, [dataDetailOutlet, setValue])

  const onChangeHierarcy = useCallback(
    (values: { id: number | undefined; name: string | undefined } | null, field: string) => {
      switch (field) {
        case 'PROVINCE':
          setValue('province', values?.id), setParamCity(values?.id ?? -99)
          setCityValue({ id: -99, name: '' })
          setValue('city', -99), setParamDistrict(-99)
          setDistrictValue({ id: -99, name: '' })
          setValue('district', -99)
          setParamSubDistrict(-99)
          setSubDistrictValue({ id: -99, name: '' })
          setValue('subDistrict', -99)
          break
        case 'CITY':
          setCityValue(values?.name ? { id: values?.id, name: values?.name } : { id: -99, name: '' })
          setValue('city', values?.id)
          setParamDistrict(values?.id ?? -99)
          setDistrictValue({ id: -99, name: '' })
          setValue('district', -99)
          setParamSubDistrict(-99)
          setSubDistrictValue({ id: -99, name: '' })
          setValue('subDistrict', -99)
          break
        case 'DISTRICT':
          setDistrictValue(values?.name ? { id: values?.id, name: values?.name } : { id: -99, name: '' })
          setValue('district', values?.id)
          setParamSubDistrict(values?.id ?? -99)
          setSubDistrictValue({ id: -99, name: '' })
          setValue('subDistrict', -99)
          break
        case 'SUB_DISTRICT':
          setSubDistrictValue(values?.name ? { id: values?.id, name: values?.name } : { id: -99, name: '' })
          setValue('subDistrict', values?.id)
          break
      }
    },
    [setValue]
  )

  const handleDeleteRow = useCallback(
    (row: MRT_Row<IPropsLocation>) => {
      dataLocation.splice(row?.index, 1)
      setDataLocation([...dataLocation])
    },
    [dataLocation]
  )

  const onChangeLocationType = useCallback(
    (value: string | undefined, row: MRT_Row<IPropsLocation>) => {
      dataLocation[row?.index].outletLocationType = value?.toUpperCase()
      setDataLocation([...dataLocation])
    },
    [dataLocation]
  )

  const onChangeLocationName = useCallback(
    (value: string, row: MRT_Row<IPropsLocation>) => {
      dataLocation[row?.index].locationName = value
      setDataLocation([...dataLocation])
    },
    [dataLocation]
  )

  const onChangeIsAllowMinus = useCallback(
    (value: boolean, row: MRT_Row<IPropsLocation>) => {
      dataLocation[row?.index].allowMinusStock = value
      setDataLocation([...dataLocation])
    },
    [dataLocation]
  )

  const onChangeOtherTaxValue = useCallback(
    (value: number | undefined, row: MRT_Row<IPropsSalesMode>) => {
      dataSalesMode[row?.index].otherTaxValue = value ?? 0
      setDataSalesMode([...dataSalesMode])
    },
    [dataSalesMode]
  )

  const onChangeIsOtherTaxInclude = useCallback(
    (value: boolean, row: MRT_Row<IPropsSalesMode>) => {
      dataSalesMode[row?.index].otherTaxIncludeInTax = value
      setDataSalesMode([...dataSalesMode])
    },
    [dataSalesMode]
  )

  const onSubmit = useCallback(
    (val: IFormInput) => {
      if (
        !val.province ||
        !val.city ||
        val.city === -99 ||
        !val.district ||
        val.district === -99 ||
        !val.subDistrict ||
        val.subDistrict === -99
      ) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Location Required'
          })
        )
      } else if (!dataLocation[0]?.locationName || !dataLocation[0]?.outletLocationType || dataLocation.length === 0) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Location Information Required'
          })
        )
      } else {
        let dataBrands = []
        for (let x in val.brands) {
          dataBrands.push(
            val.brands[x].id ? val.brands[x].id : val.brands[x].brandId ? val.brands[x].brandId : val.brands[x]
          )
        }
        let newDataBrand = [...new Set(dataBrands)]

        try {
          mutationUpdate.mutate(
            {
              outletId: Number(outletID),
              outletCode: val?.outletCode,
              outletInitial: val?.outletInitial,
              outletName: val?.outletName,
              type: val?.type.toUpperCase(),
              group: val?.group,
              brands: newDataBrand,
              province: val?.province,
              city: val?.city,
              district: val?.district,
              subDistrict: val?.subDistrict,
              postalCode: val?.postalCode,
              address: val?.address,
              longitude: Number(val?.longitude),
              latitude: Number(val?.latitude),
              timezone: val.timezone,
              phone: val?.phone,
              whatsAppNumber: val?.whatsAppNumber,
              email: val?.email,
              link: val?.link,
              description: val?.description,
              outletImage: outletImage?.data?.data?.link ? outletImage?.data?.data?.link : outletImage ?? '',
              billHeader: billHeaderImage?.data?.data?.link ? billHeaderImage?.data?.data?.link : billHeaderImage ?? '',
              billFooter: billFooterImage?.data?.data?.link ? billFooterImage?.data?.data?.link : billFooterImage ?? '',
              isActive: val?.isActive.toString() === 'true',
              outletLocations: dataLocation,
              salesMode: dataSalesMode,
              accountName: val?.accountName,
              accountNumber: val?.accountNumber,
              bank: val?.bank,
              emailSettlement: val?.emailSettlement,
              useGriplink: isGripLink
            },
            {
              onSuccess(data) {
                if (data) {
                  router.push(`/v2-outlets`)
                  refetch()
                  reset({
                    outletCode: '',
                    outletInitial: '',
                    outletName: '',
                    type: '',
                    group: [],
                    brands: [],
                    province: -99,
                    city: -99,
                    district: -99,
                    subDistrict: -99,
                    postalCode: '',
                    address: '',
                    phone: '',
                    whatsAppNumber: '',
                    email: '',
                    link: '',
                    description: '',
                    outletImage: null,
                    billHeader: null,
                    billFooter: null,
                    outletLocations: [],
                    salesMode: [],
                    accountName: '',
                    accountNumber: 0,
                    bank: '',
                    emailSettlement: '',
                    timezone: TIME_ZONE.WIB
                  })
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Edit Outlet'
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
      }
    },
    [
      billFooterImage,
      billHeaderImage,
      dataLocation,
      dataSalesMode,
      dispatch,
      isGripLink,
      mutationUpdate,
      outletID,
      outletImage,
      refetch,
      reset,
      router
    ]
  )

  const RenderMain = useMemo(() => {
    if (isEmpty(dataDetailOutlet?.data)) {
      return null
    } else {
      return (
        <>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Card>
              <CardHeader title='View Outlet' titleTypographyProps={{ variant: 'h6' }} />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Outlet Code'
                      placeholder='Enter Outlet Code'
                      {...register('outletCode', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailOutlet?.data?.outletId}
                      color='error'
                      fullWidth
                      error={get(errors, 'outletCode.message', '') === '' ? false : true}
                      helperText={get(errors, 'outletCode.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='formControl'
                      label='Outlet Initial'
                      placeholder='Enter Outlet Initial for Queue Number'
                      {...register('outletInitial', {
                        required: 'This is require',
                        pattern: {
                          value: /^(?=.*[A-Z])[A-Z0-9]+$/,
                          message: 'Uppercase Characters from combination of Letter and Numbers are allowed'
                        },
                        minLength: {
                          value: 3,
                          message: 'Minimum length is 3 characters'
                        },
                        maxLength: {
                          value: 3,
                          message: 'Maximum length is 3 characters'
                        }
                      })}
                      defaultValue={dataDetailOutlet?.data?.outletInitial}
                      fullWidth
                      color='error'
                      error={get(errors, 'outletInitial.message', '') === '' ? false : true}
                      helperText={get(errors, 'outletInitial.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Outlet Name'
                      placeholder='Enter Outlet Name'
                      {...register('outletName', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailOutlet?.data?.outletName}
                      color='error'
                      fullWidth
                      error={get(errors, 'outletName.message', '') === '' ? false : true}
                      helperText={get(errors, 'outletName.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={outletTypeOptions ?? []}
                      fullWidth
                      defaultValue={
                        outletTypeOptions[
                          outletTypeOptions.findIndex((x: any) => x.value === dataDetailOutlet?.data?.type) ?? 0
                        ]
                      }
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('type', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Outlet Type'
                          label='Outlet Type'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'outletType.message', '') === '' ? false : true}
                          helperText={get(errors, 'outletType.message', undefined)}
                          InputLabelProps={{ shrink: true }}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      defaultValue={dataDetailOutlet?.data?.group}
                      getOptionLabel={(options: any) => options}
                      sx={{ width: '100%' }}
                      fullWidth
                      options={listGroup?.data ?? []}
                      onChange={(_, values) => setValue('group', values)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Group'
                          label='Group'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'group.message', '') === '' ? false : true}
                          helperText={get(errors, 'group.message', undefined)}
                          InputLabelProps={{ shrink: true }}
                          required={isEmpty(watchGroup)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      id='combo-box-demo'
                      options={listBrands?.data ?? []}
                      onChange={(_, values) => setValue('brands', values)}
                      defaultValue={dataDetailOutlet?.data?.brands}
                      getOptionLabel={(options: any) => options.brandName || options.name}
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
                          InputLabelProps={{ shrink: true }}
                          required={isEmpty(watchBrands)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listProvince?.data ?? []}
                      onChange={(_, values) => onChangeHierarcy(values, 'PROVINCE')}
                      getOptionLabel={(options: any) => options?.name}
                      defaultValue={dataDetailOutlet?.data?.province}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Province'
                          label='Province'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'province.message', '') === '' ? false : true}
                          helperText={get(errors, 'province.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listCity?.data ?? []}
                      value={cityValue}
                      onChange={(_, values) => onChangeHierarcy(values, 'CITY')}
                      disabled={paramCity !== -99 ? false : true}
                      getOptionLabel={(options: any) => options?.name}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose City'
                          label='City'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'city.message', '') === '' ? false : true}
                          helperText={get(errors, 'city.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listDistrict?.data ?? []}
                      value={districtValue}
                      onChange={(_, values) => onChangeHierarcy(values, 'DISTRICT')}
                      disabled={paramDistrict !== -99 ? false : true}
                      getOptionLabel={(options: any) => options?.name}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose District'
                          label='District'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'district.message', '') === '' ? false : true}
                          helperText={get(errors, 'district.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={listSubDistrict?.data ?? []}
                      value={subDistrictValue}
                      onChange={(_, values) => onChangeHierarcy(values, 'SUB_DISTRICT')}
                      disabled={paramSubDistrict !== -99 ? false : true}
                      getOptionLabel={(options: any) => options?.name}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Choose Sub District'
                          label='Sub District'
                          size='small'
                          color='error'
                          fullWidth
                          error={get(errors, 'subDistrict.message', '') === '' ? false : true}
                          helperText={get(errors, 'subDistrict.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    md={6}
                    sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                  >
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Postal Code'
                      label='Postal Code'
                      {...register('postalCode', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.postalCode}
                      color='error'
                      fullWidth
                      error={get(errors, 'postalCode.message', '') === '' ? false : true}
                      helperText={get(errors, 'postalCode.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                    <TextField
                      size='small'
                      type='email'
                      className='form-control'
                      placeholder='Enter Email'
                      label='Email'
                      {...register('email', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailOutlet?.data?.email}
                      color='error'
                      fullWidth
                      error={get(errors, 'email.message', '') === '' ? false : true}
                      helperText={get(errors, 'email.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      rows={4}
                      multiline
                      size='small'
                      className='form-control'
                      label='Full Address'
                      placeholder='Enter Full Address'
                      {...register('address', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailOutlet?.data?.address}
                      color='error'
                      fullWidth
                      error={get(errors, 'address.message', '') === '' ? false : true}
                      helperText={get(errors, 'address.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Longitude'
                      label='Longitude'
                      {...register('longitude', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9\.\-\/]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.longitude}
                      color='error'
                      fullWidth
                      error={get(errors, 'longitude.message', '') === '' ? false : true}
                      helperText={get(errors, 'longitude.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      size='small'
                      label='Latitude'
                      className='form-control'
                      placeholder='Enter Latitude'
                      {...register('latitude', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9\.\-\/]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.latitude}
                      color='error'
                      fullWidth
                      error={get(errors, 'latitude.message', '') === '' ? false : true}
                      helperText={get(errors, 'latitude.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Autocomplete
                      disablePortal
                      disableClearable
                      id='combo-box-demo'
                      options={enumTimezone?.data ?? timezoneOptions}
                      value={enumTimezone?.data?.find(e => e.id === watchState.timezone) ?? timezoneOptions[0]}
                      onChange={(_, value) => setValue('timezone', value.id)}
                      getOptionLabel={option => option.value}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Time zone'
                          label='Time zone'
                          size='small'
                          color='error'
                          fullWidth
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter phone'
                      label='Phone'
                      {...register('phone', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.phoneNumber}
                      color='error'
                      fullWidth
                      error={get(errors, 'phone.message', '') === '' ? false : true}
                      helperText={get(errors, 'phone.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='No Whatsapp'
                      placeholder='Enter Whatsapp No'
                      {...register('whatsAppNumber', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.whatsAppNumber}
                      InputProps={{
                        startAdornment: <InputAdornment position='start'>IND (+62)</InputAdornment>
                      }}
                      color='error'
                      fullWidth
                      error={get(errors, 'whatsAppNumber.message', '') === '' ? false : true}
                      helperText={get(errors, 'whatsAppNumber.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Link Reserve Table'
                      label='Link Reserve Table'
                      {...register('link')}
                      defaultValue={dataDetailOutlet?.data?.link}
                      color='error'
                      fullWidth
                      error={get(errors, 'link.message', '') === '' ? false : true}
                      helperText={get(errors, 'link.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      rows={4}
                      multiline
                      fullWidth
                      label='Bar & Lounge (Outlet Description)'
                      placeholder='Enter Bar & Lounge (Outlet Description)'
                      id='textarea-outlined-static'
                      {...register('description')}
                      defaultValue={dataDetailOutlet?.data?.description}
                      color='error'
                      error={get(errors, 'description.message', '') === '' ? false : true}
                      helperText={get(errors, 'description.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} sx={{ paddingBottom: '28px' }}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={isGripLink}
                          onChange={(_, val) => {
                            setIsGripLink(val)
                          }}
                        />
                      }
                      label='GripLink'
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Outlet Image</Typography>
                    <Dropzone setLinkImage={setOutletImage} linkImage={outletImage} disabled={false} />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Bill Header</Typography>
                    <Dropzone setLinkImage={setBillHeaderImage} linkImage={billHeaderImage} disabled={false} />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Bill Footer</Typography>
                    <Dropzone setLinkImage={setBillFooterImage} linkImage={billFooterImage} disabled={false} />
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ mt: 5 }}>
                  <Typography variant='body1'>Status</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      defaultValue={dataDetailOutlet?.data?.isActive}
                    >
                      <FormControlLabel value={true} control={<Radio {...register('isActive', {})} />} label='Active' />
                      <FormControlLabel
                        value={false}
                        control={<Radio {...register('isActive', {})} />}
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </CardContent>
              <CardHeader title='Account Information' titleTypographyProps={{ variant: 'h6' }} />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter Account Owner Name'
                      label='Account Owner Name'
                      {...register('accountName')}
                      onKeyPress={event => {
                        if (!/[a-zA-Z\s]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.accountName}
                      color='error'
                      fullWidth
                      error={get(errors, 'accountName.message', '') === '' ? false : true}
                      helperText={get(errors, 'accountName.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      label='Account Number'
                      className='form-control'
                      placeholder='Enter Account Number'
                      {...register('accountNumber')}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.accountNumber}
                      color='error'
                      fullWidth
                      error={get(errors, 'accountNumber.message', '') === '' ? false : true}
                      helperText={get(errors, 'accountNumber.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      placeholder='Enter bank'
                      label='Bank'
                      {...register('bank')}
                      onKeyPress={event => {
                        if (!/[a-zA-Z\s]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      defaultValue={dataDetailOutlet?.data?.bank}
                      color='error'
                      fullWidth
                      error={get(errors, 'bank.message', '') === '' ? false : true}
                      helperText={get(errors, 'bank.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Email for settlement'
                      type='email'
                      placeholder='Enter Email for settlement'
                      {...register('emailSettlement')}
                      defaultValue={dataDetailOutlet?.data?.emailSettlement}
                      color='error'
                      fullWidth
                      error={get(errors, 'emailSettlement.message', '') === '' ? false : true}
                      helperText={get(errors, 'emailSettlement.message', undefined)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            <Card sx={{ mt: '24px' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: '20px' }}>
                <Typography variant='h6'>Add Location Information</Typography>
                <Button
                  onClick={() =>
                    setDataLocation((prev: IPropsLocation[]) => [
                      ...prev,
                      { locationName: '', outletLocationType: '', allowMinusStock: false }
                    ])
                  }
                  size='large'
                  variant='contained'
                >
                  Add Location
                </Button>
              </Box>
              <MaterialReactTable
                columns={columnLocation(
                  locationTypeOptions,
                  handleDeleteRow,
                  onChangeLocationType,
                  onChangeLocationName,
                  onChangeIsAllowMinus
                )}
                data={dataLocation}
                renderTopToolbar={false}
                renderBottomToolbar={false}
                muiTableBodyRowProps={() => ({
                  sx: {
                    backgroundColor: '#FFFFFF'
                  }
                })}
                muiTableHeadRowProps={() => ({
                  sx: {
                    backgroundColor: '#F5F5F7'
                  }
                })}
              />
            </Card>
            <Card sx={{ mt: '24px' }}>
              <CardHeader title='Menu Template' titleTypographyProps={{ variant: 'h6' }} />
              <MaterialReactTable
                columns={columnSalesMode(onChangeOtherTaxValue, onChangeIsOtherTaxInclude)}
                data={dataSalesMode}
                renderTopToolbar={false}
                renderBottomToolbar={false}
                muiTableBodyRowProps={() => ({
                  sx: {
                    backgroundColor: '#FFFFFF'
                  }
                })}
                muiTableHeadRowProps={() => ({
                  sx: {
                    backgroundColor: '#F5F5F7'
                  }
                })}
              />
            </Card>
            <Card sx={{ mt: '24px' }}>
              <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Button size='large' disabled={mutationUpdate?.isLoading} type='submit' variant='contained'>
                  Submit
                </Button>
                <Button
                  size='large'
                  color='secondary'
                  variant='outlined'
                  disabled={mutationUpdate?.isLoading}
                  onClick={() => {
                    reset({
                      outletName: '',
                      type: '',
                      group: [],
                      brands: [],
                      province: -99,
                      city: -99,
                      district: -99,
                      subDistrict: -99,
                      postalCode: '',
                      address: '',
                      phone: '',
                      whatsAppNumber: '',
                      email: '',
                      link: '',
                      description: '',
                      outletImage: null,
                      billHeader: null,
                      billFooter: null,
                      outletLocations: [],
                      salesMode: [],
                      accountName: '',
                      timezone: TIME_ZONE.WIB
                    })
                    router.push(`/v2-outlets`)
                  }}
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </form>
        </>
      )
    }
  }, [
    dataDetailOutlet?.data,
    handleSubmit,
    onSubmit,
    register,
    errors,
    listGroup?.data,
    listBrands?.data,
    listProvince?.data,
    listCity?.data,
    cityValue,
    paramCity,
    listDistrict?.data,
    districtValue,
    paramDistrict,
    listSubDistrict?.data,
    subDistrictValue,
    paramSubDistrict,
    enumTimezone?.data,
    isGripLink,
    outletImage,
    billHeaderImage,
    billFooterImage,
    handleDeleteRow,
    onChangeLocationType,
    onChangeLocationName,
    onChangeIsAllowMinus,
    dataLocation,
    onChangeOtherTaxValue,
    onChangeIsOtherTaxInclude,
    dataSalesMode,
    mutationUpdate?.isLoading,
    setValue,
    watchGroup,
    watchBrands,
    onChangeHierarcy,
    watchState.timezone,
    reset,
    router
  ])

  return RenderMain
}

export default EditOutlet
