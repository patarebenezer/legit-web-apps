import React, { useCallback, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IParamsAddListUser } from 'src/types'
import { Button, Card, CardHeader, CardContent, Grid, TextField, Box } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useAddListUser, useGetListOutlet, useGetListAllRole } from 'src/hooks'
import { isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import { dummyListGroup } from 'src/dummyData'
import * as Utils from '@backoffice/utils'

const EditMenuCategoryPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationAddUser = useAddListUser()

  const getListOutlet = useGetListOutlet()
  const { data: tempGetListOutlet } = getListOutlet
  const dataListOutlet = tempGetListOutlet?.data

  const getListAllRole = useGetListAllRole()
  const { data: tempGetListAllRole } = getListAllRole
  const dataListAllRole = tempGetListAllRole?.data

  const [outletSelected, setOutletSelected] = useState<number[]>([])

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IParamsAddListUser>()
  const watchState = watch()

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const filterDataOption = useCallback((data: any, listSelected: any) => {
    return data?.filter(
      (val: { outletId: number }) => !listSelected.some((item: any) => item?.outletId === val?.outletId)
    )
  }, [])

  const leavePage = useCallback(() => {
    router.push(`/pos-user-v2`)
  }, [router])

  const onSubmit = useCallback(
    (val: any) => {
      if (val?.pin?.length > 3 && val?.pin?.length < 9) {
        let tempOutledId: any[] = []
        val.outlets.forEach((item: any) => {
          tempOutledId.push(item.outletId)
        })

        try {
          mutationAddUser.mutate(
            {
              name: val.name,
              userName: val.username,
              email: val.email,
              pin: val.pin,
              roleIds: val.roleIds,
              groups: val.groups,
              outlets: tempOutledId,
              isActive: true
            },
            {
              onSuccess(data) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add User'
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
    [dispatch, mutationAddUser, router]
  )

  const RenderMain = useMemo(
    () => (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader title='Add POS User' />
            <CardContent>
              <Grid container rowSpacing={5} columnSpacing={5}>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dummyListGroup ?? []}
                    sx={{ width: '100%' }}
                    onChange={(_, value) => {
                      if (value) {
                        let tempGroup: string[] = [value]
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
                    value={watchState?.username ?? ''}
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
                    value={watchState?.name ?? ''}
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
                    options={filterDataOption(dataListOutlet, outletSelected) ?? []}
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
                        required={isEmpty(watchState?.outlets)}
                        className='form-control'
                        placeholder='Choose Outlet'
                        size='small'
                        label='Outlet'
                        color='primary'
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    options={dataListAllRole?.data ?? []}
                    sx={{ width: '100%' }}
                    getOptionLabel={(options: any) => options.name}
                    onChange={(_, val) => {
                      setValue('roleIds', [val.id])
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

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    ),
    [
      dataListAllRole?.data,
      dataListOutlet,
      filterDataOption,
      handleSubmit,
      leavePage,
      onSubmit,
      openDialogKeepEditing,
      outletSelected,
      setValue,
      toggleModalKeepEditing,
      watchState?.outlets,
      watchState?.pin,
      watchState?.name,
      watchState?.username,
      errors.email,
      register
    ]
  )

  return RenderMain
}

export default EditMenuCategoryPage
