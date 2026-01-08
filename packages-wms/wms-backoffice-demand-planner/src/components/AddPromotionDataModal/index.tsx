/* React Imports */
import React, { useMemo, useEffect } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Autocomplete,
  TextField,
  Typography,
  IconButton,
  Button,
  CircularProgress
} from '@mui/material'

/* Icon Imports */
import { Close, Event } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import orderBy from 'lodash/orderBy'
import { getPeriod } from 'src/utils'
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs'
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import { useForm, useController, Controller } from 'react-hook-form'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { WrappedSingleInputDateRangeField } from 'src/components'
import { useGetListMenu, useGetListOutlet, useGetListPromotionType } from 'src/hooks'

/* Type Imports */
import type { IAddPromotionModalFormValues, IProps } from './types'

const AddPromotionDataModal: React.FC<IProps> = props => {
  const { fullWidth = true, maxWidth = 'lg', selectedForecastPeriod, formDefaultValues, onClose, onFormSubmit } = props

  /* Variables */
  const defaultValues: IAddPromotionModalFormValues = useMemo(
    () => ({
      promo_type: null,
      promo_name: '',
      promo_target_menuname: [],
      promo_target_outlet_name: [],
      promo_start_date: null,
      promo_end_date: null,
      editable: true,
      isActivePromotion: false,
      isPromoStartDateValid: true,
      isPromoEndDateValid: true,
      isSelected: false
    }),
    []
  )

  const period = useMemo(() => {
    return getPeriod(selectedForecastPeriod)
  }, [selectedForecastPeriod])

  /* Queries */
  const { data: promotionTypes, isLoading: isPromotionTypesLoading } = useGetListPromotionType()
  const { data: menus, isLoading: isMenusLoading } = useGetListMenu()
  const { data: outlets, isLoading: isOutletsLoading } = useGetListOutlet()

  /* Hooks */
  const {
    control,
    watch,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IAddPromotionModalFormValues>({ defaultValues })

  const { field: startDateField } = useController({
    control,
    name: 'promo_start_date',
    rules: {
      required: 'This is required',
      deps: 'promo_end_date',
      validate: {
        isValidDate: val => {
          let firstDateOfPeriod = period.firstDateOfPeriod
          if (dayjs(firstDateOfPeriod).isBefore(dayjs().startOf('day'))) {
            firstDateOfPeriod = dayjs().format('YYYY-MM-DD')
          }

          return val ? dayjs(val).isBetween(firstDateOfPeriod, period.lastDateOfPeriod, 'day', '[]') : false
        }
      }
    }
  })
  const { field: endDateField } = useController({
    control,
    name: 'promo_end_date',
    rules: {
      required: 'This is required',
      deps: 'promo_start_date',
      validate: {
        isValidDate: val => {
          let firstDateOfPeriod = period.firstDateOfPeriod
          if (dayjs(firstDateOfPeriod).isBefore(dayjs().startOf('day'))) {
            firstDateOfPeriod = dayjs().format('YYYY-MM-DD')
          }

          return val ? dayjs(val).isBetween(firstDateOfPeriod, period.lastDateOfPeriod, 'day', '[]') : false
        }
      }
    }
  })

  const [selectedMenus, selectedOutlets] = watch(['promo_target_menuname', 'promo_target_outlet_name'])

  /* Effects */
  useEffect(() => {
    reset(
      formDefaultValues
        ? { ...formDefaultValues, isPromoStartDateValid: true, isPromoEndDateValid: true }
        : defaultValues
    )
  }, [reset, defaultValues, formDefaultValues])

  /* Variables */
  const availableMenus = useMemo(() => {
    return menus?.data.filter(menu => !selectedMenus.includes(menu)) ?? []
  }, [menus?.data, selectedMenus])

  const availableOutlets = useMemo(() => {
    const result = outlets?.data.filter(outlet => !selectedOutlets.includes(outlet)) ?? []
    if (!selectedOutlets.length) {
      return ['Select All', ...result]
    }
    return result
  }, [outlets?.data, selectedOutlets])

  return (
    <Dialog
      {...props}
      fullWidth={fullWidth}
      maxWidth={maxWidth}
      onClose={onClose}
      TransitionProps={{
        onExited: () => {
          reset()
        }
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: 1,
          borderColor: 'divider'
        }}
      >
        <Typography variant='h6'>Add Promotion Data</Typography>
        <IconButton onClick={e => onClose?.(e, 'backdropClick')}>
          <Close />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
        <Grid container spacing={5} pt={5}>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='promo_type'
              defaultValue={null}
              rules={{ required: 'This is required' }}
              render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    autoHighlight
                    loading={isPromotionTypesLoading}
                    options={promotionTypes?.data ?? []}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Promotion Type'
                        placeholder='Promotion Type'
                        error={!!error}
                        helperText={error?.message}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <React.Fragment>
                              {isPromotionTypesLoading ? <CircularProgress color='inherit' size={20} /> : null}
                              {params.InputProps.endAdornment}
                            </React.Fragment>
                          )
                        }}
                      />
                    )}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='promo_name'
              defaultValue=''
              rules={{ required: 'This is required' }}
              render={({ field, fieldState: { error } }) => {
                return (
                  <TextField
                    {...field}
                    fullWidth
                    label='Promotion Name'
                    placeholder='Promotion Name'
                    error={!!error}
                    helperText={error?.message}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='promo_target_menuname'
              defaultValue={[]}
              rules={{ validate: val => val?.length > 0 }}
              render={({ field: { onChange, value, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    value={orderBy(value, [o => o.toLowerCase()])}
                    multiple
                    autoHighlight
                    loading={isMenusLoading}
                    options={availableMenus}
                    onChange={(_, value) => onChange(value)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        label='Menu'
                        placeholder='Menu'
                        error={!!error}
                        helperText={error ? 'This is required' : undefined}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <React.Fragment>
                              {isMenusLoading ? <CircularProgress color='inherit' size={20} /> : null}
                              {params.InputProps.endAdornment}
                            </React.Fragment>
                          )
                        }}
                      />
                    )}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              control={control}
              name='promo_target_outlet_name'
              defaultValue={[]}
              rules={{ validate: val => val?.length > 0 }}
              render={({ field: { onChange, value, ...rest }, fieldState: { error } }) => {
                return (
                  <Autocomplete
                    {...rest}
                    value={orderBy(value, [o => o.toLowerCase()])}
                    multiple
                    autoHighlight
                    limitTags={3}
                    loading={isOutletsLoading}
                    options={availableOutlets}
                    onChange={(_, value) => onChange(value.includes('Select All') ? outlets?.data ?? [] : value)}
                    renderInput={params => {
                      const { InputProps, ...restParams } = params
                      const { startAdornment, ...restInputProps } = InputProps
                      return (
                        <TextField
                          {...restParams}
                          label='Impacted Outlet'
                          placeholder='Impacted Outlet'
                          error={!!error}
                          helperText={error ? 'This is required' : undefined}
                          InputProps={{
                            ...restInputProps,
                            startAdornment: (
                              <div
                                style={{
                                  maxHeight: 150,
                                  overflowY: 'auto'
                                }}
                              >
                                {startAdornment}
                              </div>
                            ),
                            endAdornment: (
                              <React.Fragment>
                                {isOutletsLoading ? <CircularProgress color='inherit' size={20} /> : null}
                                {params.InputProps.endAdornment}
                              </React.Fragment>
                            )
                          }}
                        />
                      )
                    }}
                  />
                )
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DateRangePicker
                minDate={dayjs(period.firstDateOfPeriod).isBefore(dayjs()) ? dayjs() : dayjs(period.firstDateOfPeriod)}
                maxDate={dayjs(period.lastDateOfPeriod)}
                value={[
                  startDateField.value ? dayjs(startDateField.value) : null,
                  endDateField.value ? dayjs(endDateField.value) : null
                ]}
                onChange={newValue => {
                  const startDate = newValue[0] ? dayjs(newValue[0]).format('YYYY-MM-DD') : newValue[0]
                  const endDate = newValue[1] ? dayjs(newValue[1]).format('YYYY-MM-DD') : newValue[1]
                  startDateField.onChange(startDate)
                  endDateField.onChange(endDate)
                }}
                format='DD MMM YYYY'
                slots={{ field: WrappedSingleInputDateRangeField }}
                slotProps={{
                  textField: {
                    InputProps: {
                      endAdornment: (
                        <>
                          {!!startDateField.value || !!endDateField.value ? (
                            <IconButton
                              onClick={e => {
                                e.stopPropagation()
                                startDateField.onChange(null)
                                endDateField.onChange(null)
                              }}
                            >
                              <Close sx={{ color: '#9A9BA7' }} />
                            </IconButton>
                          ) : null}
                          <Event sx={{ color: '#9A9BA7' }} />
                        </>
                      )
                    },
                    error: !!errors.promo_start_date || !!errors.promo_end_date,
                    helperText: !!errors.promo_start_date || !!errors.promo_end_date ? 'Please input valid date' : '',
                    fullWidth: true,
                    label: 'Date Range',
                    onMouseDown: e => e.preventDefault(),
                    onBeforeInput: e => e.preventDefault()
                  }
                }}
              />
            </LocalizationProvider>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button
          variant='contained'
          sx={{ px: 10 }}
          onClick={handleSubmit(formValues => {
            onFormSubmit({ formValues, type: formDefaultValues ? 'Edit' : 'Add' })
            onClose?.({}, 'backdropClick')
          })}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AddPromotionDataModal
