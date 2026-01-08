/* React Imports */
import React, { useCallback, useEffect, useState } from 'react'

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
  TableContainer,
  Paper,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
  styled,
  tableCellClasses,
  Checkbox
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { useGetListAccess, useAddRole } from 'src/hooks'
import { IListAccess } from 'src/types'

interface IProps {
  dynamicRoute: string
}

type IRoleAccesses = IListAccess & { isView: boolean; isManage: boolean }

type IAddUserRoleFormInput = {
  name: string | null
  isActive: { label: string; value: boolean } | null
  roleAccesses: IRoleAccesses[]
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/role-grip' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' href='/wms/role-grip' passHref>
    <Typography sx={{ cursor: 'pointer' }}>User Role</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add GRIP User Role
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const AddUserRole: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [formDefaultValues, setFormDefaultValues] = useState<IAddUserRoleFormInput>({
    isActive: null,
    name: '',
    roleAccesses: []
  })

  /* Queries */
  const { data: accessList } = useGetListAccess()

  /* Hooks */
  const router = useRouter()
  const mutation = useAddRole()
  const dispatch = useAppDispatch()
  const {
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm<IAddUserRoleFormInput>({
    values: formDefaultValues
  })

  const { fields } = useFieldArray({ control, name: 'roleAccesses' })

  /* Functions */
  const onSubmit = useCallback(
    (data: IAddUserRoleFormInput) => {
      try {
        mutation.mutate(
          {
            name: data.name as string,
            isActive: data.isActive?.value as boolean,
            roleAccesses: data.roleAccesses.map(roleAccess => ({
              accessId: roleAccess.id,
              isView: roleAccess.isView,
              isManage: roleAccess.isManage
            }))
          },
          {
            onSuccess(data) {
              if (data) {
                router.push('/wms/role-grip')
                // set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Role Successfully Added'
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
    [dispatch, mutation, router]
  )

  /* Effects */
  useEffect(() => {
    if (dynamicRoute !== 'add') {
      router.replace('/')
    }
  })

  useEffect(() => {
    if (accessList) {
      setFormDefaultValues(prev => ({
        ...prev,
        roleAccesses: accessList?.data.map(access => ({ ...access, isView: false, isManage: false }))
      }))
    }
  }, [setValue, accessList])

  return (
    <>
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card sx={{ mt: 5 }}>
          <CardHeader
            title='Add New User Role'
            action={
              <LoadingButton
                loading={isNavigatingBack}
                onClick={() => {
                  setIsNavigatingBack(true)
                  router.back()
                }}
              >
                Cancel
              </LoadingButton>
            }
          />
          <CardContent>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='name'
                  defaultValue=''
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <TextField
                      {...rest}
                      label='User Role'
                      placeholder='Enter User Role Name'
                      onChange={e => onChange(e.target.value.replace(/[^a-z0-9\s]/gi, ''))}
                      error={Boolean(errors.name)}
                      helperText={errors.name ? errors.name.message : ''}
                      fullWidth
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Controller
                  control={control}
                  name='isActive'
                  rules={{ required: 'This is required' }}
                  render={({ field: { onChange, ...rest } }) => (
                    <Autocomplete
                      {...rest}
                      disablePortal
                      fullWidth
                      options={[
                        { label: 'Active', value: true },
                        { label: 'Inactive', value: false }
                      ]}
                      onChange={(_, value) => onChange(value)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          fullWidth
                          placeholder='Choose Status'
                          label='Status'
                          error={Boolean(errors.isActive)}
                          helperText={errors.isActive ? errors.isActive.message : ''}
                        />
                      )}
                    />
                  )}
                />
              </Grid>
            </Grid>
            <Typography variant='body2' sx={{ mb: 5 }}>
              Module Access
            </Typography>
            <TableContainer component={Paper}>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell align='center' width={60}>
                      No
                    </StyledTableCell>
                    <StyledTableCell>Features</StyledTableCell>
                    <StyledTableCell align='center'>View</StyledTableCell>
                    <StyledTableCell align='center'>Manage</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fields.map((field, index) => (
                    <TableRow key={field.id}>
                      <TableCell align='center'>{index + 1}</TableCell>
                      <TableCell>{field.name}</TableCell>
                      <TableCell align='center'>
                        <Controller
                          control={control}
                          name={`roleAccesses.${index}.isView`}
                          defaultValue={false}
                          render={({ field: { value, onChange, ...rest } }) => (
                            <Checkbox
                              {...rest}
                              checked={value}
                              onChange={e => {
                                if (!e.target.checked) {
                                  setValue(`roleAccesses.${index}.isManage`, false)
                                }
                                onChange(e.target.checked)
                              }}
                            />
                          )}
                        />
                      </TableCell>
                      <TableCell align='center'>
                        <Controller
                          control={control}
                          name={`roleAccesses.${index}.isManage`}
                          defaultValue={false}
                          render={({ field: { value, onChange, ...rest } }) => (
                            <Checkbox
                              {...rest}
                              checked={value}
                              onChange={e => {
                                if (e.target.checked) {
                                  setValue(`roleAccesses.${index}.isView`, true)
                                }
                                onChange(e.target.checked)
                              }}
                            />
                          )}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <LoadingButton
              loading={mutation.isLoading}
              disabled={mutation.isSuccess}
              size='large'
              variant='contained'
              onClick={handleSubmit(onSubmit)}
            >
              Submit
            </LoadingButton>
          </CardActions>
        </Card>
      </Stack>
    </>
  )
}

export default AddUserRole
