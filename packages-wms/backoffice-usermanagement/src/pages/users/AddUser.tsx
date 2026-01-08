import { useForm } from 'react-hook-form'
import {
  Card,
  Box,
  Button,
  Breadcrumbs,
  Link,
  Typography,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Autocomplete
} from '@mui/material'
import { get } from 'lodash'
import { useRouter } from 'next/router'
import { BrandV2Props, CreateUserOffice, OutletV2Props } from 'src/types'
import {
  useAddUserBackoffice,
  useGetAllRoles,
  useGetDropdownWarehouse,
  useGetDropdownOutlet,
  useGetListBrandV2,
  useGetListOutletV2,
  useGetDropdownBrand
} from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useEffect, useState } from 'react'

export default function AddUser() {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors }
  } = useForm<CreateUserOffice>()

  const watchState = watch()
  const payloadListOutletV2 = watchState.selectedBrandIdsV2?.map(e => e.brandId)
  const mutation = useAddUserBackoffice()
  const QueryListRole = useGetAllRoles()
  const QueryListWarehouse = useGetDropdownWarehouse()
  const QueryListBrand = useGetDropdownBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const QueryListOutlet = useGetDropdownOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const queryListBrandV2 = useGetListBrandV2()
  const queryListOutletV2 = useGetListOutletV2(payloadListOutletV2 || [])
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (watchState.selectedBrandIdsV2) {
      queryListOutletV2.refetch()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [watchState.selectedBrandIdsV2])

  useEffect(() => {
    if (queryListOutletV2.data?.data?.data) {
      const temp = getValues().selectedOutletIdsV2?.filter(e =>
        queryListOutletV2.data?.data?.data.some((outlet: OutletV2Props) => outlet.outletId === e.outletId)
      )
      setValue('selectedOutletIdsV2', temp)
    }
  }, [getValues, queryListOutletV2.data?.data?.data, setValue])

  const onSubmit = (val: CreateUserOffice) => {
    const payload: CreateUserOffice = {
      ...val,
      isBlocked: false,
      blockedReason: '',
      emailFacebook: '',
      brandIdsV2: val.selectedBrandIdsV2?.map(e => e.brandId),
      outletIdsV2: val.selectedOutletIdsV2?.map(e => e.outletId)
    }

    delete payload.selectedBrandIdsV2
    delete payload.selectedOutletIdsV2

    mutation.mutate(payload, {
      onSuccess(data) {
        if (data) {
          router.push('/users')
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Add User'
            })
          )
        }
      },
      onError(err) {
        console.log(err)
      }
    })
  }

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          User Management
        </Link>
        <Link underline='hover' color='inherit' href='/en/user-management/users'>
          User
        </Link>
        <Typography color='text.primary'>Add User</Typography>
      </Breadcrumbs>
      <form>
        <Card sx={{ marginTop: 5 }}>
          <CardHeader title='Add User' />
          <CardContent>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <Typography variant='body1'>Profile</Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Name*'
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Name'
                  {...register('name', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'name.message', '') === '' ? false : true}
                />
                {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Email*'
                  fullWidth
                  id='outlined-search'
                  placeholder='Enter Email'
                  {...register('email', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'email.message', '') === '' ? false : true}
                />
                {errors.email && <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>}
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  multiple
                  options={QueryListRole?.data?.data?.data || []}
                  onChange={(e, values: any) => {
                    setValue(
                      'roleIds',
                      values?.map((e: any) => e?.id)
                    )
                  }}
                  getOptionLabel={opt => opt.name}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Role'
                      required
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Role'
                      color='error'
                      error={get(errors, 'roleIds.message', '') === '' ? false : true}
                    />
                  )}
                />

                {errors.roleIds && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.roleIds.message}</FormHelperText>
                )}
              </Grid>

              <Grid item xs={12}>
                <TextField
                  size='small'
                  className='form-control'
                  label='Phone number*'
                  fullWidth
                  id='outlined-search'
                  onKeyPress={event => {
                    if (!/[0-9]/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  placeholder='Enter phone number'
                  {...register('mobilePhoneNumber')}
                  color='error'
                  error={get(errors, 'mobilePhoneNumber.message', '') === '' ? false : true}
                />
                {errors.mobilePhoneNumber && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.mobilePhoneNumber.message}</FormHelperText>
                )}
              </Grid>

              <Grid item xs={12}>
                <TextField
                  type='date'
                  size='small'
                  label='Date of birth*'
                  fullWidth
                  id='outlined-search'
                  color='error'
                  {...register('dob', {
                    required: 'This is required'
                  })}
                  InputLabelProps={{
                    shrink: true
                  }}
                  error={get(errors, 'dob.message', '') === '' ? false : true}
                />
                {errors.dob && <FormHelperText sx={{ color: 'error.main' }}>{errors.dob.message}</FormHelperText>}
              </Grid>

              <Grid item xs={12}>
                <Typography variant='body1'>Gender*</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                  >
                    <FormControlLabel
                      value='F'
                      control={
                        <Radio
                          size='small'
                          {...register('gender', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Female'
                    />
                    <FormControlLabel
                      value='M'
                      control={
                        <Radio
                          size='small'
                          {...register('gender', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Male'
                    />
                  </RadioGroup>
                  {errors?.gender && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.gender?.message}</>
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Typography variant='body1'>Warehouse</Typography>
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  options={QueryListWarehouse?.data?.data?.data || []}
                  getOptionLabel={(opt: any) => opt.masterWarehouseName}
                  onChange={(e, values: any) => {
                    setValue('warehouseId', values?.masterWarehouseId)
                    setValue('warehouseCode', values?.masterWarehouseCode)
                    setValue('warehouseName', values?.masterWarehouseName)
                    setValue('persona', values?.persona)
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Warehouse'
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Warehouse'
                      color='error'
                      error={get(errors, 'warehouseId.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.warehouseId && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.warehouseId.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Brand</Typography>
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  multiple
                  options={QueryListBrand?.data?.data?.data || []}
                  getOptionLabel={(opt: any) => opt.brandName}
                  onChange={(e, values: any) => {
                    setValue(
                      'brandIds',
                      values?.map((e: any) => e?.brandId)
                    )
                    setParamsBrand(values?.map((e: any) => e?.brandId))
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Brand'
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Brand'
                      color='error'
                      error={get(errors, 'brandIds.message', '') === '' ? false : true}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Outlet</Typography>
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  multiple
                  options={QueryListOutlet?.data?.data || []}
                  getOptionLabel={(opt: any) => opt.outletName}
                  disabled={!paramsBrand}
                  onChange={(e, values: any) => {
                    setValue(
                      'outletIds',
                      values?.map((e: any) => e?.id)
                    )
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Outlet'
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Outlet'
                      color='error'
                      error={get(errors, 'outletId.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.outletId && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.outletId.message}</FormHelperText>
                )}
              </Grid>

              {/* Brand V2 */}
              <Grid item xs={12}>
                <Typography variant='body1'>Brand V2</Typography>
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  multiple
                  options={(queryListBrandV2?.data?.data?.data as BrandV2Props[]) || []}
                  renderOption={(props, option) => (
                    <li {...props} key={option.brandId}>
                      {option.brandName}
                    </li>
                  )}
                  getOptionLabel={opt => opt.brandName}
                  isOptionEqualToValue={(option, value) => option.brandId === value.brandId}
                  value={watchState.selectedBrandIdsV2 || []}
                  onChange={(_, values) => {
                    setValue('selectedBrandIdsV2', values)
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Brand V2'
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Brand V2'
                      color='error'
                      error={get(errors, 'selectedBrandIdsV2.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.selectedBrandIdsV2 && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.selectedBrandIdsV2.message}</FormHelperText>
                )}
              </Grid>

              {/* Outlet V2 */}
              <Grid item xs={12}>
                <Typography variant='body1'>Outlet V2</Typography>
              </Grid>

              <Grid item xs={12}>
                <Autocomplete
                  disablePortal
                  multiple
                  options={(queryListOutletV2?.data?.data?.data as OutletV2Props[]) || []}
                  renderOption={(props, option) => (
                    <li {...props} key={option.outletId}>
                      {option.outletName}
                    </li>
                  )}
                  getOptionLabel={opt => opt.outletName}
                  isOptionEqualToValue={(option, value) => option.outletId === value.outletId}
                  value={watchState.selectedOutletIdsV2 || []}
                  onChange={(_, values) => {
                    setValue('selectedOutletIdsV2', values)
                  }}
                  sx={{ width: '100%' }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      size='small'
                      className='form-control'
                      label='Outlet V2'
                      fullWidth
                      id='outlined-search'
                      placeholder='Select Outlet V2'
                      color='error'
                      error={get(errors, 'selectedOutletIdsV2.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.selectedOutletIdsV2 && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.selectedOutletIdsV2.message}</FormHelperText>
                )}
              </Grid>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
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
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val))}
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
                        dob: '',
                        email: '',
                        outletId: '',
                        // gender: '',
                        password: '',
                        mobilePhoneNumber: '',
                        roleIds: '',
                        userCode: '',
                        name: '',
                        warehouseCode: '',
                        persona: '',
                        warehouseName: ''
                      })
                      router.push(`/users`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            </Grid>
          </CardContent>
        </Card>
      </form>
    </>
  )
}
