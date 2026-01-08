import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
import {
  Autocomplete,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  Switch,
  TextField,
  Typography
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { Delete } from '@mui/icons-material'
import { isEmpty } from 'lodash'
import { NumericFormat } from 'react-number-format'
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
  totalTask: number
}

interface IAdditionalObj {
  id?: string | null
  triggerType?: string | null
  toggleType?: string | null
  taskCount?: string | null | undefined
  time?: string | null
  days?: number | null
  contentId?: string | null
  isForCompleted?: boolean
}

const triggerOptions = [
  { label: 'Have completed Task', value: 'TASK', isForCompleted: true },
  { label: 'Have completed Mission', value: 'MISSION', isForCompleted: true },
  { label: 'Have not completed Mission', value: 'MISSION', isForCompleted: false }
]

export function ModalAddAutomatic(props: IProps) {
  const { openModal, toggle, onSubmitAddAutomatic, automaticValue, from, onExportFile, totalTask } = props
  const dispatch = useAppDispatch()
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const { data: dataDropdownContentNotification } = useGetDropdownContentNotification()
  const [submitData, setSubmitData] = useState<boolean>(false)
  const [additionalDatas, setAdditionalDatas] = useState<IAdditionalObj[]>([
    {
      triggerType: null,
      taskCount: null,
      toggleType: 'IMMEDIATELY',
      days: null,
      time: null,
      contentId: null,
      isForCompleted: true,
      id: null
    }
  ])

  const { handleSubmit } = useForm({})

  useEffect(() => {
    if (openModal) {
      setSubmitData(false)
      if (!isEmpty(automaticValue)) {
        setAdditionalDatas(automaticValue)
      } else {
        setAdditionalDatas([
          {
            triggerType: null,
            taskCount: null,
            toggleType: 'IMMEDIATELY',
            days: null,
            time: null,
            isForCompleted: true,
            contentId: null,
            id: null
          }
        ])
      }
    }
  }, [openModal, automaticValue])

  const onSubmit = useCallback(() => {
    if (additionalDatas.some((e: IAdditionalObj) => e.taskCount && Number(e?.taskCount) > totalTask)) {
      return dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Cannot Exceed The Number Of Tasks'
        })
      )
    }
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
  }, [additionalDatas, onSubmitAddAutomatic, dispatch, totalTask])

  const addAdditionalDatas = useCallback(() => {
    setAdditionalDatas([
      ...additionalDatas,
      {
        triggerType: null,
        taskCount: null,
        toggleType: 'IMMEDIATELY',
        days: null,
        time: null,
        isForCompleted: true,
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
          return { ...item, [from]: value }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
    },
    [additionalDatas]
  )

  const handleChangeCompletion = useCallback(
    (e: any, value: any, values: boolean | undefined, index: number, from: string) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          if (value === 'MISSION' && values === false) {
            return { ...item, [from]: value, isForCompleted: values, toggleType: 'TIMED_CONFIG' }
          } else
            return {
              ...item,
              [from]: value,
              isForCompleted: values,
              toggleType: automaticValue?.[index]?.toggleType
                ? automaticValue?.[index]?.toggleType
                : additionalDatas?.[index]?.toggleType,
              days: automaticValue?.[index]?.days ? automaticValue?.[index]?.days : additionalDatas?.[index]?.days,
              time: automaticValue?.[index]?.time ? automaticValue?.[index]?.time : additionalDatas?.[index]?.time,
              contentId: automaticValue?.[index]?.contentId
                ? automaticValue?.[index]?.contentId
                : additionalDatas?.[index]?.contentId,
              id: automaticValue?.[index]?.id ? automaticValue?.[index]?.id : additionalDatas?.[index]?.id
            }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
    },
    [additionalDatas, automaticValue]
  )

  const handleChangeToggle = useCallback(
    (e: any, value: any, index: number, from: string) => {
      const newToggleType = value ? 'IMMEDIATELY' : 'TIMED_CONFIG' // Menentukan toggleType berdasarkan value
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [from]: newToggleType } // Menggunakan newToggleType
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
                    {additionalDatas?.map((field: any, index: any) => {
                      const isEditable =
                        field?.status !== 'SENT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                      return (
                        <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                          <Grid item xs={12} sm={3}>
                            <Autocomplete
                              disablePortal
                              id='combo-box-demo'
                              options={triggerOptions || []}
                              onChange={(_e, value) => {
                                handleChangeCompletion(_e, value?.value, value?.isForCompleted, index, 'triggerType')
                              }}
                              disabled={
                                field?.status
                                  ? field?.status === 'SENT' ||
                                    !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                    ? true
                                    : false
                                  : false
                              }
                              fullWidth
                              value={triggerOptions?.find(
                                (_f: any) =>
                                  _f?.value === field?.triggerType && field?.isForCompleted === _f?.isForCompleted
                              )}
                              filterOptions={options => options}
                              renderInput={(params: any) => (
                                <TextField
                                  {...params}
                                  required
                                  className='form-control'
                                  InputLabelProps={{ shrink: true }}
                                  placeholder='Choose Completion'
                                  size='small'
                                  label='Completion'
                                  id='outlined-search'
                                  color='error'
                                />
                              )}
                            />
                          </Grid>
                          {field.triggerType === 'TASK' && (
                            <Grid item xs={12} sm={1.5}>
                              <NumericFormat
                                size='small'
                                label='Task Count'
                                placeholder='Enter Task Count'
                                customInput={TextField}
                                InputLabelProps={{ shrink: true }}
                                value={field.taskCount}
                                onValueChange={val => handleChange(1, val?.floatValue, index, 'taskCount')}
                                thousandSeparator='.'
                                decimalSeparator=','
                                required={field.triggerType === 'TASK'}
                                fullWidth
                                color='error'
                                disabled={
                                  field?.status
                                    ? field?.status === 'SENT' ||
                                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                      ? true
                                      : false
                                    : false
                                }
                              />
                            </Grid>
                          )}
                          <Grid item xs={12} sm={1.5}>
                            <FormControlLabel
                              disabled={
                                !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                                (field?.isForCompleted === false && field?.triggerType === 'MISSION') ||
                                !isEditable
                              }
                              control={
                                <Switch
                                  className='mt-2 mb-2 me-1 mb-sm-8'
                                  onChange={(_e, val) => {
                                    handleChangeToggle(_e, val, index, 'toggleType')
                                  }}
                                  checked={field?.toggleType === 'IMMEDIATELY' ? true : false}
                                />
                              }
                              label='Immediate'
                            />
                          </Grid>
                          {field?.toggleType === 'TIMED_CONFIG' && (
                            <>
                              <Grid item xs={12} sm={1.5}>
                                <TextField
                                  size='small'
                                  className='form-control'
                                  label='Day(s)'
                                  fullWidth
                                  required={field?.toggleType === 'TIMED_CONFIG'}
                                  disabled={
                                    field?.status
                                      ? field?.status === 'SENT' ||
                                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                        ? true
                                        : false
                                      : false
                                  }
                                  onKeyPress={event => {
                                    if (!/[0-9]/.test(event.key)) {
                                      event.preventDefault()
                                    }
                                  }}
                                  InputLabelProps={{ shrink: true }}
                                  value={field?.days}
                                  placeholder='Enter day(s) after complete'
                                  onChange={(e: any) => {
                                    handleChange(1, e.target.value, index, 'days')
                                  }}
                                  color='error'
                                />
                              </Grid>
                              <Grid item xs={12} sm={1.5}>
                                <TextField
                                  id='time'
                                  type='time'
                                  required={field?.toggleType === 'TIMED_CONFIG'}
                                  disabled={
                                    field?.status
                                      ? field?.status === 'SENT' ||
                                        !ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                                        ? true
                                        : false
                                      : false
                                  }
                                  onChange={(e: any) => {
                                    handleChange(1, e.target.value, index, 'time')
                                  }}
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
                            </>
                          )}
                          <Grid item xs={12} sm={2.5}>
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
                                  InputLabelProps={{ shrink: true }}
                                  placeholder='Choose Content'
                                  size='small'
                                  label='Content'
                                  id='outlined-search'
                                  color='error'
                                />
                              )}
                            />
                          </Grid>
                          {isEditable && additionalDatas.length > 1 && (
                            <Grid item xs={12} sm={0.5}>
                              <Delete sx={{ mt: 2.5 }} onClick={() => removeAdditionalData(index)} color='error' />
                            </Grid>
                          )}
                        </Grid>
                      )
                    })}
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
    toggle,
    handleSubmit,
    onSubmit,
    ability,
    router.pathname,
    from,
    automaticValue,
    addAdditionalDatas,
    onExportFile,
    additionalDatas,
    submitData,
    dataDropdownContentNotification?.data,
    handleChangeCompletion,
    handleChange,
    handleChangeToggle,
    handleChangeContentNotification,
    removeAdditionalData
  ])

  return renderMain
}

export default ModalAddAutomatic
