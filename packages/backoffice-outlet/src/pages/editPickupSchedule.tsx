import React, { useMemo, useState, useContext, useCallback, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  FormControlLabel,
  Box,
  Switch,
  Grid,
  FormHelperText,
  TextField,
  Typography,
  Button,
  styled
} from '@mui/material'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { NumericFormat } from 'react-number-format'
import { useForm } from 'react-hook-form'
import { IFormInput } from 'src/types'
import { get, isEmpty } from 'lodash'
import { Add, Remove } from '@mui/icons-material'
import { useGetDetailOutlet } from '../hooks'
import useUpdatePickupSchedule from 'src/hooks/useUpdatePickupSchedule'
import * as Utils from '@backoffice/utils'

type IProps = {
  outletID: number
}

const styles = {
  headerBox: {
    px: 5,
    py: 3,
    ml: 5,
    mt: 5,
    width: '100%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    border: '1px solid #d1d0d6'
  },
  bodyBox: {
    px: 5,
    pb: 5,
    ml: 5,
    width: '100%',
    border: '1px solid #d1d0d6',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10
  },
  textEditor: {
    border: '1px solid #CED4DA',
    paddingLeft: '15px',
    paddingRight: '15px',
    paddingTop: '5px',
    paddingBottom: '5px',
    borderRadius: '5px',
    height: '135px'
  },
  disabledField: {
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
}

type IPropsBundles = {
  time: any
}

const ImgStyled = styled('img')(({}) => ({
  width: 24,
  height: 24,
  borderRadius: 12
}))

export function EditPickupSchedule(props: IProps) {
  const { outletID } = props
  const { data: dataDetailOutlet, refetch } = useGetDetailOutlet({
    outletId: outletID
  })
  const mutation = useUpdatePickupSchedule()
  const [availablePickup, setAvailablePickup] = useState<boolean>(true)
  const ability = useContext(AbilityContext)
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [listBundles, setListBundles] = useState<IPropsBundles[]>([
    {
      time: null
    }
  ])
  const [value, setValues] = useState<any>(1)

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors }
  } = useForm<IFormInput>()

  useEffect(() => {
    if (!isEmpty(dataDetailOutlet?.data)) {
      //show data in form
      setValue('isAvailableForPickUpSchedule', dataDetailOutlet?.data?.isAvailableForPickUpSchedule)
      setAvailablePickup(dataDetailOutlet?.data?.isAvailableForPickUpSchedule)
      setValue('maxPickUpDays', dataDetailOutlet?.data?.maxPickUpDays)
      setValues(dataDetailOutlet?.data?.maxPickUpDays)
      setValue('pickUpScheduleTimes', dataDetailOutlet?.data?.pickUpScheduleTimes)
      setListBundles(
        dataDetailOutlet?.data?.pickUpScheduleTimes?.length
          ? dataDetailOutlet?.data?.pickUpScheduleTimes?.map((e: IPropsBundles) => ({ time: e }))
          : [{ time: null }]
      )
    }
  }, [dataDetailOutlet?.data, setValue])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const decrementValue = () => {
    if (value > 1) {
      setValues(value - 1)
      setValue('maxPickUpDays', value - 1)
      clearErrors('maxPickUpDays')
    }
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const incrementValue = () => {
    setValues(value + 1)
    setValue('maxPickUpDays', value + 1)
    clearErrors('maxPickUpDays')
  }

  const checkErrorStartTime = useCallback(
    (index: number) => {
      const selectedData = listBundles[index]
      if (availablePickup) {
        if (isEmpty(selectedData.time)) {
          return 'Please insert time'
        } else {
          const filtered = listBundles.filter((item, i) => i !== index) // Menghilangkan elemen saat ini dari daftar perbandingan
          const isConflict = filtered.some(item => item.time === selectedData.time)

          if (isConflict) {
            return 'Time has already assigned'
          }
        }
      }

      return ''
    },
    [availablePickup, listBundles]
  )

  const onSubmit = useCallback(
    (val: IFormInput) => {
      const isError = listBundles.some((_, index) => {
        const errorStartTime = checkErrorStartTime(index)
        if (!isEmpty(errorStartTime) && availablePickup) {
          return true
        }
        return false
      })

      if (!isError) {
        mutation.mutate(
          {
            outletId: Number(outletID),
            isAvailableForPickUpSchedule: availablePickup,
            maxPickUpDays: val?.maxPickUpDays,
            pickUpScheduleTimes: listBundles?.map((e: IPropsBundles) => e?.time) ?? []
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/outlets`)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Outlet'
                  })
                )
                refetch()
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      }
    },
    [availablePickup, checkErrorStartTime, dispatch, listBundles, mutation, outletID, refetch, router]
  )

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <CardHeader title='Schedule' />
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      className='mt-2 mb-2 me-1 mb-sm-8'
                      checked={availablePickup}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      onChange={() => {
                        setAvailablePickup(!availablePickup)
                      }}
                    />
                  }
                  label='Available for pick up'
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Box display='flex' alignItems='center' sx={{ gap: '5px' }}>
                  <Grid item xs={3} sm={2} md={1} lg={1} sx={{ display: 'flex', alignItems: 'center' }}>
                    {availablePickup && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ? (
                      <Box
                        sx={theme => ({
                          backgroundColor: theme.palette.primary.main,
                          borderRadius: '50%', // Use 50% to create a circle
                          color: '#fff',
                          width: '30px',
                          height: '30px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        })}
                        onClick={decrementValue}
                      >
                        <Remove
                          sx={{
                            color: '#FFF'
                          }}
                        />
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          backgroundColor: '#c2c4ff',
                          borderRadius: '50%', // Use 50% to create a circle
                          color: '#fff',
                          width: '30px',
                          height: '30px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Remove
                          sx={{
                            color: '#FFF'
                          }}
                        />
                      </Box>
                    )}
                  </Grid>
                  <Grid item xs={4} sm={8} md={10} lg={6.5} style={{ flex: 1 }}>
                    <NumericFormat
                      size='small'
                      label='Max pick up day(s)'
                      {...register('maxPickUpDays', {
                        required: 'This is required',
                        min: {
                          value: 1,
                          message: 'Minimum Value Is 1'
                        }
                      })}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || !availablePickup}
                      placeholder='Max pick up day(s)'
                      customInput={TextField}
                      onValueChange={val => {
                        setValue('maxPickUpDays', val.floatValue)
                        setValues(val.floatValue)
                        clearErrors('maxPickUpDays')
                      }}
                      thousandSeparator='.'
                      decimalSeparator=','
                      sx={{ width: '232px' }}
                      color='error'
                      value={value}
                      InputLabelProps={{ shrink: true }}
                      error={get(errors, 'maxPickUpDays.message', '') === '' ? false : true}
                    />
                    {errors?.maxPickUpDays && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.maxPickUpDays?.message}</>
                      </FormHelperText>
                    )}
                  </Grid>
                  <Grid item xs={3} sm={2} md={1} lg={1} sx={{ display: 'flex', alignItems: 'center' }}>
                    {availablePickup && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ? (
                      <Box
                        sx={theme => ({
                          backgroundColor: theme.palette.primary.main,
                          borderRadius: '50%',
                          color: '#fff',
                          width: '30px',
                          height: '30px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        })}
                        onClick={incrementValue}
                      >
                        <Add
                          sx={{
                            color: '#FFF'
                          }}
                        />
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          backgroundColor: '#c2c4ff',
                          borderRadius: '50%',
                          color: '#fff',
                          width: '30px',
                          height: '30px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Add
                          sx={{
                            color: '#FFF'
                          }}
                        />
                      </Box>
                    )}
                  </Grid>
                </Box>
              </Grid>
              <Box
                sx={{
                  ...styles.headerBox
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <CardHeader title='Schedule Time' />
                  <Button
                    onClick={() =>
                      setListBundles(prev => [
                        ...prev,
                        {
                          time: null
                        }
                      ])
                    }
                    size='medium'
                    variant='contained'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || !availablePickup}
                  >
                    Add Time
                  </Button>
                </Box>
              </Box>
              <Box
                sx={{
                  ...styles.bodyBox
                }}
              >
                {listBundles.map((bundle, index) => {
                  return (
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        pt: 5,
                        width: '100%',
                        gap: 5
                      }}
                    >
                      <Grid item xs={2}>
                        <Typography sx={{ mt: 2 }} variant='subtitle1'>{`${index + 1}`}</Typography>
                      </Grid>
                      <Grid item xs={9}>
                        <TextField
                          id='time'
                          type='time'
                          onChange={e => {
                            const newTime = e?.target?.value
                            setListBundles(prev =>
                              prev.map((bundle, currentIndex) => {
                                if (currentIndex !== index) return bundle
                                return { time: newTime }
                              })
                            )
                          }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) || !availablePickup}
                          label='Time'
                          size='small'
                          fullWidth
                          InputLabelProps={{
                            shrink: true
                          }}
                          value={bundle?.time}
                          required
                          color='error'
                          error={!isEmpty(checkErrorStartTime(index))}
                          helperText={checkErrorStartTime(index)}
                        />
                      </Grid>
                      {listBundles.length >= 2 &&
                        ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) &&
                        availablePickup && (
                          <Grid item xs={1}>
                            <ImgStyled
                              sx={{ mt: 2 }}
                              src={'/images/icon/icon-remove-group.png'}
                              alt='Icon Remove'
                              onClick={() =>
                                setListBundles(prev => prev.filter((_, currentIndex) => index !== currentIndex))
                              }
                            />
                          </Grid>
                        )}
                    </Box>
                  )
                })}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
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
                  {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button type='submit' disabled={mutation?.isLoading} size='medium' variant='contained'>
                      Save Changes
                    </Button>
                  )}
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      router.push(`/outlets`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
              </Box>
            </Grid>
          </form>
        </CardContent>
      </Card>
    )
  }, [
    handleSubmit,
    onSubmit,
    availablePickup,
    ability,
    router,
    decrementValue,
    register,
    value,
    errors,
    incrementValue,
    listBundles,
    mutation?.isLoading,
    setValue,
    clearErrors,
    checkErrorStartTime
  ])

  return RenderMain
}

export default EditPickupSchedule
