import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IParamsAddListUser } from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Box,
  FormControlLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useGetListAllRole, useGetListOutlet, useGetUserById, useUpdateUser } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import * as Utils from '@backoffice/utils'
import ModalInformation from 'src/components/ModalInformation'
import { dummyListGroup } from 'src/dummyData'
import { isEmpty } from 'lodash'

export type Iprops = {
  posUserId: string
}

const EditMenuCategoryPage = (props: Iprops) => {
  let { posUserId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  const getDetailUser = useGetUserById({ posUserId })
  const { data: dataDetailUser } = getDetailUser

  const getListOutlet = useGetListOutlet()
  const { data: tempGetListOutlet } = getListOutlet
  const dataListOutlet = tempGetListOutlet?.data

  const [outletSelected, setOutletSelected] = useState<number[]>([])

  const getListAllRole = useGetListAllRole()
  const { data: tempGetListAllRole } = getListAllRole
  const dataListAllRole = tempGetListAllRole?.data

  const mutationUpdatePosUser = useUpdateUser({ posUserId })

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IParamsAddListUser>()
  const watchState = watch()

  const findMapOutletIds = useCallback((data: any[], outletIdsSelected: any[]) => {
    const tempOption = data
      .filter(outletIds => outletIdsSelected.some(id => outletIds.outletId === id))
      .map(({ outletId, outletName }) => ({
        outletId,
        outletName
      }))
    return tempOption
  }, [])

  const filterOptionOutlet = useCallback(() => {
    if (watchState.outlets) {
      return dataListOutlet.filter(
        (val: any) => !watchState.outlets?.some((item: { outletId: any }) => item?.outletId === val?.outletId)
      )
    } else {
      return dataListOutlet
    }
  }, [dataListOutlet, watchState.outlets])

  useEffect(() => {
    if (dataDetailUser?.data) {
      let dataUser = dataDetailUser?.data
      setValue('name', dataUser.name)
      setValue('username', dataUser.userName)
      setValue('email', dataUser.email)
      setValue('pin', dataUser.pin)
      setValue('groups', dataUser.groups)
      setValue('isActive', dataUser.isActive)

      let tempRole: string[] = []
      dataUser.roles.forEach((role: { id: string }) => tempRole.push(role.id))
      setValue('roleIds', dataUser.roles)

      setValue('outlets', findMapOutletIds(dataListOutlet, dataUser.outlets))
    }
  }, [dataDetailUser, dataListOutlet, findMapOutletIds, setValue])

  const leavePage = useCallback(() => {
    router.push(`/pos-user-v2`)
  }, [router])

  const onSubmit = useCallback(
    (val: any) => {
      console.log('val', val)
      if (val?.pin?.length > 3 && val?.pin?.length < 9) {
        let tempOutledId: any[] = []
        val.outlets.forEach((item: any) => {
          tempOutledId.push(item.outletId)
        })

        let tempRoleIds: string[] = []
        val.roleIds.forEach((item: any) => {
          tempRoleIds.push(item.id)
        })

        try {
          mutationUpdatePosUser.mutate(
            {
              name: val.name,
              userName: val.username,
              email: val.email,
              pin: val.pin,
              roleIds: tempRoleIds,
              groups: val.groups,
              outlets: tempOutledId,
              isActive: val.isActive
            },
            {
              onSuccess(data) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update User'
                    })
                  )
                  router.push(`/pos-user-v2`)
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
    [dispatch, mutationUpdatePosUser, router]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader
              title='View POS User'
              action={
                <Button variant='contained' onClick={() => toggleModalInformation()}>
                  Information
                </Button>
              }
            />
            <CardContent>
              <Grid container rowSpacing={5} columnSpacing={5}>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dummyListGroup ?? []}
                    sx={{ width: '100%' }}
                    value={watchState.groups ? watchState.groups[0] : ''}
                    onChange={(_, value) => {
                      if (value) {
                        console.log('groups', value)
                        let tempGroup: string[] = []
                        tempGroup.push(value)
                        setValue('groups', tempGroup)
                      }
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        required
                        className='form-control'
                        placeholder='Choose Add Group'
                        size='small'
                        label='Add Group'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Username'
                    className='form-control'
                    placeholder='Enter Username'
                    fullWidth
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    value={watchState.username ?? ''}
                    onChange={e => {
                      const input = e.target.value
                      const regex = /^[a-zA-Z0-9_.\s]*$/
                      if (regex.test(input)) {
                        setValue('username', input)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Email'
                    className='form-control'
                    placeholder='Enter Email'
                    fullWidth
                    type='email'
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    value={watchState.email}
                    {...register('email', {
                      pattern: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
                    })}
                    error={!isEmpty(errors.email)}
                    helperText={errors.email ? 'Invalid email' : ''}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Employe Name'
                    className='form-control'
                    placeholder='Enter Employe Name'
                    fullWidth
                    color='primary'
                    InputLabelProps={{ shrink: true }}
                    value={watchState.name ?? ''}
                    onChange={e => {
                      const input = e.target.value
                      const regex = /^[a-zA-Z0-9\s]*$/
                      if (regex.test(input)) {
                        setValue('name', input)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    id='combo-box-demo'
                    options={filterOptionOutlet() ?? []}
                    sx={{ width: '100%' }}
                    getOptionLabel={(options: any) => options.outletName}
                    value={watchState?.outlets ?? []}
                    onChange={(_, val) => {
                      let tempOutlet: any[] = []
                      val.forEach((item: any) => {
                        tempOutlet.push({
                          outletId: item.outletId,
                          outletName: item.outletName
                        })
                      })
                      setOutletSelected(tempOutlet)
                      setValue('outlets', tempOutlet)
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Outlet'
                        size='small'
                        label='Outlet'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                        required={isEmpty(watchState?.outlets)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    sx={{ width: '100%' }}
                    options={dataListAllRole?.data ?? []}
                    getOptionLabel={(options: any) => options.name}
                    value={watchState.roleIds ? watchState.roleIds[0] : ''}
                    onChange={(_, val) => {
                      val && setValue('roleIds', [val])
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        required
                        className='form-control'
                        placeholder='Choose POS Role'
                        size='small'
                        label='POS Role'
                        color='primary'
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='PIN'
                    className='form-control'
                    placeholder='Enter PIN'
                    fullWidth
                    color='primary'
                    value={watchState.pin}
                    InputLabelProps={{ shrink: true }}
                    onChange={e => {
                      if (e.target.value.length <= 8) {
                        setValue('pin', e.target.value)
                      }
                    }}
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    error={watchState.pin && (watchState.pin.length < 4 || watchState.pin.length > 8)}
                    helperText={
                      watchState.pin &&
                      (watchState.pin.length < 4 || watchState.pin.length > 8) &&
                      'PIN should consist of minimum 4 characters'
                    }
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Status</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={Boolean(watchState.isActive)}
                      onChange={(e: any) => {
                        e.target.value == 'true' ? setValue('isActive', true) : setValue('isActive', false)
                      }}
                    >
                      <FormControlLabel value={true} control={<Radio />} label='Active' />
                      <FormControlLabel value={false} control={<Radio />} label='Inactive' />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>

              <Box sx={{ display: 'flex', gap: 3, marginTop: '24px' }}>
                <Button size='large' disabled={false} type='submit' variant='contained'>
                  Save Changes
                </Button>
                <Button
                  size='large'
                  color='secondary'
                  variant='outlined'
                  onClick={() => {
                    toggleModalKeepEditing()
                  }}
                  disabled={false}
                >
                  Cancel
                </Button>
              </Box>
            </CardContent>
          </Card>
        </form>

        <ModalInformation
          openModal={openDialogInformation}
          toggle={toggleModalInformation}
          data={dataDetailUser?.data}
        />

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    dataDetailUser?.data,
    dataListAllRole?.data,
    filterOptionOutlet,
    handleSubmit,
    leavePage,
    onSubmit,
    openDialogInformation,
    openDialogKeepEditing,
    setValue,
    toggleModalInformation,
    toggleModalKeepEditing,
    watchState.email,
    watchState.groups,
    watchState.isActive,
    watchState.name,
    watchState?.outlets,
    watchState.pin,
    watchState.roleIds,
    watchState.username,
    errors.email,
    register
  ])

  return RenderMain
}

export default EditMenuCategoryPage
