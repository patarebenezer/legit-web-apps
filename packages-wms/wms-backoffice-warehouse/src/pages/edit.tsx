/* React Imports */
import React, { useMemo, useEffect, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Autocomplete,
  TextField,
  InputAdornment,
  Button,
  IconButton,
  Breadcrumbs,
  Typography,
  Stack,
  FormControl,
  RadioGroup,
  Radio,
  FormControlLabel
} from '@mui/material'

/* Icon Imports */
import { Add, Delete, NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useForm, Controller } from 'react-hook-form'
import { isEmpty, debounce } from 'lodash'
import {
  useGetDetailWarehouse,
  useGetListBrand,
  useGetListManagementCenter,
  useGetListSite,
  useGetListStockLocation,
  useGetListWarehousePersona,
  useUpdateWarehouse,
  useGetListCoa,
  useGetTimezone
} from 'src/hooks'

/* Type Imports */
import type {
  IUpdateWarehouseFormInput,
  IPropsOptionWarehouse,
  IListBrand,
  IListManagementCenter,
  IListSite,
  IListWarehousePersona,
  TListCoa,
  IListTimezone
} from 'src/types'

type IProps = {
  masterWarehouseId: string
}

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Master
    </Typography>
  </Link>,
  <Link passHref href='/wms/warehouse'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Warehouse
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Edit Warehouse
  </Typography>
]

const EditWarehouse: React.FC<IProps> = props => {
  const { masterWarehouseId } = props

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [stockLocationQueryString, setStockLocationQueryString] = useState('')
  const [originalOptions, setOriginalOptions] = useState<IPropsOptionWarehouse[]>([])
  const [selectedWarehouses, setSelectedWarehouses] = useState<IPropsOptionWarehouse[]>([])
  const [managementCenterQueryString, setManagementCenterQueryString] = useState('')
  const [siteQueryString, setSiteQueryString] = useState('')
  const [warehousePersonaQueryString, setWarehousePersonaQueryString] = useState('')
  const [brandQueryString, setBrandQueryString] = useState('')
  const [isMaintainExpDateState, setIsMaintainExpDateState] = useState<boolean>(false)
  const [isCustomerState, setIsCustomerState] = useState<boolean>(false)
  const [searchCoa, setSearchCoa] = useState<string>('')

  const optionTimezone = useMemo(() => {
    return useGetTimezone
  }, [])

  /* Queries */
  const dataDetailWarehouse = useGetDetailWarehouse({ masterWarehouseId })
  const { data: detailWarehouse, isSuccess: isGetDetailWarehouseSuccess } = dataDetailWarehouse

  const dataListStockLocation = useGetListStockLocation({ search: stockLocationQueryString })
  const { data, isSuccess } = dataListStockLocation

  const dataListManagementCenter = useGetListManagementCenter(managementCenterQueryString)
  const { data: managementCenterList } = dataListManagementCenter

  const dataListSite = useGetListSite(siteQueryString)
  const { data: siteList } = dataListSite

  const dataListWarehousePersona = useGetListWarehousePersona(warehousePersonaQueryString)
  const { data: warehousePersonaList } = dataListWarehousePersona

  const dataListBrand = useGetListBrand(brandQueryString, '')
  const { data: brandList } = dataListBrand

  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Mutations */
  const { mutate: mutation, isLoading: loadingUpdate } = useUpdateWarehouse({ masterWarehouseId })

  const {
    control,
    setValue,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm<IUpdateWarehouseFormInput>({
    defaultValues: {
      masterWarehouseCode: '',
      masterWarehouseName: '',
      masterWarehouseAddress: '',
      latitude: '',
      longitude: '',
      timezone: null,
      managementCenter: null,
      site: null,
      warehousePersona: null,
      brand: null,
      coa: null
    }
  })

  const brand = watch('brand')

  const warehousePersona = watch('warehousePersona')

  const mandatoryLongLatTimezone = () => {
    if (warehousePersona?.warehousePersonaName) {
      if (warehousePersona?.warehousePersonaName?.toLocaleLowerCase().includes('warehouse')) {
        return false
      }
      return true
    } else {
      return false
    }
  }

  /* Functions */
  const onSelectedStockLocation = (value: IPropsOptionWarehouse | null, index: number) => {
    setSelectedWarehouses(prev =>
      prev.map((warehouse, newIndex) => {
        if (newIndex !== index) return warehouse as IPropsOptionWarehouse
        return { ...value } as IPropsOptionWarehouse
      })
    )
  }

  const onSeachCoa = debounce((text: string) => {
    setSearchCoa(text)
  }, 1000)

  const onSearchStockLocation = debounce((search: string) => setStockLocationQueryString(search), 1000)

  const onSearchManagementCenter = debounce(
    (managementName: string) => setManagementCenterQueryString(managementName),
    1000
  )
  const onSearchSite = debounce((sitesName: string) => setSiteQueryString(sitesName), 1000)
  const onSearchWarehousePersona = debounce(
    (warehousePersonaName: string) => setWarehousePersonaQueryString(warehousePersonaName),
    1000
  )
  const onSearchBrand = debounce((brandName: string) => setBrandQueryString(brandName), 1000)

  const onSubmit = (data: IUpdateWarehouseFormInput) => {
    const payload = {
      masterWarehouseCode: `${data.brand?.brandCode}${data.masterWarehouseCode}`,
      masterWarehouseName: data.masterWarehouseName as string,
      masterWarehouseAddress: data.masterWarehouseAddress as string,
      managementCenterId: data.managementCenter?.managementCenterId as string,
      sitesId: data.site?.sitesId as string,
      warehousePersonaId: data.warehousePersona?.warehousePersonaId as string,
      brandId: data.brand?.brandId as string,
      warehouseList: selectedWarehouses.filter(warehouse => {
        if (isEmpty(warehouse)) return false
        return Boolean(warehouse.warehouseTypeId)
      }),
      isMaintainExpiredDate: isMaintainExpDateState,
      accountId: isCustomerState ? (data.coa?.id as number) : null,
      isCustomer: isCustomerState,
      latitude: data.latitude,
      longitude: data.longitude,
      timezone: data.timezone ? data.timezone.value : null
    }

    mutation(
      {
        ...payload
      },
      {
        onSuccess(data) {
          if (data) {
            router.push(`/wms/warehouse`)
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Warehouse Successfully Edited'
              })
            )
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
        }
      }
    )
  }

  useEffect(() => {
    if (isSuccess) {
      setOriginalOptions(
        data?.data?.map(
          warehouse =>
            ({
              warehouseName: `${warehouse.warehouseTypeLocation} - ${warehouse.warehouseTypeName}`,
              warehouseLocation: warehouse.warehouseTypeLocation,
              warehouseLocationName: warehouse.warehouseTypeName,
              warehouseTypeId: warehouse.warehouseTypeId
            }) as IPropsOptionWarehouse
        )
      )
    }
  }, [isSuccess, data])

  useEffect(() => {
    if (isGetDetailWarehouseSuccess) {
      const warehouseList = detailWarehouse.data.warehouseList?.map(warehouse => {
        if (warehouse?.warehouseId) Reflect.deleteProperty(warehouse, 'warehouseId')
        return warehouse
      })
      const masterWarehouseCode = detailWarehouse.data.masterWarehouseCode.replace(
        detailWarehouse.data.brand?.brandCode,
        ''
      )

      //hapus respon
      if (detailWarehouse.data.sites) Reflect.deleteProperty(detailWarehouse.data.sites, 'sitesMasterWarehouseList')

      setValue('masterWarehouseCode', masterWarehouseCode)
      setValue('masterWarehouseName', detailWarehouse.data.masterWarehouseName)
      setValue('masterWarehouseAddress', detailWarehouse.data.masterWarehouseAddress)
      setValue('managementCenter', detailWarehouse.data.managementCenter)
      setValue('site', detailWarehouse.data.sites)
      setValue('warehousePersona', detailWarehouse.data.warehousePersona)
      setValue('brand', detailWarehouse.data.brand)
      setValue('isMaintainExpiredDate', detailWarehouse?.data.isMaintainExpiredDate)
      setValue(
        'coa',
        detailWarehouse?.data.accountId
          ? {
              companyCode: detailWarehouse?.data.accountCode,
              code: detailWarehouse?.data.accountCode,
              name: detailWarehouse?.data.accountName,
              id: detailWarehouse?.data.accountId
            }
          : null
      )
      if (detailWarehouse?.data.latitude) {
        setValue('latitude', detailWarehouse?.data.latitude)
      }
      if (detailWarehouse?.data.longitude) {
        setValue('longitude', detailWarehouse?.data.longitude)
      }
      if (detailWarehouse?.data.timezone) {
        const findTimezone = optionTimezone.find(val => val.value === detailWarehouse.data.timezone)
        if (findTimezone) {
          setValue('timezone', findTimezone)
        }
      }
      setIsCustomerState(detailWarehouse?.data.isCustomer)
      setIsMaintainExpDateState(detailWarehouse?.data.isMaintainExpiredDate)
      setSelectedWarehouses(warehouseList.sort((a, b) => a.warehouseTypeId - b.warehouseTypeId))
    }
  }, [setValue, isGetDetailWarehouseSuccess, detailWarehouse, optionTimezone])

  /* Variables */
  const availableOptions = useMemo(
    () =>
      originalOptions.filter(option => {
        for (const warehouse of selectedWarehouses) {
          if (warehouse?.warehouseTypeId === option?.warehouseTypeId) return false
        }
        return true
      }),
    [originalOptions, selectedWarehouses]
  )

  const isMainWarehouseSelected = useMemo(
    () => selectedWarehouses.some(warehouse => warehouse.warehouseTypeId === 1),
    [selectedWarehouses]
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit Warehouse' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='site'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={siteList?.data ?? []}
                      getOptionLabel={(option: IListSite) => `${option.sitesCode} - ${option.sitesName}` || ''}
                      isOptionEqualToValue={(option, value) => option.sitesId == value.sitesId}
                      onChange={(_, value) => onChange(value)}
                      disabled
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Site Code'
                          placeholder='Enter Warehouse Site'
                          onChange={e => onSearchSite(e.target.value)}
                          onBlur={() => setSiteQueryString('')}
                          error={Boolean(errors?.site) && Boolean(brand)}
                          helperText={errors?.site && brand ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='managementCenter'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={managementCenterList?.data ?? []}
                      getOptionLabel={(option: IListManagementCenter) =>
                        `${option.managementCode} - ${option.managementName}` || ''
                      }
                      isOptionEqualToValue={(option, value) => option.managementCenterId == value.managementCenterId}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Management Code'
                          placeholder='Enter Management Code'
                          onChange={e => onSearchManagementCenter(e.target.value)}
                          onBlur={() => setManagementCenterQueryString('')}
                          error={Boolean(errors?.managementCenter) && Boolean(brand)}
                          helperText={errors?.managementCenter && brand ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Controller
                  control={control}
                  name='brand'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      disabled={Boolean(detailWarehouse?.data?.brand)}
                      options={brandList?.data ?? []}
                      getOptionLabel={(option: IListBrand) => option.brandName || ''}
                      isOptionEqualToValue={(option, value) => option.brandId == value.brandId}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Brand'
                          placeholder='Enter Brand Name'
                          onChange={e => onSearchBrand(e.target.value)}
                          onBlur={() => setBrandQueryString('')}
                          error={Boolean(errors?.brand)}
                          helperText={errors?.brand ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='masterWarehouseCode'
                  rules={{ required: true }}
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Warehouse Code'
                      placeholder='Enter Warehouse Code'
                      disabled
                      error={Boolean(errors?.masterWarehouseCode) && Boolean(brand)}
                      helperText={errors?.masterWarehouseCode && brand ? 'This is required' : ''}
                      onChange={e => {
                        const value = e.target.value.replace(/[0-9]/gi, '')
                        onChange(value.toUpperCase())
                      }}
                      {...(brand
                        ? {
                            InputProps: {
                              startAdornment: (
                                <InputAdornment position='start'>{brand?.brandCode || '-'}</InputAdornment>
                              )
                            }
                          }
                        : {})}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='masterWarehouseName'
                  rules={{ required: true }}
                  defaultValue=''
                  render={({ field }) => (
                    <TextField
                      {...field}
                      size='small'
                      label='Warehouse Name'
                      placeholder='Enter Warehouse Name'
                      disabled={!brand}
                      error={Boolean(errors?.masterWarehouseName) && Boolean(brand)}
                      helperText={errors?.masterWarehouseName && brand ? 'This is required' : ''}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  control={control}
                  name='masterWarehouseAddress'
                  defaultValue=''
                  rules={{ required: true }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      size='small'
                      label='Address'
                      fullWidth
                      placeholder='Enter Warehouse Address'
                      error={Boolean(errors?.masterWarehouseAddress) && Boolean(brand)}
                      helperText={errors?.masterWarehouseAddress && brand ? 'This is required' : ''}
                    />
                  )}
                />
              </Grid>

              <Grid item xs={6}>
                <Controller
                  control={control}
                  name='warehousePersona'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      options={warehousePersonaList?.data ?? []}
                      getOptionLabel={(option: IListWarehousePersona) => option.warehousePersonaName || ''}
                      isOptionEqualToValue={(option, value) => option.warehousePersonaId == value.warehousePersonaId}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Type'
                          placeholder='Enter Warehouse Persona'
                          onChange={e => onSearchWarehousePersona(e.target.value)}
                          onBlur={() => setWarehousePersonaQueryString('')}
                          error={Boolean(errors?.warehousePersona) && Boolean(brand)}
                          helperText={errors?.warehousePersona && brand ? 'This is required' : ''}
                          fullWidth
                        />
                      )}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Grid container spacing={5} sx={{ mb: 5 }}>
                  <Grid item xs={12} md={4}>
                    <Controller
                      control={control}
                      name='latitude'
                      defaultValue=''
                      rules={{
                        required: { value: mandatoryLongLatTimezone(), message: 'This is required' },
                        pattern: { value: /^-?([0-8]?[0-9]|90)(\.[0-9]{1,10})$/, message: 'Invalid Latitude' }
                      }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          size='small'
                          label='Latitude'
                          fullWidth
                          type='number'
                          disabled={!brand}
                          placeholder='Enter Latitude'
                          error={Boolean(errors?.latitude) && Boolean(brand)}
                          helperText={errors?.latitude && brand ? errors.latitude.message : ''}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Controller
                      control={control}
                      name='longitude'
                      defaultValue=''
                      rules={{
                        required: { value: mandatoryLongLatTimezone(), message: 'This is required' },
                        pattern: {
                          value: /^-?([0-9]{1,2}|1[0-7][0-9]|180)(\.[0-9]{1,10})$/,
                          message: 'Invalid Longitude'
                        }
                      }}
                      render={({ field }) => (
                        <TextField
                          {...field}
                          size='small'
                          label='Longitude'
                          fullWidth
                          type='number'
                          disabled={!brand}
                          placeholder='Enter Longitude'
                          error={Boolean(errors?.longitude) && Boolean(brand)}
                          helperText={errors?.longitude && brand ? errors.longitude.message : ''}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Controller
                      control={control}
                      name='timezone'
                      rules={{ required: mandatoryLongLatTimezone() }}
                      defaultValue={null}
                      render={({ field: { onChange, ...rest } }) => (
                        <Autocomplete
                          {...rest}
                          options={optionTimezone}
                          getOptionLabel={(option: IListTimezone) => option.label || ''}
                          isOptionEqualToValue={(option, value) => option.value == value.value}
                          onChange={(_, value) => {
                            onChange(value)
                          }}
                          disabled={!brand}
                          renderInput={params => (
                            <TextField
                              {...params}
                              size='small'
                              label='Time Zone'
                              placeholder='Enter Time Zone'
                              error={Boolean(errors?.timezone)}
                              helperText={errors?.timezone ? 'This is required' : ''}
                              fullWidth
                            />
                          )}
                        />
                      )}
                    />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Maintain Expired Date</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='is-maintain-exp-date'
                    name='is-maintain-exp-date'
                    row
                    aria-required
                    value={isMaintainExpDateState}
                  >
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          required
                          disabled
                          onChange={() => {
                            setIsMaintainExpDateState(true)
                          }}
                        />
                      }
                      label='Yes'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          required
                          disabled
                          onChange={() => {
                            setIsMaintainExpDateState(false)
                          }}
                        />
                      }
                      label='No'
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Set as Customer</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='is-customer'
                    name='is-customer'
                    row
                    aria-required
                    value={isCustomerState}
                  >
                    <FormControlLabel
                      value={true}
                      control={
                        <Radio
                          required
                          onChange={() => {
                            setIsCustomerState(true)
                          }}
                        />
                      }
                      label='Yes'
                    />
                    <FormControlLabel
                      value={false}
                      control={
                        <Radio
                          required
                          onChange={() => {
                            setIsCustomerState(false)
                          }}
                        />
                      }
                      label='No'
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
              {isCustomerState && (
                <Grid item xs={6}>
                  <Controller
                    control={control}
                    name='coa'
                    rules={{ required: isCustomerState }}
                    defaultValue={null}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        options={resDataCoa?.data ?? []}
                        getOptionLabel={(option: TListCoa) => `${option.code} - ${option.name}` || ''}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        onChange={(_, value) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='COA Customer'
                            size='small'
                            onChange={e => onSeachCoa(e.target.value)}
                            onBlur={() => onSeachCoa('')}
                            error={Boolean(errors?.coa)}
                            helperText={errors?.coa ? 'This is required' : ''}
                            fullWidth
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
              )}
              {selectedWarehouses.map((_, index) => (
                <Grid key={index} item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
                  <Autocomplete
                    onChange={(e, value) => onSelectedStockLocation(value, index)}
                    disabled={index === 0}
                    disablePortal
                    value={selectedWarehouses[index]}
                    id='warehouse-list-stock-location'
                    options={availableOptions ?? []}
                    getOptionLabel={(options: any) => options.warehouseName || ''}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        className='form-control'
                        placeholder='Enter Stock Location'
                        size='small'
                        label='Stock Location'
                        id='outlined-search'
                        onChange={e => onSearchStockLocation(e.target.value)}
                        onBlur={() => setStockLocationQueryString('')}
                      />
                    )}
                  />
                  {index !== 0 && (
                    <IconButton
                      color='error'
                      sx={{ ml: 2 }}
                      onClick={() => {
                        setSelectedWarehouses(prev => prev.filter((_, newIndex) => newIndex !== index))
                      }}
                    >
                      <Delete />
                    </IconButton>
                  )}
                </Grid>
              ))}
              <Grid item xs={12} md={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <Button
                  variant='outlined'
                  startIcon={<Add />}
                  onClick={() =>
                    setSelectedWarehouses(prev => [
                      ...prev,
                      {
                        warehouseName: '',
                        warehouseLocation: '',
                        warehouseLocationName: '',
                        warehouseTypeId: 0
                      }
                    ])
                  }
                >
                  Add More
                </Button>
              </Grid>
            </Grid>
            <Grid display='flex' justifyContent='flex-end' gap={3}>
              <Grid item>
                <LoadingButton
                  variant='outlined'
                  loading={isNavigatingBack}
                  onClick={() => {
                    router.back()
                    setIsNavigatingBack(true)
                  }}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton
                  type='submit'
                  variant='contained'
                  disabled={!isMainWarehouseSelected}
                  loading={loadingUpdate}
                >
                  Submit
                </LoadingButton>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default EditWarehouse
