/* React Imports */
import React, { useEffect, useMemo, useState } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Autocomplete,
  TextField,
  Button,
  IconButton,
  Breadcrumbs,
  Stack,
  Typography,
  InputAdornment,
  FormControl,
  RadioGroup,
  FormHelperText,
  Radio,
  FormControlLabel,
  Box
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
  useGetListStockLocation,
  useGetListStockLocationMutation,
  useAddWarehouse,
  useGetListManagementCenter,
  useGetListSite,
  useGetListWarehousePersona,
  useGetListBrand,
  useGetListCoa,
  useGetTimezone
} from 'src/hooks'

/* Type Imports */
import type {
  IAddWarehouseFormInput,
  IListBrand,
  IListManagementCenter,
  IListSite,
  IListTimezone,
  IListWarehousePersona,
  IPropsOptionWarehouse,
  TListCoa
} from 'src/types'

type IProps = {
  dynamicRoute: string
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
    Add New Warehouse
  </Typography>
]

const AddWarehouse: React.FC<IProps> = props => {
  /* PARAMS */
  const { dynamicRoute } = props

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
  const [searchCoa, setSearchCoa] = useState<string>('')

  const optionTimezone = useMemo(() => {
    return useGetTimezone
  }, [])

  /* Queries */
  const dataListStockLocation = useGetListStockLocation({ search: stockLocationQueryString })
  const { data, isSuccess } = dataListStockLocation

  const dataListManagementCenter = useGetListManagementCenter(managementCenterQueryString)
  const { data: managementCenterList } = dataListManagementCenter

  const dataListSite = useGetListSite(siteQueryString)
  const { data: siteList } = dataListSite

  const dataListWarehousePersona = useGetListWarehousePersona(warehousePersonaQueryString)
  const { data: warehousePersonaList } = dataListWarehousePersona

  const { data: resDataCoa } = useGetListCoa({ search: searchCoa })

  /* Mutations */
  const { mutateAsync: fetchStockLocation } = useGetListStockLocationMutation()
  const { mutate: mutation, isLoading: loadingSubmit } = useAddWarehouse()

  const {
    control,
    watch,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IAddWarehouseFormInput>({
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

  const [brand, site, isCustomer, warehousePersona] = watch(['brand', 'site', 'isCustomer', 'warehousePersona'])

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

  const dataListBrand = useGetListBrand(brandQueryString, site?.sitesCode || '')
  const { data: brandList } = dataListBrand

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

  const onSubmit = (data: IAddWarehouseFormInput) => {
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
      isMaintainExpiredDate: data?.isMaintainExpiredDate.toString() === 'true',
      accountId: data?.isCustomer.toString() === 'true' ? (data.coa?.id as number) : null,
      isCustomer: data?.isCustomer.toString() === 'true',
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
                msg: 'Warehouse Successfully Added'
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

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (isSuccess) {
      const options = data?.data?.map(
        warehouse =>
          ({
            warehouseName: `${warehouse.warehouseTypeLocation} - ${warehouse.warehouseTypeName}`,
            warehouseLocation: warehouse.warehouseTypeLocation,
            warehouseLocationName: warehouse.warehouseTypeName,
            warehouseTypeId: warehouse.warehouseTypeId
          }) as IPropsOptionWarehouse
      )

      setOriginalOptions(options)
    }
  }, [isSuccess, data])

  useEffect(() => {
    ;(async () => {
      const response = await fetchStockLocation({ search: 'main' })
      const mainStockLocation = response.data.find(stockLocation => stockLocation.warehouseTypeLocation === 'MAIN')
      if (mainStockLocation) {
        setSelectedWarehouses([
          {
            warehouseName: `${mainStockLocation.warehouseTypeLocation} - ${mainStockLocation.warehouseTypeName}`,
            warehouseLocation: mainStockLocation.warehouseTypeLocation,
            warehouseLocationName: mainStockLocation.warehouseTypeName,
            warehouseTypeId: mainStockLocation.warehouseTypeId
          }
        ])
      }
    })()
  }, [fetchStockLocation])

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
        <CardHeader title='Add New Warehouse' />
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
                      onChange={(_, value) => {
                        onChange(value)
                        setValue('brand', null)
                        setValue('managementCenter', null)
                        setValue('masterWarehouseCode', '')
                        setValue('masterWarehouseName', '')
                        setValue('masterWarehouseAddress', '')
                        setValue('warehousePersona', null)
                        setValue('coa', null)
                        setValue('latitude', '')
                        setValue('longitude', '')
                        setValue('timezone', null)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Site Code'
                          placeholder='Enter Warehouse Site'
                          onChange={e => onSearchSite(e.target.value)}
                          onBlur={() => setSiteQueryString('')}
                          error={Boolean(errors?.site)}
                          helperText={errors?.site ? 'This is required' : ''}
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
                          placeholder='Enter Management Center'
                          onChange={e => onSearchManagementCenter(e.target.value)}
                          onBlur={() => setManagementCenterQueryString('')}
                          error={Boolean(errors?.managementCenter)}
                          helperText={errors?.managementCenter ? 'This is required' : ''}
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
                      options={brandList?.data ?? []}
                      getOptionLabel={(option: IListBrand) => `${option.brandCode} - ${option.brandName}` || ''}
                      isOptionEqualToValue={(option, value) => option.brandId == value.brandId}
                      onChange={(_, value) => {
                        onChange(value)
                      }}
                      disabled={!Boolean(site)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Brand Code'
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
                  rules={{
                    required: { value: true, message: 'This is required' }
                  }}
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      size='small'
                      label='Warehouse Code'
                      placeholder='Enter Warehouse Code'
                      disabled={!brand}
                      error={Boolean(errors?.masterWarehouseCode) && Boolean(brand)}
                      helperText={errors?.masterWarehouseCode && brand ? errors.masterWarehouseCode.message : ''}
                      onChange={e => {
                        const value = e.target.value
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
                      disabled={!brand}
                      placeholder='Enter Warehouse Address'
                      error={Boolean(errors?.masterWarehouseAddress) && Boolean(brand)}
                      helperText={errors?.masterWarehouseAddress && brand ? 'This is required' : ''}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='warehousePersona'
                  rules={{ required: true }}
                  defaultValue={null}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      disabled={!brand}
                      options={warehousePersonaList?.data ?? []}
                      getOptionLabel={(option: IListWarehousePersona) => option.warehousePersonaName || ''}
                      isOptionEqualToValue={(option, value) => option.warehousePersonaId == value.warehousePersonaId}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          label='Type'
                          placeholder='Enter Warehouse Type'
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
                  <Controller
                    control={control}
                    name='isMaintainExpiredDate'
                    rules={{ required: { value: true, message: 'This Fields Is Required' } }}
                    render={({ field }) => (
                      <RadioGroup {...field}>
                        <Box sx={{ display: 'flex' }}>
                          <FormControlLabel value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel value={false} control={<Radio />} label='No' />
                        </Box>
                      </RadioGroup>
                    )}
                  />
                  {errors.isMaintainExpiredDate && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.isMaintainExpiredDate.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body2'>Set as Customer</Typography>
                <FormControl fullWidth>
                  <Controller
                    control={control}
                    name='isCustomer'
                    rules={{ required: { value: true, message: 'This Fields Is Required' } }}
                    render={({ field }) => (
                      <RadioGroup {...field}>
                        <Box sx={{ display: 'flex' }}>
                          <FormControlLabel value={true} control={<Radio />} label='Yes' />
                          <FormControlLabel value={false} control={<Radio />} label='No' />
                        </Box>
                      </RadioGroup>
                    )}
                  />
                  {errors.isCustomer && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.isCustomer.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              {isCustomer?.toString() === 'true' && (
                <Grid item xs={6}>
                  <Controller
                    control={control}
                    name='coa'
                    rules={{ required: isCustomer?.toString() === 'true' }}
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
                    fullWidth
                    disablePortal
                    onChange={(e, value) => onSelectedStockLocation(value, index)}
                    disabled={index === 0}
                    value={selectedWarehouses[index]}
                    options={availableOptions ?? []}
                    getOptionLabel={options => options.warehouseName || ''}
                    renderInput={params => (
                      <TextField
                        {...params}
                        placeholder='Enter Stock Location'
                        size='small'
                        label='Stock Location'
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
                  disabled={loadingSubmit}
                >
                  Cancel
                </LoadingButton>
              </Grid>
              <Grid item>
                <LoadingButton
                  type='submit'
                  variant='contained'
                  disabled={!isMainWarehouseSelected}
                  loading={loadingSubmit}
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

export default AddWarehouse
