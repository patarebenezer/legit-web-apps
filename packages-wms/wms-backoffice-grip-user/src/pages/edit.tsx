/* React Imports */
import React, { useState, useCallback, useEffect } from 'react'

/* MUI Imports */
import {
  Grid,
  TextField,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Autocomplete,
  FormControlLabel,
  Switch,
  Typography,
  Stack,
  Breadcrumbs,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, Visibility, VisibilityOff } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { debounce, orderBy, uniq } from 'lodash'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm, Controller } from 'react-hook-form'
import { PersonaAccordion } from 'src/components'
import {
  useUpdateUser,
  useGetDetailUser,
  useGetListUserRole,
  useGetListMasterWarehouse,
  useGetListPersona,
  useGetDepartement
} from 'src/hooks'
import { gripAccessList } from './add'

/* Type Imports */
import type { IDepartementType, IListMasterWarehouse, IListPersona, IListRole } from 'src/types'
import type { IListGripAccess, IAddUserFormInput } from './add'

interface IProps {
  userId: string
}

type IUpdateUserFormInput = IAddUserFormInput & { isActive: boolean }

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/grip-user' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' href='/wms/grip-user' passHref>
    <Typography sx={{ cursor: 'pointer' }}>User</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Edit User
  </Typography>
]

const EditUser: React.FC<IProps> = props => {
  const { userId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [activeWarehouseIds, setActiveWarehouseIds] = useState<number[]>([])
  const [shouldShowWarehouseAccessErrorMessage, setShouldShowWarehouseAccessErrorMessage] = useState(false)
  const [isShowPassword, setIsShowPassword] = useState(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<IUpdateUserFormInput>({
    values: {
      userCode: '',
      userName: '',
      password: '',
      phoneNumber: '',
      email: '',
      departments: null,
      roleId: null,
      role: null,
      isActive: false,
      warehouseAccess: null
    }
  })

  /* Mutations */
  const {
    mutate: updateUser,
    isLoading: isUpdatingUser,
    isSuccess: isSuccessUpdateUser
  } = useUpdateUser({ id: userId })
  const { data: masterWarehouseList, mutateAsync: getMasterWarehouseList } = useGetListMasterWarehouse()

  /* Queries */
  const { data: dataDetailUser } = useGetDetailUser({ id: userId })
  const { data: roleList } = useGetListUserRole()
  const { data: personaList } = useGetListPersona()
  const { data: departementList } = useGetDepartement()

  /* Functions */
  const handleMasterWarehouseSearch = debounce((value: string) => getMasterWarehouseList(value), 1000)

  const onCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
    if (e.target.checked) {
      setShouldShowWarehouseAccessErrorMessage(false)
      return setActiveWarehouseIds(prev => orderBy([...prev, id]))
    }
    setActiveWarehouseIds(prev => orderBy(prev.filter(warehouseId => warehouseId !== id)))
  }

  const onAllCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, persona: IListPersona) => {
    if (e.target.checked) {
      setShouldShowWarehouseAccessErrorMessage(false)
      return setActiveWarehouseIds(prev =>
        orderBy(uniq([...prev, ...persona.warehouses.map(warehouse => warehouse.id)]))
      )
    }
    const personaWarehouseIds = persona.warehouses.map(warehouse => warehouse.id)
    setActiveWarehouseIds(prev => orderBy(prev.filter(warehouseId => !personaWarehouseIds.includes(warehouseId))))
  }

  const onSubmit = useCallback(
    (formValues: IUpdateUserFormInput) => {
      if (!activeWarehouseIds.length) {
        return setShouldShowWarehouseAccessErrorMessage(true)
      }
      updateUser(
        {
          ...(formValues.password ? { password: formValues.password } : {}),
          userCode: formValues.userCode,
          userFullName: formValues.userName,
          email: formValues.email,
          roleId: formValues.roleId?.id as string,
          role: formValues.role?.value as string,
          warehouseId: formValues.warehouseAccess?.masterWarehouseId as number,
          warehouseCode: formValues.warehouseAccess?.masterWarehouseCode as string,
          warehouseName: formValues.warehouseAccess?.masterWarehouseName as string,
          persona: formValues.warehouseAccess?.persona as string,
          isActive: formValues.isActive,
          warehouses: activeWarehouseIds,
          phoneNumber: formValues.phoneNumber,
          departments: formValues.departments ? formValues.departments.map(value => value.id) : null
        },
        {
          onSuccess: () => {
            router.push('/wms/grip-user')
            // set notif success and middleware listen this event
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'User Successfully Edited'
              })
            )
          }
        }
      )
    },
    [dispatch, router, updateUser, activeWarehouseIds]
  )

  /* Effects */
  useEffect(() => {
    if (dataDetailUser && roleList) {
      ;(async () => {
        setValue('email', dataDetailUser.data.email)
        setValue('userCode', dataDetailUser.data.userCode)
        setValue('userName', dataDetailUser.data.userFullName)
        setValue('isActive', dataDetailUser.data.isActive)
        setValue('phoneNumber', dataDetailUser.data.phoneNumber)

        try {
          const selectedRole = roleList.data.find(role => role.id === dataDetailUser.data.roleId) || null
          setValue('roleId', selectedRole)
        } catch (error) {
          setValue('roleId', null)
        }

        try {
          const selectedGripAccess =
            gripAccessList.find(gripAccess => gripAccess.value === dataDetailUser.data.role) || null
          setValue('role', selectedGripAccess)
        } catch (error) {
          setValue('role', null)
        }

        try {
          const departments =
            dataDetailUser.data.departments &&
            dataDetailUser.data.departments?.length > 0 &&
            departementList?.data &&
            departementList?.data?.length > 0
              ? departementList?.data.filter(val => dataDetailUser.data.departments?.includes(val.id))
              : null
          console.log('departments', departments)
          setValue('departments', departments)
        } catch (error) {
          setValue('departments', null)
        }

        try {
          const response = await getMasterWarehouseList(dataDetailUser.data.warehouseCode)
          if (!response) throw new Error('An error occurred while fetching master warehouse list')
          const selectedMasterWarehouse = response.data.find(
            warehouse => warehouse.masterWarehouseCode === dataDetailUser.data.warehouseCode
          )
          if (!selectedMasterWarehouse) throw new Error('Master warehouse not found')
          setValue('warehouseAccess', selectedMasterWarehouse)
          getMasterWarehouseList('')
        } catch (error) {
          setValue('warehouseAccess', null)
        }

        setActiveWarehouseIds(dataDetailUser.data.warehouses || [])
      })()
    }
  }, [setValue, getMasterWarehouseList, dataDetailUser, roleList, departementList?.data])

  const watchState = watch()

  const filterDataDepartement = () => {
    const departments = watchState.departments || []

    return departementList?.data ? departementList.data.filter(val => !departments.some(e => e.id === val.id)) : []
  }

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Edit User' titleTypographyProps={{ variant: 'h6' }} />
        <CardContent>
          <Typography fontWeight={'600'} mb={6}>
            User Information
          </Typography>
          <Grid container spacing={7}>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='userCode'
                defaultValue=''
                rules={{ required: true, pattern: /\w+/gi }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    size='small'
                    label='User Code'
                    placeholder='User Code'
                    error={Boolean(errors.userCode)}
                    helperText={errors.userCode ? 'This is required' : ''}
                    onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, '').toUpperCase())}
                    fullWidth
                    disabled
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='userName'
                defaultValue=''
                rules={{ required: true, pattern: /\w+/gi }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    size='small'
                    label='User Name'
                    placeholder='User Name'
                    error={Boolean(errors.userName)}
                    helperText={errors.userName ? 'This is required' : ''}
                    onChange={e => onChange(e.target.value.replace(/[^a-z0-9\s]/gi, ''))}
                    fullWidth
                    disabled
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='email'
                defaultValue=''
                rules={{
                  required: 'This is required',
                  pattern: {
                    value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g,
                    message: 'Invalid email format'
                  }
                }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    size='small'
                    label='Email'
                    placeholder='Email'
                    onChange={e => onChange(e.target.value.replace(/[^a-z0-9\.\@\-]/gi, ''))}
                    error={Boolean(errors.email)}
                    helperText={errors.email ? errors.email.message : ''}
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='password'
                defaultValue=''
                rules={{
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters long'
                  },
                  pattern: {
                    value: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/,
                    message: 'Password must contains at least a number and an uppercased letter'
                  }
                }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    type={isShowPassword ? 'text' : 'password'}
                    size='small'
                    label='Password'
                    placeholder='Password'
                    onChange={e => onChange(e.target.value.replace(/[^a-z0-9]/gi, ''))}
                    error={Boolean(errors.password)}
                    helperText={errors.password ? errors.password.message : ''}
                    fullWidth
                    InputProps={{
                      endAdornment: (
                        <IconButton size='small' onClick={() => setIsShowPassword(prev => !prev)}>
                          {isShowPassword ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                      )
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='phoneNumber'
                defaultValue=''
                rules={{
                  required: 'This is required',
                  minLength: {
                    value: 10,
                    message: 'Phone Number must be at least 8 numbers long'
                  }
                }}
                render={({ field: { onChange, ...rest } }) => (
                  <TextField
                    {...rest}
                    type='tel'
                    size='small'
                    label='Phone Number'
                    placeholder='Phone Number'
                    onChange={e => {
                      const regex = /^[0-9\b]+$/
                      if (regex.test(e.target.value)) {
                        onChange(e.target.value)
                      } else if (rest.value.length === 1) {
                        onChange('')
                      }
                    }}
                    error={Boolean(errors.phoneNumber)}
                    helperText={errors.phoneNumber ? errors.phoneNumber.message : ''}
                    fullWidth
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='roleId'
                rules={{ required: true }}
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={roleList?.data || []}
                    getOptionLabel={(options: IListRole) => options.name || ''}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    fullWidth
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        placeholder='Enter User Role'
                        size='small'
                        label='User Role'
                        error={Boolean(errors.roleId)}
                        helperText={errors.roleId ? 'This is required' : ''}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                control={control}
                name='role'
                rules={{ required: true }}
                defaultValue={null}
                render={({ field: { onChange, ...rest } }) => (
                  <Autocomplete
                    {...rest}
                    options={gripAccessList}
                    getOptionLabel={(options: IListGripAccess) => options.name || ''}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    fullWidth
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        placeholder='Enter User GRIP Access'
                        size='small'
                        label='GRIP Access'
                        error={Boolean(errors.role)}
                        helperText={errors.role ? 'This is required' : ''}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Grid container spacing={7}>
                <Grid item xs={12}>
                  <Typography fontWeight={'600'}>User Access</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Controller
                    control={control}
                    name='warehouseAccess'
                    rules={{ required: true }}
                    defaultValue={null}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
                        disablePortal
                        options={masterWarehouseList?.data || []}
                        getOptionLabel={(options: IListMasterWarehouse) => options.masterWarehouseName || ''}
                        isOptionEqualToValue={(option, value) => option.masterWarehouseId === value.masterWarehouseId}
                        fullWidth
                        onChange={(_, value: any) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            placeholder='Enter Warehouse Access'
                            size='small'
                            label='Warehouse Access'
                            onChange={e => handleMasterWarehouseSearch(e.target.value)}
                            onBlur={() => getMasterWarehouseList('')}
                            error={Boolean(errors.warehouseAccess)}
                            helperText={errors.warehouseAccess ? 'This is required' : ''}
                          />
                        )}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='departments'
                    rules={{ required: true }}
                    defaultValue={null}
                    render={({ field: { onChange } }) => (
                      <Autocomplete
                        multiple
                        options={filterDataDepartement() || []}
                        getOptionLabel={(options: IDepartementType) => options.name || ''}
                        fullWidth
                        onChange={(_, value: any) => onChange(value)}
                        renderInput={params => (
                          <TextField
                            {...params}
                            placeholder='Departement Category Access'
                            size='small'
                            label='Departement Category Access'
                            error={Boolean(errors.departments)}
                            helperText={errors.departments ? 'This is required' : ''}
                          />
                        )}
                        value={watchState.departments || []}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sm={6} md={12}>
              <Controller
                control={control}
                name='isActive'
                defaultValue={false}
                render={({ field: { value, ...rest } }) => (
                  <FormControlLabel control={<Switch checked={value} {...rest} />} label='Active' />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography>Warehouse Access</Typography>
            </Grid>
          </Grid>
        </CardContent>
        {personaList?.data.map((persona, index) => (
          <PersonaAccordion
            key={index}
            index={index}
            totalPersona={personaList.data.length}
            activeWarehouseIds={activeWarehouseIds}
            currentPersona={persona}
            onCheckboxChange={onCheckboxChange}
            onAllCheckboxChange={onAllCheckboxChange}
          />
        ))}
        {shouldShowWarehouseAccessErrorMessage ? (
          <CardContent>
            <Typography color='error'>Please check at least one access</Typography>
          </CardContent>
        ) : null}
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            loading={isNavigatingBack}
            disabled={isUpdatingUser || isSuccessUpdateUser}
            variant='outlined'
            color='secondary'
            onClick={() => {
              setIsNavigatingBack(true)
              router.back()
            }}
          >
            Cancel
          </LoadingButton>
          <LoadingButton
            color='primary'
            variant='contained'
            loading={isUpdatingUser}
            disabled={isSuccessUpdateUser || isNavigatingBack}
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default EditUser
