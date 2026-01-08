import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IDetailFeatures, IFormUser } from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Typography,
  Box,
  Switch,
  FormControlLabel,
  Checkbox
  // FormControl,
  // FormLabel,
  // RadioGroup,
  // Radio
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import {
  useGetListAccess,
  useGetListAllRole,
  useGetListRoleById,
  useMutationGetListRoleById,
  useUpdateListRole
} from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import * as Utils from '@backoffice/utils'
import ModalInformation from 'src/components/ModalInformation'

export type Iprops = {
  posUserRoleId: string
}

const EditMenuCategoryPage = (props: Iprops) => {
  let { posUserRoleId } = props
  const router = useRouter()
  const dispatch = useAppDispatch()

  const getDataDetailListAccess = useGetListRoleById({ posUserRoleId })
  const { data: dataDetailListRole } = getDataDetailListAccess

  const getDataListAccess = useGetListAccess()
  const { data: dataListAccess } = getDataListAccess

  const mutationUpdate = useUpdateListRole({ posUserRoleId })
  // const [isActive, setisActive] = useState<boolean>(false)

  const getListAllRole = useGetListAllRole()
  const { data: dataListAllRoles } = getListAllRole
  const dataListAllRole = dataListAllRoles?.data?.data
  const mutationDetailListAccess = useMutationGetListRoleById()

  const { handleSubmit, watch, setValue } = useForm<IFormUser>({})
  const watchState = watch()

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const [isCopyData, setIsCopyData] = useState<boolean>(false)
  const [listAccess, setListAccess] = useState<any[]>()

  useEffect(() => {
    dataDetailListRole?.data?.name && setValue('name', dataDetailListRole.data.name)
    // dataDetailListRole?.data?.isActive && setisActive(dataDetailListRole.data.isActive)
  }, [dataDetailListRole?.data?.isActive, dataDetailListRole?.data?.name, setValue])

  // Format for converting sentence to capital and removing underscores.
  const formatString = useCallback((str: string) => {
    return str
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ')
  }, [])

  const convertData = useCallback(
    (data: any) => {
      const tempResult: any[] = []

      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          const element = data[key]
          tempResult.push({
            name: formatString(key),
            key: key,
            value: false,
            data: element.map((item: any) => ({
              id: item.id,
              code: item.code,
              name: item.name,
              category: item.category,
              value: false
            }))
          })
        }
      }

      const result = tempResult.map((prevAccess: any) => {
        return {
          ...prevAccess,
          data: prevAccess.data.map((prevData: any) => {
            const role = dataDetailListRole?.data?.roleAccesses.find((role: any) => prevData.id === role.accessId)
            return role
              ? {
                  ...prevData,
                  value: role.isManage
                }
              : prevData
          })
        }
      })

      return result
    },
    [dataDetailListRole?.data?.roleAccesses, formatString]
  )

  useEffect(() => {
    setListAccess(convertData(dataListAccess?.data?.data))
  }, [convertData, dataListAccess?.data?.data])

  const clickSelectAll = useCallback(
    (key: string, value: boolean, prefix: string) => {
      if (!value && prefix == 'onUpdate') {
        listAccess?.forEach((access: any) => {
          if (access.key === key) {
            access.data.forEach((item: any) => {
              setListAccess((prev: any) => {
                return prev.map((prevAccess: any) => {
                  if (prevAccess.key === key) {
                    return {
                      ...prevAccess,
                      value: value,
                      data: prevAccess.data.map((prevData: any) => {
                        if (prevData.code === item.code) {
                          return {
                            ...prevData,
                            value: false
                          }
                        }
                        return prevData
                      })
                    }
                  }
                  return prevAccess
                })
              })
            })
          }
        })
      } else {
        listAccess?.forEach((access: any) => {
          if (access.key === key) {
            access.data.forEach((item: any) => {
              setListAccess((prev: any) => {
                return prev.map((prevAccess: any) => {
                  if (prevAccess.key === key) {
                    return {
                      ...prevAccess,
                      value: value,
                      data: prevAccess.data.map((prevData: any) => {
                        if (prevData.code === item.code) {
                          return {
                            ...prevData,
                            value: true
                          }
                        }
                        return prevData
                      })
                    }
                  }
                  return prevAccess
                })
              })
            })
          }
        })
      }
    },
    [listAccess]
  )

  const clickUpdateStateAll = useCallback((key: string, value: boolean, code: string) => {
    if (!value) {
      setListAccess((prev: any) => {
        return prev.map((prevAccess: any) => {
          if (prevAccess.key === key) {
            return {
              ...prevAccess,
              value: false,
              data: prevAccess.data.map((prevData: any) => {
                if (prevData.code === code) {
                  return {
                    ...prevData,
                    value: value
                  }
                }
                return prevData
              })
            }
          }
          return prevAccess
        })
      })
    } else {
      setListAccess((prev: any) => {
        return prev.map((prevAccess: any) => {
          if (prevAccess.key === key) {
            return {
              ...prevAccess,
              data: prevAccess.data.map((prevData: any) => {
                if (prevData.code === code) {
                  return {
                    ...prevData,
                    value: value
                  }
                }
                return prevData
              })
            }
          }
          return prevAccess
        })
      })
    }
  }, [])

  const clickCopyData = useCallback(
    (id: string) => {
      if (id) {
        try {
          mutationDetailListAccess.mutate(
            {
              id: id
            },
            {
              onSuccess(data: any) {
                if (data) {
                  data.data.data.roleAccesses.forEach((role: any) => {
                    setListAccess((prev: any) => {
                      return prev.map((prevAccess: any) => {
                        return {
                          ...prevAccess,
                          data: prevAccess.data.map((prevData: any) => {
                            if (prevData.id === role.accessId) {
                              return {
                                ...prevData,
                                value: role.isManage
                              }
                            }
                            return prevData
                          })
                        }
                      })
                    })
                  })
                }
              }
            }
          )
        } catch (error) {
          console.log('err>>response>>submit', error)
        }
      }
    },
    [mutationDetailListAccess]
  )

  const filterDataCopy = useCallback(
    (data: any) => {
      let temp = data.filter((val: { id: string }) => val.id !== posUserRoleId)

      return temp
    },
    [posUserRoleId]
  )

  const onSubmit = useCallback(
    (val: any) => {
      let tempAccessRequest: any[] = []
      listAccess?.forEach((access: any) => {
        access.data.forEach((item: any) => {
          tempAccessRequest.push({
            accessId: item.id,
            isView: item.value,
            isManage: item.value
          })
        })
      })

      try {
        mutationUpdate.mutate(
          {
            id: posUserRoleId,
            name: val.name,
            isActive: true,
            roleAccesses: tempAccessRequest
          },
          {
            onSuccess(data) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update POS User Role'
                  })
                )
                router.push(`/pos-user-role-v2`)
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
    [dispatch, listAccess, mutationUpdate, posUserRoleId, router]
  )

  const leavePage = useCallback(() => {
    router.push(`/pos-user-role-v2`)
  }, [router])

  const renderListAccess = useMemo(() => {
    return (
      <>
        {listAccess &&
          listAccess.map((listAccess: any) => {
            return (
              <>
                <Grid
                  container
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#5459D1',
                    paddingLeft: 0,
                    paddingRight: 0
                  }}
                >
                  <Grid item xs={8}>
                    <Typography sx={{ textAlign: 'center', color: '#fff' }}>{listAccess.name}</Typography>
                  </Grid>
                  <Grid item xs={4} sx={{ textAlign: 'center', paddingLeft: '4px' }}>
                    <Checkbox
                      onChange={e => clickSelectAll(listAccess.key, e.target.checked, 'onUpdate')}
                      checked={listAccess.value}
                      sx={{
                        color: '#fff',
                        '&.Mui-checked': {
                          color: '#fff'
                        }
                      }}
                    />
                  </Grid>
                </Grid>

                {listAccess.data.map((dataAccess: IDetailFeatures) => {
                  return (
                    <>
                      <Grid
                        container
                        sx={{
                          display: 'flex',
                          paddingLeft: '1.25rem',
                          paddingTop: '1.5rem',
                          paddingBottom: '1.5rem',
                          paddingRight: 0
                        }}
                      >
                        <Grid item xs={8}>
                          <Typography>{dataAccess.name}</Typography>
                        </Grid>
                        <Grid item xs={4} sx={{ textAlign: 'center' }}>
                          <Checkbox
                            checked={dataAccess.value}
                            onChange={e => {
                              clickUpdateStateAll(listAccess.key, e.target.checked, dataAccess.code)
                            }}
                          />
                        </Grid>
                      </Grid>
                    </>
                  )
                })}
              </>
            )
          })}
      </>
    )
  }, [listAccess, clickSelectAll, clickUpdateStateAll])

  const RenderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Card>
            <CardHeader
              title='Add POS User Role'
              action={
                <Button variant='contained' onClick={() => toggleModalInformation()}>
                  Information
                </Button>
              }
            />
            <CardContent>
              <Grid container rowSpacing={6} columnSpacing={5}>
                <Grid item xs={12}>
                  <TextField
                    required
                    size='small'
                    label='POS User Role'
                    className='form-control'
                    placeholder='Enter POS User Role'
                    fullWidth
                    color='error'
                    value={watchState.name}
                    onChange={e => setValue('name', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControlLabel
                    control={<Switch onChange={e => setIsCopyData(e.target.checked)} />}
                    label='Copy Data'
                  />
                </Grid>
                <Grid item xs={12}>
                  {isCopyData && dataListAllRole && (
                    <Autocomplete
                      id='combo-box-demo'
                      getOptionLabel={(options: any) => options.name}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      options={filterDataCopy(dataListAllRole) ?? []}
                      onChange={(_, value) => {
                        value?.id && clickCopyData(value.id)
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='POS User Role'
                          InputLabelProps={{ shrink: true }}
                          color='error'
                          required
                        />
                      )}
                    />
                  )}
                </Grid>
                {/* <Grid item xs={12}>
                  <FormControl>
                    <FormLabel id='demo-row-radio-buttons-group-label'>Status</FormLabel>
                    <RadioGroup
                      row
                      aria-labelledby='demo-row-radio-buttons-group-label'
                      value={isActive}
                      onChange={(e: any) => {
                        e.target.value == 'true' ? setisActive(true) : setisActive(false)
                      }}
                    >
                      <FormControlLabel value={true} control={<Radio />} label='Active' />
                      <FormControlLabel value={false} control={<Radio />} label='Inactive' />
                    </RadioGroup>
                  </FormControl>
                </Grid> */}
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ marginTop: 8 }}>
            <CardContent>
              <Grid container rowSpacing={6} columnSpacing={5}>
                <Grid item xs={8}>
                  <Typography>DESCRIPTION</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography>HAS ACCESS</Typography>
                </Grid>
              </Grid>
            </CardContent>

            {renderListAccess}
          </Card>

          <Card sx={{ marginTop: '2rem', padding: '20px' }}>
            <Box sx={{ display: 'flex', gap: 3 }}>
              <Button size='large' disabled={mutationUpdate.isLoading} type='submit' variant='contained'>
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
          </Card>
        </form>

        <ModalInformation
          openModal={openDialogInformation}
          toggle={toggleModalInformation}
          data={dataDetailListRole?.data}
        />

        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    clickCopyData,
    dataDetailListRole?.data,
    dataListAllRole,
    filterDataCopy,
    handleSubmit,
    isCopyData,
    leavePage,
    mutationUpdate.isLoading,
    onSubmit,
    openDialogInformation,
    openDialogKeepEditing,
    renderListAccess,
    setValue,
    toggleModalInformation,
    toggleModalKeepEditing,
    watchState.name
  ])

  return RenderMain
}

export default EditMenuCategoryPage
