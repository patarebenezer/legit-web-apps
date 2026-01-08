/* React Imports */
import React, { useState, useEffect, useCallback } from 'react'

/* MUI Imports */
import {
  Grid,
  TextField,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Autocomplete,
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
import { orderBy, uniq, debounce } from 'lodash'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm, Controller } from 'react-hook-form'
import { PersonaAccordion } from 'src/components'
import {
  useAddUser,
  useGetDepartement,
  useGetListMasterWarehouse,
  useGetListPersona,
  useGetListUserRole
} from 'src/hooks'

/* Type Imports */
import type { IDepartementType, IListMasterWarehouse, IListPersona, IListRole } from 'src/types'

interface IProps {
  dynamicRoute: string
}

export type IListGripAccess = {
  name: string
  value: string
}

export type IAddUserFormInput = {
  userCode: string
  userName: string
  password: string
  email: string
  phoneNumber: string
  departments: IDepartementType[] | null
  roleId: IListRole | null
  role: IListGripAccess | null
  warehouseAccess: IListMasterWarehouse | null
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/grip-user' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' href='/wms/grip-user' passHref>
    <Typography sx={{ cursor: 'pointer' }}>GRIP User</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add User
  </Typography>
]

export const gripAccessList: IListGripAccess[] = [
  {
    name: 'Area Manager',
    value: 'AREA_MANAGER'
  },
  {
    name: 'Outlet Leader',
    value: 'OUTLET_LEADER'
  }
]

const AddUserWms: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [activeWarehouseIds, setActiveWarehouseIds] = useState<number[]>([])
  const [shouldShowWarehouseAccessErrorMessage, setShouldShowWarehouseAccessErrorMessage] = useState(false)
  const [isShowPassword, setIsShowPassword] = useState(false)

  /* Mutations */
  const { data: masterWarehouseList, mutateAsync: getMasterWarehouseList } = useGetListMasterWarehouse()
  const { mutate: addUser, isLoading: isAddingUser, isSuccess: isSuccessAddUser } = useAddUser()

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<IAddUserFormInput>({
    defaultValues: {
      userCode: '',
      userName: '',
      password: '',
      phoneNumber: '',
      email: '',
      departments: null,
      roleId: null,
      role: null,
      warehouseAccess: null
    }
  })

  /* Queries */
  const { data: personaList } = useGetListPersona()
  const { data: roleList } = useGetListUserRole()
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
    (formValues: IAddUserFormInput) => {
      if (!activeWarehouseIds.length) {
        return setShouldShowWarehouseAccessErrorMessage(true)
      }
      addUser(
        {
          userCode: formValues.userCode,
          userFullName: formValues.userName,
          password: formValues.password,
          email: formValues.email,
          roleId: formValues.roleId?.id as string,
          role: formValues.role?.value as string,
          warehouseId: formValues.warehouseAccess?.masterWarehouseId as number,
          warehouseCode: formValues.warehouseAccess?.masterWarehouseCode as string,
          warehouseName: formValues.warehouseAccess?.masterWarehouseName as string,
          persona: formValues.warehouseAccess?.persona as string,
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
                msg: 'User Successfully Added'
              })
            )
          }
        }
      )
    },
    [dispatch, addUser, router, activeWarehouseIds]
  )

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    getMasterWarehouseList('')
  }, [getMasterWarehouseList])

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
        <CardHeader title='Add New User ' titleTypographyProps={{ variant: 'h6' }} />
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
                  required: 'This is required',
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
                <Grid item xs={12} md={6}>
                  <Controller
                    control={control}
                    name='warehouseAccess'
                    rules={{ required: true }}
                    defaultValue={null}
                    render={({ field: { onChange, ...rest } }) => (
                      <Autocomplete
                        {...rest}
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
                      />
                    )}
                  />
                </Grid>
              </Grid>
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
            disabled={isAddingUser || isSuccessAddUser}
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
            loading={isAddingUser}
            disabled={isSuccessAddUser || isNavigatingBack}
            onClick={handleSubmit(onSubmit)}
          >
            Submit
          </LoadingButton>
        </CardActions>
      </Card>
    </Stack>
  )
}

export default AddUserWms
