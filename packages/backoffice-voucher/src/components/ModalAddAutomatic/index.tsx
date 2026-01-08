import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { Delete } from '@mui/icons-material'
import { isEmpty } from 'lodash'
import { useGetDropdownContentNotification } from 'src/hook'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitAddAutomatic: (_val: any) => void
  automaticValue: any
  from: any
  onExportFile?: () => void
}

interface IAdditionalObj {
  triggerType?: string | null
  days?: number | null
  time?: string | null
  contentId?: string | null
  id?: string | null
}

const triggerOptions = [
  { label: 'User get voucher', value: 'GET_VOUCHER' },
  { label: 'User have not claimed the voucher', value: 'NOT_CLAIMED' },
  { label: 'User have not redeemed the voucher', value: 'NOT_REDEEMED' }
]

export function ModalAddAutomatic(props: IProps) {
  const { openModal, toggle, onSubmitAddAutomatic, automaticValue, from, onExportFile } = props
  const dispatch = useAppDispatch()
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const { data: dataDropdownContentNotification } = useGetDropdownContentNotification()
  const [submitData, setSubmitData] = useState<boolean>(false)
  const [additionalDatas, setAdditionalDatas] = useState<IAdditionalObj[]>([
    {
      triggerType: null,
      days: null,
      time: null,
      contentId: null,
      id: null
    }
  ])

  const {
    handleSubmit,
    reset,
    register,
    formState: { errors }
  } = useForm({})

  useEffect(() => {
    if (openModal) {
      setSubmitData(false)
      if (!isEmpty(automaticValue)) {
        setAdditionalDatas(automaticValue)
      } else {
        setAdditionalDatas([
          {
            triggerType: null,
            days: null,
            time: null,
            contentId: null,
            id: null
          }
        ])
      }
    }
  }, [openModal, automaticValue])

  const onSubmit = useCallback(
    (val: any) => {
      setSubmitData(true)
      onSubmitAddAutomatic({
        additionalDatas
      })
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Add Automatic Push Notification'
        })
      )
    },
    [dispatch, additionalDatas, onSubmitAddAutomatic]
  )

  const addAdditionalDatas = useCallback(() => {
    setAdditionalDatas([
      ...additionalDatas,
      {
        triggerType: null,
        days: null,
        time: null,
        contentId: null,
        id: null
      }
    ])
  }, [additionalDatas])

  const removeAdditionalData = useCallback(
    (index: number) => {
      const fields = [...additionalDatas]
      fields.splice(index, 1)
      setAdditionalDatas(fields)
    },
    [additionalDatas]
  )

  const handleChange = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.value }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
    },
    [additionalDatas]
  )

  const handleChangeContentNotification = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: value?.contentId }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
    },
    [additionalDatas]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xl'>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Automatic Push Notification
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  {!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ? null : from === 'Add' ||
                    (from === 'View' && isEmpty(automaticValue)) ? (
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', justifyContent: 'end' }}>
                        <Button variant='contained' onClick={addAdditionalDatas}>
                          Add new Notification
                        </Button>
                      </Box>
                    </Grid>
                  ) : (
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Button variant='outlined' onClick={onExportFile}>
                          Export Report
                        </Button>
                        <Button variant='contained' onClick={addAdditionalDatas}>
                          Add new Notification
                        </Button>
                      </Box>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    {additionalDatas?.map((field: any, index: any) => (
                      <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                        <Grid item xs={12} sm={3}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={triggerOptions || []}
                            onChange={(_e, value) => {
                              handleChange(_e, value, index, 'triggerType')
                            }}
                            fullWidth
                            disabled={
                              field?.status
                                ? field?.status === 'SENT' ||
                                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                  ? true
                                  : false
                                : false
                            }
                            value={triggerOptions?.find((_f: any) => _f?.value === field?.triggerType)}
                            filterOptions={options => options}
                            renderInput={(params: any) => (
                              <TextField
                                {...params}
                                required
                                className='form-control'
                                placeholder='Choose Action Trigger'
                                size='small'
                                label='Action Trigger'
                                id='outlined-search'
                                color='error'
                              />
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} sm={2.75}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Amount of Day(s)'
                            fullWidth
                            onKeyPress={event => {
                              if (!/[0-9]/.test(event.key)) {
                                event.preventDefault()
                              }
                            }}
                            required
                            disabled={
                              field?.status
                                ? field?.status === 'SENT' ||
                                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                  ? true
                                  : false
                                : false
                            }
                            value={field?.days}
                            placeholder='Enter Amount of Day(s)'
                            onChange={(e: any) => {
                              handleChange(1, e.target, index, 'days')
                            }}
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={2.75}>
                          <TextField
                            id='time'
                            type='time'
                            onChange={(e: any) => {
                              handleChange(1, e.target, index, 'time')
                            }}
                            required
                            disabled={
                              field?.status
                                ? field?.status === 'SENT' ||
                                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                  ? true
                                  : false
                                : false
                            }
                            value={field?.time}
                            label='Time'
                            size='small'
                            fullWidth
                            InputLabelProps={{
                              shrink: true
                            }}
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={3}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={dataDropdownContentNotification?.data || []}
                            onChange={(_e, value) => {
                              handleChangeContentNotification(_e, value, index, 'contentId')
                            }}
                            disabled={
                              field?.status
                                ? field?.status === 'SENT' ||
                                  !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                  ? true
                                  : false
                                : false
                            }
                            value={dataDropdownContentNotification?.data?.find(
                              (_f: any) => _f?.contentId === field?.contentId
                            )}
                            fullWidth
                            getOptionLabel={(options: any) => options.contentName}
                            renderInput={(params: any) => (
                              <TextField
                                {...params}
                                required
                                className='form-control'
                                placeholder='Choose Content'
                                size='small'
                                label='Content'
                                id='outlined-search'
                                color='error'
                              />
                            )}
                          />
                        </Grid>
                        {field?.status !== 'SENT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                          <Grid item xs={12} sm={0.5}>
                            <Delete sx={{ mt: 2.5 }} onClick={() => removeAdditionalData(index)} color='error' />
                          </Grid>
                        )}
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button size='large' type='submit' disabled={submitData} variant='contained'>
                  Apply
                </Button>
              )}
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Close
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [
    openModal,
    automaticValue,
    additionalDatas,
    submitData,
    ability,
    onExportFile,
    router,
    dataDropdownContentNotification?.data,
    toggle,
    from,
    handleSubmit,
    handleChangeContentNotification,
    removeAdditionalData,
    addAdditionalDatas,
    handleChange,
    onSubmit
  ])

  return renderMain
}

export default ModalAddAutomatic
