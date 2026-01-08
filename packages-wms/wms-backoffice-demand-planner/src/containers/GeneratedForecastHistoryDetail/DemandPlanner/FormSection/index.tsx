/* React Imports */
import React, { useState, useCallback, useMemo, useEffect } from 'react'

/* MUI Imports */
import {
  Stack,
  Breadcrumbs,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Grid,
  Autocomplete,
  TextField,
  CircularProgress,
  Button
} from '@mui/material'

/* Icon Imports */
import { Add, NavigateNext, SaveAlt } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import debounce from 'lodash/debounce'
import MaterialReactTable from 'material-react-table'
import { fileReader, getPeriod, isBetween } from 'src/utils'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import {
  useDownloadPromotionTemplateFile,
  useGenerateForecast,
  useGetPromotion,
  useUploadPromotionFile
} from 'src/hooks'
import { generateForecastColumn /*, seasonalEventColumn */ } from 'src/helpers'
import {
  AddPromotionDataModal,
  CustomChip,
  ImportPromotionModal,
  LineChart,
  PeriodBar,
  SubmitForecastConfirmationModal,
  SuccessGenerateForecastModal,
  TableSearch
} from 'src/components'

/* Type Imports */
import type { IProps } from './types'
import type { ColumnFilter } from '@tanstack/react-table'
import type { IAddPromotionModalFormValues } from 'src/components/AddPromotionDataModal/types'
import type { IApiUploadPromotionFileResponse, IForecastPeriodOption, IGenerateForecastPageFormValues } from 'src/types'

const breadcrumbs = [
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
    Generate New Forecast
  </Typography>
]

const FormSection: React.FC<IProps> = props => {
  const { id, data, onSuccessSubmit } = props

  /* States */
  const [columnFilters, setColumnFilters] = useState<ColumnFilter[]>([
    {
      id: 'Nama Promosi',
      value: ''
    }
  ])
  const [downloadErrorFileButtonState, setDownloadErrorFileButtonState] = useState({
    disabled: true,
    onClick: () => {}
  })
  const [submitConfirmationModalState, setSubmitConfirmationModalState] = useState({
    totalEntries: 0,
    open: false,
    onConfirmButtonClick: () => {}
  })
  const [isImportPromotionModalOpen, setIsImportPromotionModalOpen] = useState(false)
  const [forecastCodeResponse, setForecastCodeResponse] = useState('')
  const [promotionDataToEdit, setPromotionDataToEdit] = useState<{
    value: IAddPromotionModalFormValues
    index: number
  } | null>(null)
  const [isAddPromotionModalOpen, setIsAddPromotionModalOpen] = useState(false)
  const [isSuccessGenerateForecastModalOpen, setIsSuccessGenerateForecastModalOpen] = useState(false)

  /* Mutations */
  const { mutateAsync: getPromotionList, isLoading: isFetchingPromotionList } = useGetPromotion()
  const { mutateAsync: downloadTemplateFile, isLoading: isDownloadingTemplate } = useDownloadPromotionTemplateFile()
  const {
    mutateAsync: uploadPromotionFile,
    isLoading: isUploadingPromotionFile,
    isSuccess: isPromotionFileUploaded,
    isError: isUploadPromotionFileError,
    reset: resetUploadPromotionMutation
  } = useUploadPromotionFile()
  const {
    mutateAsync: generateForecast,
    isLoading: isGeneratingForecast,
    isSuccess: isGenerateForecastSuccess
  } = useGenerateForecast()

  /* Hooks */
  const router = useRouter()
  const { control, getValues, watch, reset, handleSubmit } = useForm<IGenerateForecastPageFormValues>({
    defaultValues: {
      forecast_date: null,
      promotion_json: {
        data: []
      }
    }
  })

  const { fields, append, remove, replace, update } = useFieldArray({
    control,
    name: 'promotion_json.data'
  })

  const [forecastPeriod, promotion_json] = watch(['forecast_date', 'promotion_json.data'])

  /* Functions */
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
            data: response.data.map(datum => ({
              ...datum,
              promo_target_menuname: datum.promo_target_menuname.split(',').map(menu => menu.trim()),
              promo_target_outlet_name: datum.promo_target_outlet_name.split(',').map(menu => menu.trim())
            }))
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
                    promo_target_menuname: datum.promo_target_menuname.split(',').map(menu => menu.trim()),
                    promo_target_outlet_name: datum.promo_target_outlet_name.split(',').map(menu => menu.trim()),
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

  const handleGenerateForecast = async (formValues: IGenerateForecastPageFormValues) => {
    const fc = formValues.forecast_date
    try {
      const response = await generateForecast({
        id,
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
      onSuccessSubmit()
      setForecastCodeResponse(response.forecastCode)
      setIsSuccessGenerateForecastModalOpen(true)
    } catch (error) {
      // nothing
    }
  }

  /* Variables */
  const status = data?.data.status
  const isWaitingToAuthorization = status === 'WAITING_TO_AUTHORIZATION'
  const isWithdrawn = status === 'WITHDRAW'
  const isDraft = status === 'DRAFT'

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

  const selectedForecastPeriod = useMemo(() => {
    const forecast_period = data?.data.promotionJson.forecast_period.replace('-', ' ')
    if (!forecast_period) return

    return forecastPeriodeOptions.find(option => option.label === forecast_period)
  }, [forecastPeriodeOptions, data?.data.promotionJson.forecast_period])

  const importPromotionFileModalState = useMemo(() => {
    if (isUploadPromotionFileError) return 'error'
    if (isPromotionFileUploaded) return 'success'
    if (isUploadingPromotionFile) return 'loading'
    return 'idle'
  }, [isUploadPromotionFileError, isPromotionFileUploaded, isUploadingPromotionFile])

  const totalCheckedPromotion = useMemo(() => {
    if (!promotion_json?.length) return 0

    return promotion_json.reduce((total, promotion) => (promotion.isSelected ? total + 1 : total), 0)
  }, [promotion_json])

  /* Effects */
  useEffect(() => {
    if (data) {
      const forecastPeriod = getPeriod(data.data.promotionJson.forecast_date)
      const parsedForecastPeriod = {
        label: dayjs(forecastPeriod.firstDateOfPeriod).format('MMMM YYYY'),
        value: dayjs(forecastPeriod.firstDateOfPeriod).format('MMMM-YYYY'),
        startPeriod: forecastPeriod.firstDateOfPeriod,
        endPeriod: forecastPeriod.lastDateOfPeriod
      }
      if (isWithdrawn || isDraft) {
        ;(async () => {
          try {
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
                    data.data.promotionJson.promotion_json.data
                      .filter(promo => {
                        const duplicatePromo = response.data.find(
                          datum =>
                            datum.promo_name === promo.promo_name &&
                            datum.promo_start_date === promo.promo_start_date &&
                            datum.promo_end_date === promo.promo_end_date
                        )
                        return !duplicatePromo
                      })
                      .map(promo => ({
                        ...promo,
                        isActivePromotion: false,
                        editable: true,
                        isPromoStartDateValid: true,
                        isPromoEndDateValid: true
                      }))
                  )
              }
            })
          } catch (error) {
            // nothing
          }
        })()
      } else {
        reset({
          forecast_date: parsedForecastPeriod,
          promotion_json: data.data.promotionJson.promotion_json
        })
      }
    }
  }, [reset, getPromotionList, isWithdrawn, data, forecastPeriodeOptions, selectedForecastPeriod, isDraft])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={`Forecast ID: ${data?.data.forecastCode || '-'}`}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
          action={status ? <CustomChip size='small' label={status} /> : undefined}
        />
        <PeriodBar forecastDate={isWithdrawn || isDraft ? undefined : data?.data.promotionJson.forecast_date} />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={5}>
            <Grid item xs={12} md={4}>
              <Controller
                control={control}
                name='forecast_date'
                defaultValue={null}
                rules={{ required: 'This is required' }}
                render={({ field: { onChange, ...rest }, fieldState: { error } }) => {
                  return (
                    <Autocomplete
                      {...rest}
                      disabled
                      autoHighlight
                      options={forecastPeriodeOptions}
                      onChange={(_, value) => {
                        onChange(value)
                        if (value) {
                          handleSelectForecastPeriod({ value, onError: () => onChange(rest.value) })
                        } else {
                          reset({
                            forecast_date: null,
                            promotion_json: {
                              data: []
                            }
                          })
                        }
                      }}
                      renderInput={params => (
                        <TextField
                          {...params}
                          label='Forecast Periode'
                          placeholder='Forecast Periode'
                          error={!!error}
                          helperText={error?.message}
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
            {isWaitingToAuthorization ? (
              <Grid item xs={12}>
                <LineChart
                  showLegend={false}
                  showAdjustmentLines={false}
                  showForecastLines={false}
                  filter={{ period: getPeriod().firstDateOfPeriod }}
                  promotions={fields.map(field => ({
                    startDate: field.promo_start_date as string,
                    endDate: field.promo_end_date as string,
                    name: field.promo_name
                  }))}
                />
              </Grid>
            ) : null}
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
                disabled={!forecastPeriod || isGenerateForecastSuccess || isWaitingToAuthorization}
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
                startIcon={<Add />}
                disabled={isWaitingToAuthorization}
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
                  isWaitingToAuthorization,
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
                state={{ columnFilters: columnFilters }}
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
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <Button variant='outlined' color='secondary' onClick={() => router.back()}>
            {isWithdrawn || isDraft ? 'Cancel' : 'Back'}
          </Button>
          {isWithdrawn || isDraft ? (
            <LoadingButton
              variant='contained'
              loading={isGeneratingForecast}
              disabled={isWaitingToAuthorization || isGenerateForecastSuccess}
              onClick={handleSubmit(formValues => {
                setSubmitConfirmationModalState({
                  open: true,
                  totalEntries: formValues.promotion_json.data.length,
                  onConfirmButtonClick: () => {
                    handleGenerateForecast(formValues)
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
          ) : null}
        </CardActions>
      </Card>
      <SuccessGenerateForecastModal
        open={isSuccessGenerateForecastModalOpen}
        forecastCode={forecastCodeResponse}
        onClose={() => setIsSuccessGenerateForecastModalOpen(false)}
      />
      <AddPromotionDataModal
        open={isAddPromotionModalOpen}
        selectedForecastPeriod={forecastPeriod?.startPeriod}
        formDefaultValues={promotionDataToEdit?.value}
        onFormSubmit={handleAddPromotionData}
        onClose={() => setIsAddPromotionModalOpen(false)}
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

export default FormSection
