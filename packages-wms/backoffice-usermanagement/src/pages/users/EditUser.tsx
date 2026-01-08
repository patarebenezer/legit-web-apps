import { useState, useMemo, useCallback, useEffect } from 'react'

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
  Autocomplete,
  LinearProgress,
  InputAdornment,
  Tooltip,
  IconButton
} from '@mui/material'
import { InfoRounded } from '@mui/icons-material'
import { get, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import { BrandV2Props, OutletV2Props, UpdateUserOffice } from 'src/types'
import {
  useUpdateUserBackoffice,
  useGetDetailUserBackoffice,
  useGetAllRoles,
  useGetDropdownWarehouse,
  useGetDropdownOutlet,
  useGetListBrandV2,
  useGetListOutletV2,
  useGetDropdownBrand
} from 'src/hooks'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

type IProps = {
  id: string
}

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
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

export function EditUser(props: IProps) {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors }
  } = useForm<UpdateUserOffice>()

  const watchState = watch()
  const payloadListOutletV2 = watchState.selectedBrandIdsV2?.map(e => e.brandId)
  const mutation = useUpdateUserBackoffice()
  const { data: QueryUserDetail, refetch } = useGetDetailUserBackoffice(props.id)
  const QueryListRole = useGetAllRoles()
  const QueryListWarehouse = useGetDropdownWarehouse()
  const QueryListBrand = useGetDropdownBrand()
  const [paramsBrand, setParamsBrand] = useState<any>()
  const QueryListOutlet = useGetDropdownOutlet({ brandIds: paramsBrand ? paramsBrand : null })
  const queryListBrandV2 = useGetListBrandV2()
  const queryListOutletV2 = useGetListOutletV2(payloadListOutletV2 || [])
  const dispatch = useAppDispatch()
  const [status, setStatus] = useState<string>('')
  const [firstLoadBrandV2, setFirstLoadBrandV2] = useState<boolean>(true)
  const [firstLoadOutletV2, setFirstLoadOutletV2] = useState<boolean>(true)

  useEffect(() => {
    if (!isEmpty(QueryUserDetail?.data?.data)) {
      const {
        name,
        dob,
        email,
        masterWarehouseCode,
        masterWarehouseId,
        masterWarehouseName,
        roles,
        mobilePhoneNumber,
        gender,
        // outletName,
        blockedReason,
        emailFacebook,
        isBlocked,
        persona,
        // outletId,
        brandIdsV2,
        outletIdsV2,
        brandIds,
        outletIds
      } = QueryUserDetail?.data?.data || {}

      setValue('name', name)
      setValue('dob', dob)
      setValue('email', email)
      setValue('emailFacebook', emailFacebook)
      setValue('warehouseId', masterWarehouseId)
      setValue('warehouseName', masterWarehouseName)
      setValue('persona', persona)
      setValue('warehouseCode', masterWarehouseCode)
      setValue(
        'roleIds',
        roles?.map((e: any) => e?.id)
      )
      setValue('isBlocked', isBlocked)
      setValue('blockedReason', blockedReason)
      setValue('mobilePhoneNumber', mobilePhoneNumber)
      setValue('gender', gender)
      // setValue('outletId', outletId)
      // setValue('outletName', outletName)
      setValue('brandIdsV2', brandIdsV2)
      setValue('outletIdsV2', outletIdsV2)
      setValue('brandIds', brandIds)
      setValue('outletIds', outletIds)
      setParamsBrand(brandIds)
    }
  }, [QueryUserDetail?.data?.data, setValue])

  useEffect(() => {
    if (watchState?.brandIdsV2 && queryListBrandV2.data?.data?.data && firstLoadBrandV2) {
      const temp = queryListBrandV2.data?.data?.data?.filter((e: BrandV2Props) =>
        watchState.brandIdsV2?.some(brandId => brandId === e.brandId)
      )
      setValue('selectedBrandIdsV2', temp)
      setFirstLoadBrandV2(false)
    }
  }, [firstLoadBrandV2, queryListBrandV2.data?.data?.data, setValue, watchState.brandIdsV2])

  useEffect(() => {
    if (watchState?.outletIdsV2 && queryListOutletV2.data?.data?.data && firstLoadOutletV2) {
      const temp = queryListOutletV2.data?.data?.data?.filter((e: OutletV2Props) =>
        watchState.outletIdsV2?.some(outletId => outletId === e.outletId)
      )
      setValue('selectedOutletIdsV2', temp)
      setFirstLoadOutletV2(false)
    }
  }, [firstLoadOutletV2, queryListOutletV2.data?.data?.data, setValue, watchState.outletIdsV2])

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

  const onSubmit = useCallback(
    (val: UpdateUserOffice) => {
      const payload: UpdateUserOffice & { id: string } = {
        ...val,
        id: props.id,
        brandIdsV2: val.selectedBrandIdsV2?.map(e => e.brandId),
        outletIdsV2: val.selectedOutletIdsV2?.map(e => e.outletId)
      }

      delete payload.selectedBrandIdsV2
      delete payload.selectedOutletIdsV2

      mutation.mutate(payload, {
        onSuccess(data) {
          if (data) {
            refetch()
            router.push('/users')
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Update User'
              })
            )
          }
        },
        onError(err) {
          console.log(err)
        }
      })
    },
    [dispatch, mutation, props.id, refetch, router]
  )

  const RenderForm = useMemo(() => {
    if (
      !QueryUserDetail?.data?.data ||
      !QueryListRole?.data?.data?.data ||
      !QueryListWarehouse?.data?.data?.data ||
      !QueryListBrand?.data?.data?.data
    ) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <>
          <Breadcrumbs separator='›' aria-label='breadcrumb'>
            <Link underline='hover' color='inherit' href='/en'>
              Home
            </Link>
            <Link underline='hover' color='inherit' href='/en'>
              User Management
            </Link>
            <Link underline='hover' color='inherit' href='/en/users'>
              User
            </Link>
            <Typography color='text.primary'>Update User</Typography>
          </Breadcrumbs>
          <form>
            <Card sx={{ marginTop: 5 }}>
              <CardHeader title='Update User' />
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
                      placeholder='Enter Name'
                      {...register('name', {
                        required: 'This is required'
                      })}
                      InputLabelProps={{
                        shrink: true
                      }}
                      disabled={!QueryUserDetail?.data?.data?.canEditName}
                      sx={style}
                      color='error'
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Tooltip title='After change name, you will not be able to change it for 30 days'>
                              <IconButton>
                                <InfoRounded />
                              </IconButton>
                            </Tooltip>
                          </InputAdornment>
                        )
                      }}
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
                      placeholder='Enter Email'
                      {...register('email', {
                        required: 'This is required'
                      })}
                      InputLabelProps={{
                        shrink: true
                      }}
                      sx={style}
                      color='error'
                      error={get(errors, 'email.message', '') === '' ? false : true}
                    />
                    {errors.email && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.email.message}</FormHelperText>
                    )}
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
                      defaultValue={
                        QueryUserDetail?.data?.data?.roles !== undefined
                          ? QueryListRole?.data?.data?.data?.filter((_e: { id: string }) =>
                              QueryUserDetail?.data?.data?.roles?.find((_f: { id: string }) => _f?.id === _e?.id)
                            )
                          : 0 ?? 0
                      }
                      getOptionLabel={opt => opt.name}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          size='small'
                          className='form-control'
                          label='Role'
                          required
                          fullWidth
                          placeholder='Select Role'
                          sx={style}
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
                      placeholder='Enter phone number'
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      {...register('mobilePhoneNumber', {})}
                      InputLabelProps={{
                        shrink: true
                      }}
                      color='error'
                      sx={style}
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
                      label='Date of birth'
                      fullWidth
                      color='error'
                      defaultValue={QueryUserDetail?.data?.data?.dob}
                      InputLabelProps={{
                        shrink: true
                      }}
                      {...register('dob', {
                        required: 'This is required'
                      })}
                      sx={style}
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
                        defaultValue={QueryUserDetail?.data?.data?.gender}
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
                      defaultValue={
                        QueryListWarehouse?.data?.data?.data &&
                        QueryListWarehouse?.data?.data?.data[
                          QueryListWarehouse?.data?.data?.data?.findIndex(
                            (x: any) => x?.masterWarehouseId === QueryUserDetail?.data?.data?.masterWarehouseId
                          ) ?? 0
                        ]
                      }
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
                          sx={style}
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
                      defaultValue={
                        QueryUserDetail?.data?.data?.brandIds || QueryListBrand?.data?.data?.data
                          ? QueryListBrand?.data?.data?.data?.filter((e: any) =>
                              QueryUserDetail?.data?.data?.brandIds?.find((f: any) => e?.brandId === f)
                            )
                          : [] ?? []
                      }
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
                      options={QueryListOutlet?.data?.data || []}
                      getOptionLabel={(opt: any) => opt.outletName}
                      multiple
                      onChange={(e, values: any) => {
                        setValue(
                          'outletIds',
                          values?.map((e: any) => e?.id)
                        )
                      }}
                      defaultValue={
                        QueryUserDetail?.data?.data?.outletIds || QueryListOutlet?.data?.data
                          ? QueryListOutlet?.data?.data?.filter((e: any) =>
                              QueryUserDetail?.data?.data?.outletIds?.find((f: any) => e?.id === f)
                            )
                          : [] ?? []
                      }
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
                          sx={style}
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
                      value={watchState?.selectedBrandIdsV2 || []}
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
                      value={watchState?.selectedOutletIdsV2 || []}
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

                  <Grid item xs={12} sx={{ mt: 3 }}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl fullWidth sx={{ mb: 5 }}>
                      <RadioGroup
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={QueryUserDetail?.data?.data?.isBlocked}
                      >
                        <FormControlLabel
                          value={false}
                          control={
                            <Radio
                              {...register('isBlocked', {})}
                              onChange={() => {
                                setStatus('Active')
                                setValue('blockedReason', '')
                              }}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          value={true}
                          control={
                            <Radio
                              {...register('isBlocked', {})}
                              onChange={() => {
                                setStatus('Block')
                              }}
                            />
                          }
                          label='Block'
                        />
                      </RadioGroup>
                    </FormControl>
                    {status === 'Block' && (
                      <Grid item xs={12} sm={6}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Reason'
                          fullWidth
                          defaultValue={QueryUserDetail?.data?.data?.blockedReason}
                          id='outlined-search'
                          placeholder='Enter Reason'
                          {...register('blockedReason', {
                            required: status === 'Block'
                          })}
                          sx={style}
                          color='error'
                          error={get(errors, 'blockedReason.message', '') === '' ? false : true}
                        />
                        {errors.blockedReason && (
                          <FormHelperText sx={{ color: 'error.main' }}>{errors.blockedReason.message}</FormHelperText>
                        )}
                      </Grid>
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
                            // warehouseId: '',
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
  }, [
    QueryUserDetail?.data?.data,
    QueryListRole?.data?.data?.data,
    QueryListWarehouse?.data?.data?.data,
    QueryListOutlet?.data?.data,
    register,
    errors,
    QueryListBrand?.data?.data?.data,
    queryListBrandV2?.data?.data?.data,
    watchState.selectedBrandIdsV2,
    watchState.selectedOutletIdsV2,
    queryListOutletV2?.data?.data?.data,
    status,
    mutation?.isLoading,
    handleSubmit,
    setValue,
    onSubmit,
    reset,
    router
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditUser
