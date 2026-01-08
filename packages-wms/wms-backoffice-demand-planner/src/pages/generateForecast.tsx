/* React Imports */
import React, { useMemo, useCallback, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Alert,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Box,
  Button,
  Typography,
  Breadcrumbs,
  Stack,
  TextField,
  Autocomplete,
  CircularProgress
} from '@mui/material'

/* Icon Imports */
import { Add, Cancel, NavigateNext, SaveAlt } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { fileReader, getPeriod, isBetween } from 'src/utils'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import {
  useDownloadPromotionTemplateFile,
  useGenerateForecast,
  useGetPromotion,
  useUploadPromotionFile,
  useGetGenerateForecastDraft,
  useGetDetailGeneratedFc
} from 'src/hooks'
import { generateForecastColumn /*, seasonalEventColumn */ } from 'src/helpers'
import {
  AddPromotionDataModal,
  ImportPromotionModal,
  LineChart,
  PeriodBar,
  SuccessGenerateForecastModal,
  TableSearch,
  ModalDraftLimit,
  ForecastPeriodChangeWarnModal,
  SubmitForecastConfirmationModal
} from 'src/components'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

/* Type Imports */
import type { ColumnFilter } from '@tanstack/react-table'
import type { IAddPromotionModalFormValues } from 'src/components/AddPromotionDataModal/types'
import type { IApiUploadPromotionFileResponse, IForecastPeriodOption, IGenerateForecastPageFormValues } from 'src/types'

const GenerateForecastPage: React.FC = () => {
  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  const useFormMethod = useForm<IGenerateForecastPageFormValues>({
    defaultValues: {
      forecast_date: null,
      promotion_json: {
        data: []
      }
    }
  })
  const { control, getValues, watch, reset, handleSubmit } = useFormMethod

  const [forecastPeriod, promotion_json] = watch(['forecast_date', 'promotion_json.data'])

  const { fields, append, remove, replace, update } = useFieldArray({
    control,
    name: 'promotion_json.data',
    rules: {
      validate: promotions =>
        forecastPeriod
          ? promotions.every(promotion => {
              if (promotion.isActivePromotion) return true

              const isPromoStartDateValid = isBetween({
                date: promotion.promo_start_date as string,
                firstDateOfPeriod: dayjs(forecastPeriod?.startPeriod as string).isBefore(dayjs().startOf('day'))
                  ? dayjs().format('YYYY-MM-DD')
                  : (forecastPeriod?.startPeriod as string),
                lastDateOfPeriod: forecastPeriod?.endPeriod as string
              })
              const isPromoEndDateValid = isBetween({
                date: promotion.promo_end_date as string,
                firstDateOfPeriod: dayjs(forecastPeriod?.startPeriod as string).isBefore(dayjs().startOf('day'))
                  ? dayjs().format('YYYY-MM-DD')
                  : (forecastPeriod?.startPeriod as string),
                lastDateOfPeriod: forecastPeriod?.endPeriod as string
              })

              return isPromoStartDateValid && isPromoEndDateValid
            })
          : false
    }
  })

  /* States */
  const [forecastChangeWarnModalState, setForecastChangeWarnModalState] = useState({
    open: false,
    onConfirmButtonClick: () => {}
  })
  const [submitConfirmationModalState, setSubmitConfirmationModalState] = useState({
    totalEntries: 0,
    open: false,
    onConfirmButtonClick: () => {}
  })
  const [openModalDraftLimit, setOpenModalDraftLimit] = useState<boolean>(false)
  const [isImportPromotionModalOpen, setIsImportPromotionModalOpen] = useState(false)
  const [downloadErrorFileButtonState, setDownloadErrorFileButtonState] = useState({
    disabled: true,
    onClick: () => {}
  })
  const [forecastCodeResponse, setForecastCodeResponse] = useState('')
  const [forecastIdResponse, setForecastIdResponse] = useState('')
  const [isAddPromotionModalOpen, setIsAddPromotionModalOpen] = useState(false)
  const [isSuccessGenerateForecastModalOpen, setIsSuccessGenerateForecastModalOpen] = useState(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFilter[]>([
    {
      id: 'Nama Promosi',
      value: ''
    }
  ])
  const [promotionDataToEdit, setPromotionDataToEdit] = useState<{
    value: IAddPromotionModalFormValues
    index: number
  } | null>(null)

  /* Queries */
  const { data, isSuccess } = useGetDetailGeneratedFc({
    id: (router.query?.draftId as string) ?? ''
  })

  /* Mutations */
  const {
    mutateAsync: uploadPromotionFile,
    isLoading: isUploadingPromotionFile,
    isSuccess: isPromotionFileUploaded,
    isError: isUploadPromotionFileError,
    reset: resetUploadPromotionMutation
  } = useUploadPromotionFile()
  const { mutateAsync: downloadTemplateFile, isLoading: isDownloadingTemplate } = useDownloadPromotionTemplateFile()
  const { mutateAsync: getPromotionList, isLoading: isFetchingPromotionList } = useGetPromotion()
  const {
    mutateAsync: generateForecast,
    isLoading: isGeneratingForecast,
    isSuccess: isGenerateForecastSuccess
  } = useGenerateForecast()
  const { mutateAsync: generateForecastDraft, isLoading: isGeneratingForecastDraft } = useGetGenerateForecastDraft()

  /* Functions */
  const onToggleModalLimit = useCallback(() => {
    setOpenModalDraftLimit(prev => !prev)
  }, [])

  const handleFilterPromotionName = debounce((value: string) => {
    setColumnFilters(prev => [
      {
        ...prev[0],
        value
      }
    ])
  }, 500)

  const handleSelectForecastPeriod = useCallback(
    async (props: { value: IForecastPeriodOption; onError?: () => void }) => {
      try {
        const response = await getPromotionList({
          startPeriod: dayjs(props.value.startPeriod).startOf('month').format('YYYY-MM-DD'),
          endPeriod: dayjs(props.value.startPeriod).endOf('month').format('YYYY-MM-DD')
        })
        reset(prev => ({
          ...prev,
          promotion_json: {
            data: [
              ...response.data.map(datum => ({
                ...datum,
                promo_target_menuname: datum.promo_target_menuname.split(','),
                promo_target_outlet_name: datum.promo_target_outlet_name.split(','),
                isActivePromotion: true,
                isPromoStartDateValid: true,
                isPromoEndDateValid: true,
                isSelected: false
              })),
              ...prev.promotion_json.data.reduce((total, promotion) => {
                if (!promotion.isPromoStartDateValid || !promotion.isPromoEndDateValid || promotion.isActivePromotion) {
                  return total
                }

                return [
                  ...total,
                  {
                    ...promotion,
                    isPromoStartDateValid: isBetween({
                      date: promotion.promo_start_date as string,
                      firstDateOfPeriod: dayjs(props.value.startPeriod).isBefore(dayjs().startOf('day'))
                        ? dayjs().format('YYYY-MM-DD')
                        : props.value.startPeriod,
                      lastDateOfPeriod: props.value.endPeriod
                    }),
                    isPromoEndDateValid: isBetween({
                      date: promotion.promo_end_date as string,
                      firstDateOfPeriod: dayjs(props.value.startPeriod).isBefore(dayjs().startOf('day'))
                        ? dayjs().format('YYYY-MM-DD')
                        : props.value.startPeriod,
                      lastDateOfPeriod: props.value.endPeriod
                    })
                  }
                ]
              }, [] as IAddPromotionModalFormValues[])
            ]
          }
        }))
      } catch (error) {
        props.onError?.()
      }
    },
    [reset, getPromotionList]
  )

  const handleAddPromotionData = useCallback(
    (props: { formValues: IAddPromotionModalFormValues; type: 'Add' | 'Edit' }) => {
      if (props.type === 'Edit') {
        const currentValues = getValues('promotion_json.data')
        currentValues[promotionDataToEdit?.index as number] = props.formValues
        replace(currentValues)
      } else {
        append(props.formValues)
      }
    },
    [getValues, append, replace, promotionDataToEdit?.index]
  )

  const handleGenerateForecast = async (formValues: IGenerateForecastPageFormValues, action: string) => {
    const fc = formValues.forecast_date
    const mutationTarget = {
      targetMutation: action === 'DRAFT' ? generateForecastDraft : generateForecast
    }
    try {
      const response: any = await mutationTarget.targetMutation({
        ...(isSuccess ? { id: router.query.draftId as string } : {}),
        period: dayjs(formValues.forecast_date?.startPeriod as string)
          .startOf('month')
          .format('YYYY-MM-DD'),
        promotionJson: JSON.stringify({
          forecast_period: dayjs(fc?.startPeriod as string).format('MMMM-YYYY'),
          model_name: dayjs(fc?.startPeriod as string).format('MMMM-YYYY'),
          forecast_date: dayjs(fc?.startPeriod as string).isSame(getPeriod().firstDateOfPeriod, 'month')
            ? dayjs().format('YYYY-MM-DD')
            : fc?.startPeriod,
          promotion_json: {
            data: formValues.promotion_json.data.map(datum => ({
              promo_details: null,
              promo_type: datum.promo_type,
              promo_name: datum.promo_name,
              promo_target_menuname: datum.promo_target_menuname.join(','),
              promo_start_date: datum.promo_start_date,
              promo_end_date: datum.promo_end_date,
              promo_target_outlet_name: datum.promo_target_outlet_name.join(',')
            }))
          }
        })
      })
      setForecastCodeResponse(response.forecastCode)
      setForecastIdResponse(response.id)
      if (response?.data === 'DRAFT_LIMIT_EXCEEDED') return onToggleModalLimit()
      if (action === 'DRAFT') {
        router.push('/wms/demand-planner')
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'success',
            msg: 'Success Save as Draft'
          })
        )
      } else {
        setIsSuccessGenerateForecastModalOpen(true)
      }
    } catch (error) {
      // nothing
    }
  }

  const handleDownloadPromotionTemplateFile = useCallback(async () => {
    try {
      const response = await downloadTemplateFile()
      const fileName = `DEMAND-PLANNER-PROMOTION-TEMPLATE.xls`
      const url = window.URL.createObjectURL(new Blob([response]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', fileName)
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (error) {
      // nothing
    }
  }, [downloadTemplateFile])

  const handleUploadPromotionFile = useCallback(
    async (param: File) => {
      try {
        const response = await uploadPromotionFile(param)

        const result: IApiUploadPromotionFileResponse = JSON.parse(await fileReader(response))
        reset(prev => ({
          ...prev,
          promotion_json: {
            data: [
              ...prev.promotion_json.data,
              ...result.data.map(
                datum =>
                  ({
                    ...datum,
                    promo_target_menuname: datum.promo_target_menuname.split(','),
                    promo_target_outlet_name: datum.promo_target_outlet_name.split(','),
                    isActivePromotion: false,
                    isPromoStartDateValid: isBetween({
                      date: datum.promo_start_date,
                      firstDateOfPeriod: dayjs(forecastPeriod?.startPeriod as string).isBefore(dayjs().startOf('day'))
                        ? dayjs().format('YYYY-MM-DD')
                        : (forecastPeriod?.startPeriod as string),
                      lastDateOfPeriod: forecastPeriod?.endPeriod as string
                    }),
                    isPromoEndDateValid: isBetween({
                      date: datum.promo_end_date,
                      firstDateOfPeriod: dayjs(forecastPeriod?.startPeriod as string).isBefore(dayjs().startOf('day'))
                        ? dayjs().format('YYYY-MM-DD')
                        : (forecastPeriod?.startPeriod as string),
                      lastDateOfPeriod: forecastPeriod?.endPeriod as string
                    })
                  }) as IAddPromotionModalFormValues
              )
            ]
          }
        }))
      } catch (error: any) {
        if (error.isFormatError) {
          setDownloadErrorFileButtonState({
            disabled: false,
            onClick: () => {
              const fileName = `DEMAND-PLANNER-PROMOTION-ERROR-FILE.xls`
              const url = window.URL.createObjectURL(new Blob([error.errorFile]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
              link.remove()
            }
          })
        }
      }
    },
    [reset, uploadPromotionFile, forecastPeriod]
  )

  /* Variables */
  const breadcrumbs = useMemo(
    () => [
      <Link key='1' href='/' passHref>
        <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
          Home
        </Typography>
      </Link>,
      <Link key='2' href='/wms/demand-planner' passHref>
        <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
          Demand Planner
        </Typography>
      </Link>,
      <Typography key='3' fontWeight='600'>
        {isSuccess ? `Draft: ${data.data.forecastCode}` : 'Generate New Forecast'}
      </Typography>
    ],
    [isSuccess, data]
  )

  const totalInvalidPromotion = useMemo(() => {
    if (!promotion_json?.length) return 0

    return promotion_json.reduce((total, promotion) => {
      if (promotion.isActivePromotion) return total
      if (!promotion.isPromoStartDateValid || !promotion.isPromoEndDateValid) return total + 1
      return total
    }, 0)
  }, [promotion_json])

  const totalCheckedPromotion = useMemo(() => {
    if (!promotion_json?.length) return 0

    return promotion_json.reduce((total, promotion) => (promotion.isSelected ? total + 1 : total), 0)
  }, [promotion_json])

  const forecastPeriodeOptions = useMemo(() => {
    const currentPeriod = getPeriod()
    const nextPeriod = getPeriod(dayjs(currentPeriod.lastDateOfPeriod).add(1, 'day').format('YYYY-MM-DD'))
    /* Get current and next period */
    return [
      {
        label: dayjs(currentPeriod.firstDateOfPeriod).format('MMMM YYYY'),
        value: dayjs(currentPeriod.firstDateOfPeriod).format('MMMM-YYYY'),
        startPeriod: currentPeriod.firstDateOfPeriod,
        endPeriod: currentPeriod.lastDateOfPeriod
      },
      {
        label: dayjs(nextPeriod.firstDateOfPeriod).format('MMMM YYYY'),
        value: dayjs(nextPeriod.firstDateOfPeriod).format('MMMM-YYYY'),
        startPeriod: nextPeriod.firstDateOfPeriod,
        endPeriod: nextPeriod.lastDateOfPeriod
      }
    ]
  }, [])

  const currentPeriod = useMemo(() => ({ period: getPeriod().firstDateOfPeriod }), [])

  const promotionList = useMemo(
    () =>
      fields.map(field => ({
        startDate: field.promo_start_date as string,
        endDate: field.promo_end_date as string,
        name: field.promo_name
      })),
    [fields]
  )

  /* Effects */
  useEffect(() => {
    if (isSuccess) {
      ;(async () => {
        const parsedPromotionJson = JSON.parse(data.data.promotionJson)
        const forecastPeriod = getPeriod(parsedPromotionJson.forecast_date)
        const parsedForecastPeriod = {
          label: dayjs(forecastPeriod.firstDateOfPeriod).format('MMMM YYYY'),
          value: dayjs(forecastPeriod.firstDateOfPeriod).format('MMMM-YYYY'),
          startPeriod: forecastPeriod.firstDateOfPeriod,
          endPeriod: forecastPeriod.lastDateOfPeriod
        }
        if (forecastPeriodeOptions.find(option => option.value === parsedForecastPeriod.value)) {
          const response = await getPromotionList({
            startPeriod: dayjs(parsedForecastPeriod.startPeriod).startOf('month').format('YYYY-MM-DD'),
            endPeriod: dayjs(parsedForecastPeriod.startPeriod).endOf('month').format('YYYY-MM-DD')
          })
          reset({
            forecast_date: parsedForecastPeriod,
            promotion_json: {
              data: response.data
                .map(datum => ({
                  ...datum,
                  promo_target_menuname: datum.promo_target_menuname.split(','),
                  promo_target_outlet_name: datum.promo_target_outlet_name.split(','),
                  isActivePromotion: true,
                  isPromoStartDateValid: true,
                  isPromoEndDateValid: true
                }))
                .concat(
                  parsedPromotionJson.promotion_json.data.reduce((total: any[], promotion: any) => {
                    const isAlreadyAdded = response.data.find(
                      datum =>
                        datum.promo_start_date === promotion.promo_start_date &&
                        datum.promo_end_date === promotion.promo_end_date &&
                        datum.promo_name === promotion.promo_name
                    )
                    if (isAlreadyAdded) return total
                    return [
                      ...total,
                      {
                        ...promotion,
                        editable: true,
                        promo_target_menuname: promotion.promo_target_menuname.split(','),
                        promo_target_outlet_name: promotion.promo_target_outlet_name.split(','),
                        isPromoStartDateValid: isBetween({
                          date: promotion.promo_start_date as string,
                          firstDateOfPeriod: dayjs(parsedForecastPeriod.startPeriod).isBefore(dayjs().startOf('day'))
                            ? dayjs().format('YYYY-MM-DD')
                            : parsedForecastPeriod.startPeriod,
                          lastDateOfPeriod: parsedForecastPeriod.endPeriod
                        }),
                        isPromoEndDateValid: isBetween({
                          date: promotion.promo_end_date as string,
                          firstDateOfPeriod: dayjs(parsedForecastPeriod.startPeriod).isBefore(dayjs().startOf('day'))
                            ? dayjs().format('YYYY-MM-DD')
                            : parsedForecastPeriod.startPeriod,
                          lastDateOfPeriod: parsedForecastPeriod.endPeriod
                        })
                      }
                    ]
                  }, [] as any[])
                )
            }
          })
        } else {
          reset({
            forecast_date: parsedForecastPeriod,
            promotion_json: {
              data: parsedPromotionJson.promotion_json.data.map((promotion: any) => {
                return {
                  ...promotion,
                  promo_target_menuname: promotion.promo_target_menuname.split(','),
                  promo_target_outlet_name: promotion.promo_target_outlet_name.split(','),
                  isActivePromotion: false,
                  editable: true,
                  isPromoStartDateValid: isBetween({
                    date: promotion.promo_start_date,
                    firstDateOfPeriod: dayjs(parsedForecastPeriod.startPeriod).isBefore(dayjs().startOf('day'))
                      ? dayjs().format('YYYY-MM-DD')
                      : parsedForecastPeriod.startPeriod,
                    lastDateOfPeriod: parsedForecastPeriod.endPeriod
                  }),
                  isPromoEndDateValid: isBetween({
                    date: promotion.promo_end_date,
                    firstDateOfPeriod: dayjs(parsedForecastPeriod.startPeriod).isBefore(dayjs().startOf('day'))
                      ? dayjs().format('YYYY-MM-DD')
                      : parsedForecastPeriod.startPeriod,
                    lastDateOfPeriod: parsedForecastPeriod.endPeriod
                  })
                } as IAddPromotionModalFormValues
              })
            }
          })
        }
      })()
    }
  }, [getPromotionList, reset, isSuccess, data, forecastPeriodeOptions])

  const importPromotionFileModalState = useMemo(() => {
    if (isUploadPromotionFileError) return 'error'
    if (isPromotionFileUploaded) return 'success'
    if (isUploadingPromotionFile) return 'loading'
    return 'idle'
  }, [isUploadPromotionFileError, isPromotionFileUploaded, isUploadingPromotionFile])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={isSuccess ? `Draft: ${data.data.forecastCode}` : 'Generate New Forecast'}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        />
        <PeriodBar />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={5}>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='forecast_date'
                defaultValue={null}
                rules={{
                  required: 'This is required',
                  validate: val => (val ? !!forecastPeriodeOptions.find(option => option.value === val.value) : false)
                }}
                render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                  return (
                    <Autocomplete
                      {...rest}
                      autoHighlight
                      disabled={isGenerateForecastSuccess}
                      options={forecastPeriodeOptions}
                      onChange={(_, value) => {
                        const mutator = (newValue: typeof value, oldValue: typeof value) => {
                          onChange(newValue)
                          if (newValue) {
                            handleSelectForecastPeriod({ value: newValue, onError: () => onChange(oldValue) })
                          } else {
                            reset({
                              forecast_date: null,
                              promotion_json: {
                                data: []
                              }
                            })
                          }
                        }
                        if (totalInvalidPromotion > 0) {
                          setForecastChangeWarnModalState({
                            open: true,
                            onConfirmButtonClick: () => {
                              mutator(value, rest.value)
                              setForecastChangeWarnModalState({ open: false, onConfirmButtonClick: () => {} })
                            }
                          })
                        } else {
                          mutator(value, rest.value)
                        }
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Forecast Periode'
                          placeholder='Forecast Periode'
                          error={!!error}
                          helperText={error?.type === 'validate' ? 'Invalid period' : error?.message}
                          InputProps={{
                            ...params.InputProps,
                            endAdornment: (
                              <React.Fragment>
                                {isFetchingPromotionList ? <CircularProgress color='inherit' size={20} /> : null}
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
            {/* {forecastPeriod ? (
              <Grid item xs={12}>
                <MaterialReactTable
                  columns={seasonalEventColumn()}
                  data={[
                    {
                      seasonalEvent: 'Indonesia Independence Day',
                      date: '2023-08-17'
                    }
                  ]}
                  enableTopToolbar={false}
                  enableSorting={false}
                  enableColumnActions={false}
                  initialState={{ density: 'compact' }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF',
                      cursor: 'pointer'
                    }
                  })}
                  muiTableHeadRowProps={() => ({
                    sx: {
                      backgroundColor: '#F5F5F7'
                    }
                  })}
                />
              </Grid>
            ) : null} */}
            <Grid item xs={12}>
              <LineChart
                showLegend={false}
                showAdjustmentLines={false}
                showForecastLines={false}
                filter={currentPeriod}
                promotions={promotionList}
              />
            </Grid>
          </Grid>
        </CardContent>
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={5} sx={{ alignItems: 'center' }}>
            <Grid item xs={12}>
              <Typography variant='h6' sx={{ textTransform: 'uppercase' }}>
                Promotion Data
              </Typography>
            </Grid>
            <Grid item xs={12} md>
              <TableSearch
                autoComplete='off'
                placeholder='Search promotion name here'
                value={columnFilters[0].value}
                onValueChange={handleFilterPromotionName}
                onClear={() => setColumnFilters(prev => [{ ...prev[0], value: '' }])}
              />
            </Grid>
            <Grid item xs={12} md='auto'>
              <Button
                fullWidth
                size='large'
                variant='outlined'
                color='secondary'
                disabled={!forecastPeriod || isGenerateForecastSuccess}
                startIcon={<SaveAlt />}
                onClick={() => setIsImportPromotionModalOpen(true)}
              >
                Import
              </Button>
            </Grid>
            <Grid item xs={12} md='auto'>
              <Button
                fullWidth
                size='large'
                variant='outlined'
                disabled={!forecastPeriod || isGenerateForecastSuccess}
                startIcon={<Add />}
                onClick={() => {
                  setPromotionDataToEdit(null)
                  setIsAddPromotionModalOpen(true)
                }}
              >
                Add Data
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Grid container spacing={5} alignItems='center'>
                <Grid item xs={12} md='auto'>
                  <Typography>{`${totalCheckedPromotion} row(s) on this page are selected`}</Typography>
                </Grid>
                <Grid item xs={12} md='auto'>
                  <Button
                    fullWidth
                    variant='contained'
                    disabled={totalCheckedPromotion < 1}
                    onClick={() => {
                      remove(
                        getValues('promotion_json.data').reduce((total, promotion, index) => {
                          if (!promotion.isSelected) return total

                          return [...total, index]
                        }, [] as number[])
                      )
                    }}
                  >
                    Delete
                  </Button>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={generateForecastColumn(
                  isGenerateForecastSuccess,
                  ({ originalRow, index }) => {
                    setPromotionDataToEdit({ value: originalRow, index })
                    setIsAddPromotionModalOpen(true)
                  },
                  ({ index }) => remove(index),
                  ({ index, checked }) =>
                    update(index, { ...getValues(`promotion_json.data.${index}`), isSelected: checked })
                )}
                getRowId={(originalRow, index) => originalRow.id || index.toString()}
                data={fields ?? []}
                enableTopToolbar={false}
                enableSorting={false}
                enableColumnActions={false}
                initialState={{ density: 'compact' }}
                state={{ columnFilters: columnFilters, showColumnFilters: false }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                muiTableBodyCellProps={({ row }) => {
                  const { isPromoStartDateValid, isPromoEndDateValid } = row.original

                  const isUndefined = isPromoStartDateValid == null && isPromoEndDateValid == null
                  if (isUndefined) return {}

                  if (isPromoStartDateValid && isPromoEndDateValid) return {}

                  return {
                    sx: {
                      border: '1px solid red',
                      borderLeft: 'unset',
                      borderRight: 'unset',
                      '&:first-child': {
                        borderLeft: '1px solid red'
                      },
                      '&:last-child': {
                        borderRight: '1px solid red'
                      }
                    }
                  }
                }}
                muiTableBodyRowProps={({ row }) => {
                  const { isPromoStartDateValid, isPromoEndDateValid } = row.original

                  const isUndefined = isPromoStartDateValid == null && isPromoEndDateValid == null
                  if (isUndefined)
                    return {
                      sx: {
                        backgroundColor: '#FFFFFF',
                        cursor: 'pointer'
                      }
                    }

                  if (isPromoStartDateValid && isPromoEndDateValid)
                    return {
                      sx: {
                        backgroundColor: '#FFFFFF',
                        cursor: 'pointer'
                      }
                    }

                  return {
                    sx: {
                      backgroundColor: 'rgba(255, 77, 73, 0.08)',
                      cursor: 'pointer'
                    }
                  }
                }}
                muiTableHeadRowProps={() => ({
                  sx: {
                    backgroundColor: '#F5F5F7'
                  }
                })}
              />
            </Grid>
            {totalInvalidPromotion > 0 ? (
              <Grid item xs={12}>
                <Alert icon={<Cancel />} severity='error'>{`${totalInvalidPromotion} Invalid promotion period`}</Alert>
              </Grid>
            ) : null}
          </Grid>
        </CardContent>
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Box sx={{ border: '1px solid #4C4E641F', borderRadius: '8px', overflow: 'hidden' }}>
            <Box sx={{ backgroundColor: '#4C4E6461', py: '8px' }}>
              <Typography sx={{ color: 'white', textTransform: 'uppercase', textAlign: 'center' }}>
                Coming soon
              </Typography>
            </Box>
            <Box sx={{ backgroundColor: '#4C4E641F', p: '20px' }}>
              <Grid container spacing={5}>
                <Grid item xs={12} md={4}>
                  <TextField
                    disabled
                    fullWidth
                    size='small'
                    placeholder='GMV'
                    InputProps={{ sx: { backgroundColor: 'white' } }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    disabled
                    fullWidth
                    size='small'
                    placeholder='New Brand'
                    InputProps={{ sx: { backgroundColor: 'white' } }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    disabled
                    fullWidth
                    size='small'
                    placeholder='New Outlet'
                    InputProps={{ sx: { backgroundColor: 'white' } }}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant='outlined' color='secondary' onClick={() => router.back()} sx={{ marginRight: 'auto' }}>
            Cancel
          </Button>
          <LoadingButton
            variant='outlined'
            color='secondary'
            loading={isGeneratingForecastDraft}
            disabled={isGenerateForecastSuccess || isGeneratingForecast}
            onClick={handleSubmit(val => handleGenerateForecast(val, 'DRAFT'))}
          >
            Save As Draft
          </LoadingButton>
          <LoadingButton
            variant='contained'
            loading={isGeneratingForecast}
            disabled={isGenerateForecastSuccess || isGeneratingForecastDraft}
            onClick={handleSubmit(val => {
              setSubmitConfirmationModalState({
                open: true,
                totalEntries: val.promotion_json.data.length,
                onConfirmButtonClick: () => {
                  handleGenerateForecast(val, 'SUBMIT')
                  setSubmitConfirmationModalState({
                    open: false,
                    totalEntries: 0,
                    onConfirmButtonClick: () => {}
                  })
                }
              })
            })}
          >
            Generate
          </LoadingButton>
        </CardActions>
      </Card>
      <AddPromotionDataModal
        open={isAddPromotionModalOpen}
        selectedForecastPeriod={forecastPeriod?.startPeriod}
        formDefaultValues={promotionDataToEdit?.value}
        onFormSubmit={handleAddPromotionData}
        onClose={() => setIsAddPromotionModalOpen(false)}
      />
      <SuccessGenerateForecastModal
        open={isSuccessGenerateForecastModalOpen}
        forecastCode={forecastCodeResponse}
        onClose={() => {
          setIsSuccessGenerateForecastModalOpen(false)
          router.replace(`/wms/demand-planner/generated/${forecastIdResponse}`)
        }}
      />
      <ImportPromotionModal
        state={importPromotionFileModalState}
        open={isImportPromotionModalOpen}
        onClose={() => setIsImportPromotionModalOpen(false)}
        onDownloadTemplateButtonClick={handleDownloadPromotionTemplateFile}
        isDownloadTemplateButtonLoading={isDownloadingTemplate}
        onUploadButtonClick={handleUploadPromotionFile}
        onClearSelectedFile={resetUploadPromotionMutation}
        onExited={resetUploadPromotionMutation}
        isDownloadErrorFileButtonDisabled={downloadErrorFileButtonState.disabled}
        onDownloadErrorFileButtonClick={downloadErrorFileButtonState.onClick}
      />
      <ModalDraftLimit onClose={onToggleModalLimit} open={openModalDraftLimit} />
      <ForecastPeriodChangeWarnModal
        totalInvalidEntries={totalInvalidPromotion}
        open={forecastChangeWarnModalState.open}
        onClose={() =>
          setForecastChangeWarnModalState(prev => ({
            ...prev,
            open: false
          }))
        }
        onConfirmButtonClick={forecastChangeWarnModalState.onConfirmButtonClick}
        onCancelButtonClick={() =>
          setForecastChangeWarnModalState(prev => ({
            ...prev,
            open: false
          }))
        }
      />
      <SubmitForecastConfirmationModal
        open={submitConfirmationModalState.open}
        onClose={() =>
          setSubmitConfirmationModalState(prev => ({
            ...prev,
            open: false
          }))
        }
        totalEntries={submitConfirmationModalState.totalEntries}
        onConfirmButtonClick={submitConfirmationModalState.onConfirmButtonClick}
        onCancelButtonClick={() =>
          setSubmitConfirmationModalState(prev => ({
            ...prev,
            open: false
          }))
        }
      />
    </Stack>
  )
}

export default GenerateForecastPage
