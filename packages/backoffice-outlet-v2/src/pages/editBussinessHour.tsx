import React, { useMemo, useEffect, useCallback } from 'react'
import {
  Switch,
  Box,
  TextField,
  FormControlLabel,
  DialogActions,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  Autocomplete,
  IconButton,
  Tooltip,
  FormLabel,
  RadioGroup,
  Radio
} from '@mui/material'
import { useRouter } from 'next/router'
import { useGetBussinessHours, useUpdateBussinessHours } from '../hooks'
import { isEmpty } from 'lodash'
import { useForm } from 'react-hook-form'
import { IPropsBusinessHour, IPropsListDays, IPropsUpdateBussinessHours } from 'src/types'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AddCircle, Delete } from '@mui/icons-material'
import { listDays } from 'src/constants'
import moment from 'moment'

type IProps = {
  outletID: number
}

interface IFormInput {
  listBusinessHours: Array<BusinessHoursForm>
  type: string
}

interface BusinessHoursForm {
  id: string
  isOpen: boolean
  openDate: string
  openDay: IPropsListDays | null
  startTime: string
  closeDate: string
  closeDay: IPropsListDays | null
  endTime: string
}

export function EditBussinessHour(props: IProps) {
  const { outletID } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateBussinessHours()
  const { data: dataBussinessHours } = useGetBussinessHours({
    outletId: outletID
  })

  const { handleSubmit, setValue, watch } = useForm<IFormInput>({
    defaultValues: {
      listBusinessHours: [],
      type: ''
    }
  })

  const watchState = watch()

  const defaultRow: BusinessHoursForm = useMemo(
    () => ({
      id: '',
      isOpen: true,
      openDate: '',
      openDay: null,
      startTime: '',
      closeDate: '',
      closeDay: null,
      endTime: ''
    }),
    []
  )

  useEffect(() => {
    if (dataBussinessHours?.data?.data) {
      const data: Array<IPropsBusinessHour> = dataBussinessHours.data.data
      const temp: Array<BusinessHoursForm> = data.map(item => {
        return {
          id: item.id,
          isOpen: item.isOpen,
          openDate: item.startDate || '',
          openDay: listDays[listDays.findIndex(e => e.id === item.dayIdFrom)],
          startTime: item.startTime.slice(0, 5),
          closeDate: item.endDate || '',
          closeDay: listDays[listDays.findIndex(e => e.id === item.dayIdTo)],
          endTime: item.endTime.slice(0, 5)
        }
      })
      if (!isEmpty(dataBussinessHours.data.data)) {
        setValue('type', dataBussinessHours.data.data[0].type || '')
      }
      setValue('listBusinessHours', temp)
    }
  }, [dataBussinessHours?.data, setValue])

  const handleSelectType = useCallback(
    (value: string) => {
      setValue('type', value)
      setValue('listBusinessHours', [defaultRow])
    },
    [defaultRow, setValue]
  )

  const handleChangeOpenDate = useCallback(
    (value: string, index: number) => {
      const temp = watchState.listBusinessHours
      const day = moment(value).format('dddd')
      const selectedDay = listDays.find(e => e.name === day)
      temp[index].openDate = value
      temp[index].openDay = selectedDay || null
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const handleChangeCloseDate = useCallback(
    (value: string, index: number) => {
      const temp = watchState.listBusinessHours
      const day = moment(value).format('dddd')
      const selectedDay = listDays.find(e => e.name === day)
      temp[index].closeDate = value
      temp[index].closeDay = selectedDay || null
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const handleSelectOpenDay = useCallback(
    (value: IPropsListDays | null, index: number) => {
      const temp = watchState.listBusinessHours
      temp[index].openDay = value
      temp[index].closeDay = value
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const handleSelectCloseDay = useCallback(
    (value: IPropsListDays | null, index: number) => {
      const temp = watchState.listBusinessHours
      temp[index].closeDay = value
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const mapOptionsCloseDay = useCallback(
    (index: number) => {
      const selectedOpenDay = watchState.listBusinessHours[index].openDay

      if (selectedOpenDay && selectedOpenDay.id === 7) {
        return listDays.filter(item => item.id === selectedOpenDay.id || item.id === 1)
      } else if (selectedOpenDay && selectedOpenDay.id !== 7) {
        return listDays.filter(item => item.id === selectedOpenDay.id || item.id === selectedOpenDay.id + 1)
      }

      return listDays
    },
    [watchState.listBusinessHours]
  )

  const handleSelectStartTime = useCallback(
    (value: string, index: number) => {
      const temp = watchState.listBusinessHours
      temp[index].startTime = value
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const handleSelectEndTime = useCallback(
    (value: string, index: number) => {
      const temp = watchState.listBusinessHours
      temp[index].endTime = value
      setValue('listBusinessHours', temp)
    },
    [setValue, watchState.listBusinessHours]
  )

  const isOpenDateValid = useCallback(
    (index: number) => {
      const selectedData = watchState.listBusinessHours[index]
      if (selectedData.openDate && selectedData.closeDate) {
        const isConflict = watchState.listBusinessHours.some(
          item =>
            item.openDate &&
            item.openDate < selectedData.openDate &&
            item.closeDate &&
            item.closeDate > selectedData.openDate
        )
        if (isConflict) {
          return 'Conflict Date'
        } else if (selectedData.openDate > selectedData.closeDate) {
          return 'Open Date must be before or same with Close Date'
        }
      }
      return ''
    },
    [watchState.listBusinessHours]
  )

  const isCloseDateValid = useCallback(
    (index: number) => {
      const selectedData = watchState.listBusinessHours[index]
      if (selectedData.openDate && selectedData.closeDate) {
        const isConflict = watchState.listBusinessHours.some(
          item =>
            item.openDate &&
            item.openDate < selectedData.closeDate &&
            item.closeDate &&
            item.closeDate > selectedData.closeDate
        )
        if (isConflict) {
          return 'Conflict Date'
        } else if (selectedData.openDate > selectedData.closeDate) {
          return 'Close Date must be after or same with Open Date'
        }
      }
      return ''
    },
    [watchState.listBusinessHours]
  )

  const checkErrorStartTime = useCallback(
    (index: number) => {
      const selectedData = watchState.listBusinessHours[index]
      if (
        watchState.type === 'EVENT' &&
        selectedData.openDate === selectedData.closeDate &&
        selectedData.startTime &&
        selectedData.endTime &&
        selectedData.startTime > selectedData.endTime
      ) {
        return 'Open Hour cannot be greater than Close Hour within same day'
      } else if (watchState.type === 'OUTLET' && !isEmpty(selectedData.startTime) && !isEmpty(selectedData.openDay)) {
        const filtered = watchState.listBusinessHours.filter(item => item !== selectedData)
        const isConflict = filtered.some(item => {
          if (item.openDay?.id === item.closeDay?.id && selectedData.openDay?.id === selectedData.closeDay?.id) {
            return (
              item.closeDay?.id === selectedData.openDay?.id &&
              !isEmpty(item.endTime) &&
              !isEmpty(item.startTime) &&
              item.startTime <= selectedData.startTime &&
              item.endTime >= selectedData.startTime
            )
          } else {
            return (
              item.closeDay?.id === selectedData.openDay?.id &&
              !isEmpty(item.endTime) &&
              item.endTime >= selectedData.startTime
            )
          }
        })

        if (isConflict) {
          return 'Open hour is conflicting'
        } else if (!isEmpty(selectedData.endTime) && !isEmpty(selectedData.closeDay)) {
          if (selectedData.openDay.id === selectedData.closeDay.id && selectedData.startTime > selectedData.endTime) {
            return 'Open Hour cannot be greater than Close Hour within same day'
          } else if (
            (selectedData.openDay.id === selectedData.closeDay.id && selectedData.startTime === selectedData.endTime) ||
            (selectedData.openDay.id !== selectedData.closeDay.id && selectedData.startTime <= selectedData.endTime)
          ) {
            return 'Cannot be more than 24 hours'
          }
        }
      }

      return ''
    },
    [watchState.listBusinessHours, watchState.type]
  )

  const checkErrorEndtTime = useCallback(
    (index: number) => {
      const selectedData = watchState.listBusinessHours[index]
      if (
        watchState.type === 'EVENT' &&
        selectedData.openDate === selectedData.closeDate &&
        selectedData.startTime &&
        selectedData.endTime &&
        selectedData.startTime > selectedData.endTime
      ) {
        return 'Close Hour cannot be smaller than Open Hour within same day'
      } else if (watchState.type === 'OUTLET' && !isEmpty(selectedData.endTime) && !isEmpty(selectedData.closeDay)) {
        const filtered = watchState.listBusinessHours.filter(item => item !== selectedData)
        const isConflict = filtered.some(item => {
          if (item.openDay?.id === item.closeDay?.id && selectedData.openDay?.id === selectedData.closeDay?.id) {
            return (
              item.openDay?.id === selectedData.closeDay?.id &&
              !isEmpty(item.endTime) &&
              !isEmpty(item.startTime) &&
              item.startTime <= selectedData.endTime &&
              item.endTime >= selectedData.endTime
            )
          } else {
            return (
              item.openDay?.id === selectedData.closeDay?.id &&
              !isEmpty(item.startTime) &&
              item.startTime <= selectedData.endTime
            )
          }
        })
        if (isConflict) {
          return 'Close hour is conflicting'
        } else if (!isEmpty(selectedData.startTime) && !isEmpty(selectedData.openDay)) {
          if (selectedData.openDay.id === selectedData.closeDay.id && selectedData.startTime > selectedData.endTime) {
            return 'Close Hour cannot be smaller than Open Hour within same day'
          } else if (
            (selectedData.openDay.id === selectedData.closeDay.id && selectedData.startTime === selectedData.endTime) ||
            (selectedData.openDay.id !== selectedData.closeDay.id && selectedData.startTime <= selectedData.endTime)
          ) {
            return 'Cannot be more than 24 hours'
          }
        }
      }

      return ''
    },
    [watchState.listBusinessHours, watchState.type]
  )

  const handleAddRow = useCallback(() => {
    const temp = watchState.listBusinessHours
    setValue('listBusinessHours', [...temp, defaultRow])
  }, [defaultRow, setValue, watchState.listBusinessHours])

  const handleRemoveRow = useCallback(
    (index: number) => {
      if (watchState.listBusinessHours.length > 1) {
        const filtered = watchState.listBusinessHours.filter((_, idx) => idx !== index)
        setValue('listBusinessHours', filtered)
      }
    },
    [setValue, watchState.listBusinessHours]
  )

  const onSubmit = useCallback(
    (val: IFormInput) => {
      const isError = val.listBusinessHours.some((_, index) => {
        const errorStartTime = checkErrorStartTime(index)
        const errorEndTime = checkErrorEndtTime(index)
        const errorOpenDate = isOpenDateValid(index)
        const errorCloseDate = isCloseDateValid(index)
        if (errorStartTime || errorEndTime || errorOpenDate || errorCloseDate) {
          return true
        }
        return false
      })

      if (!isError) {
        try {
          const payload: IPropsUpdateBussinessHours = {
            outletId: outletID,
            schedules: val.listBusinessHours.map(item => ({
              businessHourId: item.id,
              isOpen: item.isOpen,
              startDate: item.openDate || null,
              dayFrom: item.openDay?.id || 1,
              startTime: item.startTime,
              endDate: item.closeDate || null,
              dayTo: item.closeDay?.id || 1,
              endTime: item.endTime,
              type: val.type
            }))
          }

          mutationUpdate.mutate(payload, {
            onSuccess(data) {
              if (data) {
                router.push(`/v2-outlets`)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Bussiness Hours'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          })
        } catch (error) {
          console.log('err>>response>>submit', error)
        }
      }
    },
    [
      checkErrorEndtTime,
      checkErrorStartTime,
      dispatch,
      isCloseDateValid,
      isOpenDateValid,
      mutationUpdate,
      outletID,
      router
    ]
  )

  const RenderMain = useMemo(() => {
    if (isEmpty(dataBussinessHours)) {
      return null
    }
    return (
      <Card>
        <CardHeader title='Detail Information Outlet Bussiness Hours' titleTypographyProps={{ variant: 'h6' }} />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className='demo-space-x' autoComplete='off'>
            <Grid item xs={12} sm={6}>
              <FormLabel id='event-outlet'>Mode</FormLabel>
              <RadioGroup
                row
                id='event-outlet'
                value={watchState.type}
                onChange={e => handleSelectType(e.target.value)}
              >
                <FormControlLabel value='OUTLET' control={<Radio required />} label='Outlet' />
                <FormControlLabel value='EVENT' control={<Radio required />} label='Event' />
              </RadioGroup>
            </Grid>
            {watchState.listBusinessHours.map((item, index) => {
              return (
                <Grid container spacing={5} key={index.toString()} columns={watchState.type === 'EVENT' ? 17 : 12}>
                  <Grid item xs={1}>
                    <FormControlLabel
                      control={<Switch className='mt-2 mb-2 me-1 mb-sm-8' defaultChecked onChange={() => {}} />}
                      label='Open'
                      labelPlacement='top'
                    />
                  </Grid>

                  {watchState.type === 'EVENT' && (
                    <Grid item xs={2.5}>
                      <TextField
                        className='form-control'
                        label='Open Date'
                        color='primary'
                        type='date'
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        required
                        value={item.openDate || ''}
                        onChange={e => handleChangeOpenDate(e.target.value, index)}
                        error={!isEmpty(isOpenDateValid(index))}
                        helperText={isOpenDateValid(index)}
                      />
                    </Grid>
                  )}

                  <Grid item xs={2.5}>
                    <Autocomplete
                      id='combo-box-demo'
                      disablePortal
                      fullWidth
                      disabled={watchState.type === 'EVENT'}
                      options={listDays}
                      getOptionLabel={(options: IPropsListDays) => options.name}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      value={item.openDay}
                      onChange={(_, values) => handleSelectOpenDay(values, index)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Open Day'
                          placeholder='Choose Open Day'
                          color='primary'
                          InputLabelProps={{ shrink: true }}
                          required
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={2.5}>
                    <TextField
                      className='form-control'
                      label='Open Hour'
                      color='primary'
                      type='time'
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      required
                      value={item.startTime || ''}
                      onChange={e => handleSelectStartTime(e.target.value, index)}
                      error={!isEmpty(checkErrorStartTime(index))}
                      helperText={checkErrorStartTime(index)}
                    />
                  </Grid>

                  {watchState.type === 'EVENT' && (
                    <Grid item xs={2.5}>
                      <TextField
                        className='form-control'
                        label='Close Date'
                        color='primary'
                        type='date'
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        required
                        value={item.closeDate || ''}
                        onChange={e => handleChangeCloseDate(e.target.value, index)}
                        error={!isEmpty(isCloseDateValid(index))}
                        helperText={isCloseDateValid(index)}
                      />
                    </Grid>
                  )}

                  <Grid item xs={2.5}>
                    <Autocomplete
                      id='combo-box-demo'
                      disablePortal
                      fullWidth
                      disabled={watchState.type === 'EVENT'}
                      options={watchState.type === 'EVENT' ? listDays : mapOptionsCloseDay(index)}
                      getOptionLabel={(options: IPropsListDays) => options.name}
                      isOptionEqualToValue={(option, value) => option.id === value.id}
                      value={item.closeDay}
                      onChange={(_, values) => handleSelectCloseDay(values, index)}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          label='Close Day'
                          placeholder='Choose Close Day'
                          color='primary'
                          InputLabelProps={{ shrink: true }}
                          required
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={2.5}>
                    <TextField
                      className='form-control'
                      label='Close Hour'
                      color='primary'
                      type='time'
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      required
                      value={item.endTime || ''}
                      onChange={e => handleSelectEndTime(e.target.value, index)}
                      error={!isEmpty(checkErrorEndtTime(index))}
                      helperText={checkErrorEndtTime(index)}
                    />
                  </Grid>

                  {watchState.listBusinessHours.length > 1 && (
                    <Grid item xs={1}>
                      <Tooltip title='Remove'>
                        <span>
                          <IconButton
                            size='large'
                            color='error'
                            disabled={watchState.listBusinessHours.length <= 1}
                            onClick={() => handleRemoveRow(index)}
                          >
                            <Delete />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Grid>
                  )}
                </Grid>
              )
            })}

            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' variant='contained' startIcon={<AddCircle />} onClick={handleAddRow}>
                  Add Time
                </Button>
              </Box>
            </DialogActions>

            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'flex-end' }}>
              <Box className='demo-space-x'>
                <Button
                  size='large'
                  color='secondary'
                  variant='outlined'
                  disabled={mutationUpdate?.isLoading}
                  onClick={() => {
                    router.push(`/v2-outlets`)
                  }}
                >
                  Cancel
                </Button>
                <Button size='large' disabled={mutationUpdate?.isLoading} type='submit' variant='contained'>
                  Save Outlet
                </Button>
              </Box>
            </DialogActions>
          </form>
        </CardContent>
      </Card>
    )
  }, [
    checkErrorEndtTime,
    checkErrorStartTime,
    dataBussinessHours,
    handleAddRow,
    handleChangeCloseDate,
    handleChangeOpenDate,
    handleRemoveRow,
    handleSelectCloseDay,
    handleSelectEndTime,
    handleSelectType,
    handleSelectOpenDay,
    handleSelectStartTime,
    handleSubmit,
    isCloseDateValid,
    isOpenDateValid,
    mapOptionsCloseDay,
    mutationUpdate?.isLoading,
    onSubmit,
    router,
    watchState.listBusinessHours,
    watchState.type
  ])

  return RenderMain
}

export default EditBussinessHour
