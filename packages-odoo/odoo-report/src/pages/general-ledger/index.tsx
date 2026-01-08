import React, { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import {
  Card,
  Breadcrumbs,
  Typography,
  Grid,
  FormControl,
  Button,
  IconButton,
  TextField,
  Autocomplete,
  Box
} from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers-pro'
import { AdapterDayjs } from '@mui/x-date-pickers-pro/AdapterDayjs'
import { LoadingButton } from '@mui/lab'
import { DateRangePicker } from '@mui/x-date-pickers-pro/DateRangePicker'
import { Sync, Download } from '@mui/icons-material'
import { useForm, Controller } from 'react-hook-form'
import {
  useReportGeneralLedger,
  useGetCompany,
  useGetJournal,
  useGetJournalGroup,
  useRefreshToken,
  useExportGeneralLedger
} from 'src/hooks'
import { WrappedSingleInputDateRangeField } from 'src/components'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext, Event, Close, KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material'
import Link from 'next/link'
import dayjs from 'dayjs'
import { toInteger, get, uniqBy } from 'lodash'
import { IListResponseDDLJournalGroup, dataResponseCompany, dataResponseJournal } from 'src/types'
import moment from 'moment'
import { refreshToken } from 'src/utils'
import { utilActions } from '../../../../odoo-utils/src/index'

interface IForm {
  etaDate: any
  period: string | number
  year: number | string
  dateFrom: string
  dateTo: string
  journalGroupId: number[]
  companyId: number[]
  journalId: number[]
}

const breadcrumbs = [
  <Link key='1' passHref href='/report/general-ledger' color='error'>
    <Typography fontWeight='600'>Report General Ledger</Typography>
  </Link>
]

const MainPage: FC<{}> = () => {
  const mutationToken = useRefreshToken()
  const dispatch = useAppDispatch()
  const mutation = useReportGeneralLedger()
  const mutationDdl = useGetJournalGroup()
  const mutationExport = useExportGeneralLedger()

  const authRedux = useAppSelector(state => state.auth?.data)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [dataTable, setDataTable] = useState<any>([])
  const [ddlJournalGroup, setDDLJournalGroup] = useState<any>([])
  const [companyIdList, setCompanyIdList] = useState<number[]>([])
  const [dateFrom, setDateFrom] = useState<string>('')
  const [dateTo, setDateTo] = useState<string>('')
  const [periodName, setPeriodName] = useState<string>('')
  const [year, setYear] = useState<number>(0)
  const [journalGroupId, setJournalGroupId] = useState<number[]>([])
  const [journalId, setJournalId] = useState<number[]>([])
  const [isExportReport, setIsExportReport] = useState<boolean>(false)
  const [loadingOptions, setLoadingOptions] = useState<boolean>(false)
  const [allYear, setAllYear] = useState<number[]>([])
  const [isAdvanceSearch, setIsAdvanceSearch] = useState<boolean>(true)
  const [isError, setIsError] = useState<boolean>(false)
  const [showProgressBars, setShowProgressBars] = useState<boolean>(false)

  const { data: dataDdl } = useGetCompany({
    pageSize: 100,
    page: 0
  })

  const { data: dataDdlJournal } = useGetJournal({})

  const {
    control,
    handleSubmit,
    setValue,
    register,
    watch,
    reset,
    formState: { errors }
  } = useForm<IForm>({
    defaultValues: {
      etaDate: [null, null],
      period: '',
      year: '',
      dateFrom: '',
      dateTo: '',
      companyId: [],
      journalGroupId: [],
      journalId: []
    }
  })

  const watchAllField = watch()

  const handleGenerate = useCallback(
    (data: IForm) => {
      try {
        setShowProgressBars(true)
        const payload = {
          dateFrom: data.etaDate[0] !== null ? dayjs(data.etaDate[0]).format('YYYY-MM-DD') : data.dateFrom,
          dateTo: data.etaDate[1] !== null ? dayjs(data.etaDate[1]).format('YYYY-MM-DD') : data.dateTo,
          companyId: companyIdList,
          region: [],
          brand: [],
          outlet: [],
          journalGroupId: data.journalGroupId,
          journalId: data.journalId
        }
        setDateFrom(data.etaDate[0] !== null ? dayjs(data.etaDate[0]).format('YYYY-MM-DD') : data.dateFrom)
        setDateTo(data.etaDate[1] !== null ? dayjs(data.etaDate[1]).format('YYYY-MM-DD') : data.dateTo)
        setJournalGroupId(data.journalGroupId)
        setJournalId(data.journalId)
        mutation.mutate(payload, {
          onSuccess: (data: any) => {
            setShowProgressBars(false)
            setIsAdvanceSearch(false)
            reset()
            const headerData = uniqBy(data.data, 'account_type')
            const headerDataMapping = headerData.map((value: any) => {
              return {
                id: value.account_type,
                account_type: value.account_type,
                headerId: null
              }
            })
            const subRowsMapping = data.data.map((value: any) => {
              return {
                ...value,
                headerId: value.account_type
              }
            })
            setDataTable([...headerDataMapping, ...subRowsMapping])
          },
          onError(error: any) {
            console.log(error)
            setIsError(true)
            setShowProgressBars(false)
            if (error.message.includes('Cannot destructure property')) {
              dispatch(
                utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Please Fill Custom Date Correctly'
                })
              )
            }
          }
        })
      } catch (err) {
        console.error(err)
        setIsError(true)
        setShowProgressBars(false)
      }
    },
    [companyIdList, dispatch, mutation, reset]
  )

  const onExportFile = useCallback(() => {
    setIsExportReport(true)

    const payload = {
      dateFrom: dateFrom,
      dateTo: dateTo,
      companyId: companyIdList,
      region: [],
      brand: [],
      outlet: [],
      journalGroupId: journalGroupId,
      journalId: journalId,
      companyName: dataDdl?.data
        .filter((value: dataResponseCompany) => {
          return companyIdList.includes(value.id_odoo_company)
        })
        .map((value: dataResponseCompany) => {
          return value.name
        })
        .join(','),
      period: periodName,
      year: year,
      regionCode: [],
      brandCode: [],
      outletCode: [],
      journalGroupName: ddlJournalGroup
        .filter((value: IListResponseDDLJournalGroup) => {
          return journalGroupId.includes(value.id)
        })
        .map((value: IListResponseDDLJournalGroup) => value.name),
      journalName: dataDdlJournal?.data
        .filter((value: dataResponseJournal) => journalId.includes(value.id))
        .map((value: dataResponseJournal) => value.name)
    }
    mutationExport.mutate(payload, {
      onSuccess(response: any) {
        if (response) {
          const fileName = 'Report_General_Ledger.xlsx'
          const url = window.URL.createObjectURL(new Blob([response?.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Export Report General Ledger'
            })
          )
          setIsExportReport(false)
        } else {
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Error Export'
            })
          )
          setIsExportReport(false)
        }
      },
      onError(err: any) {
        console.log(err)
      }
    })
  }, [
    dataDdl?.data,
    dateFrom,
    dateTo,
    companyIdList,
    journalGroupId,
    journalId,
    periodName,
    year,
    ddlJournalGroup,
    dataDdlJournal?.data,
    mutationExport,
    dispatch
  ])

  const period = useMemo(() => {
    return [
      'All',
      'Q1',
      'Q2',
      'Q3',
      'Q4',
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ]
  }, [])

  const handlePeriod = useCallback(
    (period: string | number, year: string | number) => {
      if (year !== '' && period !== '') {
        if (period === 'All') {
          setValue('dateFrom', `${toInteger(year)}-01-01`)
          setValue('dateTo', `${toInteger(year)}-12-31`)
        } else if (period === 'Q1') {
          setValue('dateFrom', `${toInteger(year)}-01-01`)
          setValue('dateTo', `${toInteger(year)}-03-31`)
        } else if (period === 'Q2') {
          setValue('dateFrom', `${toInteger(year)}-04-01`)
          setValue('dateTo', `${toInteger(year)}-06-30`)
        } else if (period === 'Q3') {
          setValue('dateFrom', `${toInteger(year)}-05-01`)
          setValue('dateTo', `${toInteger(year)}-09-30`)
        } else if (period === 'Q4') {
          setValue('dateFrom', `${toInteger(year)}-10-01`)
          setValue('dateTo', `${toInteger(year)}-12-31`)
        } else {
          setValue('dateFrom', `${toInteger(year)}-${toInteger(period) > 9 ? period : `0${period}`}-01`)
          setValue(
            'dateTo',
            `${toInteger(year)}-${toInteger(period) > 9 ? period : `0${period}`}-${
              [1, 3, 5, 7, 8, 10, 12].includes(toInteger(period))
                ? '31'
                : [4, 6, 9, 11].includes(toInteger(period))
                ? '30'
                : toInteger(period) === 2 && toInteger(year) % 4 === 0
                ? '29'
                : '28'
            }`
          )
        }
      }
      setValue('etaDate', [null, null])
      setValue('period', period)
    },
    [setValue]
  )

  const handleYear = useCallback(
    (period: string | number, year: string | number) => {
      if (period !== '' && year !== 0) {
        if (period === 'All') {
          setValue('dateFrom', `${year}-01-01`)
          setValue('dateTo', `${year}-12-31`)
        } else if (period === 'Q1') {
          setValue('dateFrom', `${year}-01-01`)
          setValue('dateTo', `${year}-03-31`)
        } else if (period === 'Q2') {
          setValue('dateFrom', `${year}-04-01`)
          setValue('dateTo', `${year}-06-30`)
        } else if (period === 'Q3') {
          setValue('dateFrom', `${year}-05-01`)
          setValue('dateTo', `${year}-09-30`)
        } else if (period === 'Q4') {
          setValue('dateFrom', `${year}-10-01`)
          setValue('dateTo', `${year}-12-31`)
        } else {
          setValue('dateFrom', `${year}-${toInteger(period) > 9 ? period : `0${period}`}-01`)
          setValue(
            'dateTo',
            `${year}-${toInteger(period) > 9 ? period : `0${period}`}-${
              [1, 3, 5, 7, 8, 10, 12].includes(toInteger(period))
                ? '31'
                : [4, 6, 9, 11].includes(toInteger(period))
                ? '30'
                : toInteger(period) === 2 && toInteger(year) % 4 === 0
                ? '29'
                : '28'
            }`
          )
        }
      }
      setValue('etaDate', [null, null])
      setValue('period', period)
      setValue('year', year)
    },
    [setValue]
  )

  const renderToolbar = useCallback(() => {
    return !isAdvanceSearch ? (
      <Box display='flex'>
        <Button
          sx={{
            ml: 5,
            mt: 3,
            backgroundColor: '#b95b8c',
            color: '#fff',
            ':hover': { backgroundColor: '#a02866' }
          }}
          type='button'
          onClick={() => {
            setIsAdvanceSearch(true)
            setCompanyIdList([])
          }}
          color='inherit'
          variant='contained'
        >
          Advance Search
        </Button>
        {isExportReport ? (
          <LoadingButton loading loadingPosition='start' sx={{ ml: 5, mt: 3 }} startIcon={<Sync />} variant='contained'>
            Export Report
          </LoadingButton>
        ) : (
          <Button
            startIcon={<Download />}
            sx={{
              ml: 5,
              backgroundColor: '#b95b8c',
              color: '#fff',
              ':hover': { backgroundColor: '#a02866' },
              mt: 3
            }}
            onClick={onExportFile}
            color='inherit'
            variant='contained'
          >
            Export Report
          </Button>
        )}
      </Box>
    ) : null
  }, [isAdvanceSearch, isExportReport, onExportFile])

  useEffect(() => {
    try {
      setLoadingOptions(true)
      mutationDdl.mutate(companyIdList, {
        onSuccess(data) {
          setDDLJournalGroup(data.data)
          setLoadingOptions(false)
        },
        onError(err) {
          console.log(err)
          setLoadingOptions(false)
        }
      })
    } catch (err) {
      console.log(err)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyIdList])

  useEffect(() => {
    const currentYear = moment().year()
    let arrayYear = []

    for (let index = 2000; index <= currentYear; index++) {
      arrayYear.push(index)
    }
    setAllYear(arrayYear)
  }, [])

  useEffect(() => {
    if (watchAllField.journalGroupId.length) {
      ddlJournalGroup.map((value: IListResponseDDLJournalGroup) => {
        if (watchAllField.journalGroupId.includes(value.id)) {
          setValue('journalId', value.excluded_journal_ids)
        }
      })
    }
  }, [ddlJournalGroup, setValue, watchAllField.journalGroupId])

  useEffect(() => {
    if (watchAllField.etaDate[0] !== null && watchAllField.etaDate[1] !== null) {
      setValue('period', '')
      setValue('year', '')
      setYear(0)
      setPeriodName('')
    }
  }, [setValue, watchAllField.etaDate])

  useEffect(() => {
    if (dataTable) {
      refreshToken(mutationToken, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataTable])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <form onSubmit={handleSubmit(handleGenerate)}>
            <Grid container spacing={3} sx={{ paddingInline: 5 }}>
              <Grid item xs={12}>
                <Typography variant='body1' fontSize={20} fontWeight={600}>
                  General Ledger
                </Typography>
              </Grid>

              {isAdvanceSearch ? (
                <>
                  <Grid item xs={12} md={6}>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <Controller
                        control={control}
                        name='etaDate'
                        render={({ field }) => (
                          <DateRangePicker
                            {...field}
                            format='DD MMM YYYY'
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            slots={{ field: WrappedSingleInputDateRangeField }}
                            slotProps={{
                              textField: {
                                InputProps: {
                                  endAdornment: (
                                    <>
                                      {watch().etaDate[0] && watch().etaDate[1] && (
                                        <IconButton
                                          onClick={e => {
                                            e.stopPropagation()
                                            setValue('etaDate', [null, null])
                                          }}
                                        >
                                          <Close sx={{ color: '#9A9BA7' }} />
                                        </IconButton>
                                      )}
                                      <Event sx={{ color: '#9A9BA7' }} />
                                    </>
                                  )
                                },

                                error:
                                  (get(errors, 'year.message', '') === '' &&
                                    get(errors, 'period.message', '') === '') ||
                                  (watch().year !== '' && watch().period !== '') ||
                                  (watch().etaDate[0] !== null && watch().etaDate[1] !== null)
                                    ? false
                                    : true,
                                helperText:
                                  (get(errors, 'year.message', '') === '' &&
                                    get(errors, 'period.message', '') === '') ||
                                  (watch().year !== '' && watch().period !== '') ||
                                  (watch().etaDate[0] !== null && watch().etaDate[1] !== null)
                                    ? ''
                                    : 'please fill custom date or period-year filter',
                                fullWidth: true,
                                label: 'Custom Date',
                                InputLabelProps: { color: 'secondary', shrink: true },
                                onMouseDown: e => e.preventDefault(),
                                onBeforeInput: e => e.preventDefault()
                              }
                            }}
                          />
                        )}
                      />
                    </LocalizationProvider>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        value={
                          ['All', 'Q1', 'Q2', 'Q3', 'Q4'].includes(watchAllField.period.toString())
                            ? {
                                label: period.filter((value: any) => {
                                  return value === watchAllField.period.toString()
                                })[0],
                                value: watchAllField.period
                              }
                            : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].includes(toInteger(watchAllField.period))
                            ? {
                                label: period.filter((value: any, index: number) => {
                                  return index === toInteger(watchAllField.period) + 4
                                })[0],
                                value: toInteger(watchAllField.period)
                              }
                            : null
                        }
                        getOptionLabel={option => option.label}
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        options={period.map((value: string, index: number) => {
                          if (index > 4) {
                            return {
                              value: index - 4,
                              label: value
                            }
                          } else {
                            return {
                              value: value,
                              label: value
                            }
                          }
                        })}
                        onChange={(_: any, value: any) => {
                          handlePeriod(value?.value ? value?.value : '', watch().year)
                          setPeriodName(value?.label ? value?.label : '')
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Period'
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            {...register('period', {
                              required:
                                watch().etaDate[0] === null && watch().etaDate[1] === null && watch().period === ''
                                  ? 'please fill custom date or period-year filter'
                                  : ''
                            })}
                            error={
                              get(errors, 'period.message', '') === '' ||
                              (watch().etaDate[0] !== null && watch().etaDate[1] !== null) ||
                              (watch().year !== '' && watch().period !== '')
                                ? false
                                : true
                            }
                            helperText={
                              (watch().etaDate[0] !== null && watch().etaDate[1] !== null) ||
                              (watch().period !== '' && watch().year !== '')
                                ? ''
                                : get(errors, 'period.message', undefined)
                            }
                            InputLabelProps={{ color: 'secondary', shrink: true }}
                            className='form-control'
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        getOptionLabel={option => option.label}
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        options={allYear.map((value: any) => {
                          return {
                            label: value.toString(),
                            value: value
                          }
                        })}
                        value={
                          allYear.includes(toInteger(watchAllField.year))
                            ? { label: watchAllField.year.toString(), value: toInteger(watchAllField.year) }
                            : null
                        }
                        onChange={(_: any, value: any) => {
                          handleYear(watch().period, value?.value ? value?.value : '')
                          setYear(value?.label ? toInteger(value?.label) : 0)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            InputLabelProps={{ color: 'secondary', shrink: true }}
                            label='Year'
                            className='form-control'
                            {...register('year', {
                              required:
                                watch().etaDate[0] === null && watch().etaDate[1] === null && watch().year === ''
                                  ? 'please fill custom date or period-year filter'
                                  : ''
                            })}
                            error={
                              get(errors, 'year.message', '') === '' ||
                              (watch().etaDate[0] !== null && watch().etaDate[1] !== null) ||
                              (watch().period !== '' && watch().year !== '')
                                ? false
                                : true
                            }
                            helperText={
                              (watch().etaDate[0] !== null && watch().etaDate[1] !== null) ||
                              (watch().period !== '' && watch().year !== '')
                                ? ''
                                : get(errors, 'year.message', undefined)
                            }
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        autoHighlight
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        getOptionLabel={option => option.label}
                        disabled={companyIdList.length >= 2}
                        value={
                          watchAllField.journalGroupId.length && ddlJournalGroup.length
                            ? ddlJournalGroup
                                .filter((value: IListResponseDDLJournalGroup) =>
                                  watchAllField.journalGroupId.includes(value.id)
                                )
                                .map((value: any) => {
                                  return {
                                    label: value.name,
                                    value: value.id
                                  }
                                })[0]
                            : null
                        }
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        noOptionsText={
                          loadingOptions && companyIdList.length
                            ? 'options still on fetching ... please wait'
                            : !companyIdList.length
                            ? 'please select company first'
                            : 'no options'
                        }
                        options={
                          ddlJournalGroup.length
                            ? ddlJournalGroup.map((value: IListResponseDDLJournalGroup) => {
                                return {
                                  label: value.name,
                                  value: value.id
                                }
                              })
                            : []
                        }
                        onChange={(_: any, value: any) => {
                          if (value === null) {
                            setValue('journalId', [])
                            setValue('journalGroupId', [])
                          } else {
                            setValue('journalGroupId', value?.value ? [value?.value] : [])
                          }
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            InputLabelProps={{ color: 'secondary', shrink: true }}
                            label='Journal Group'
                            className='form-control'
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        multiple
                        autoHighlight
                        disabled={watchAllField.journalGroupId.length || companyIdList.length >= 2 ? true : false}
                        ListboxProps={{ style: { maxHeight: '10rem' } }}
                        value={
                          watchAllField.journalId.length
                            ? dataDdlJournal?.data
                                .filter(
                                  (value: dataResponseJournal) =>
                                    watchAllField.journalId.includes(value.id_odoo_account_journal) &&
                                    companyIdList.includes(value.company_id)
                                )
                                .map((value: dataResponseJournal) => {
                                  return {
                                    label: value.name,
                                    value: value.id_odoo_account_journal
                                  }
                                })
                            : []
                        }
                        getOptionLabel={option => option.label}
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        options={
                          dataDdlJournal && companyIdList.length
                            ? dataDdlJournal?.data
                                .filter((value: dataResponseJournal) => companyIdList.includes(value.company_id))
                                .map((value: dataResponseJournal) => {
                                  return {
                                    label: value.name,
                                    value: value.id_odoo_account_journal
                                  }
                                })
                            : []
                        }
                        noOptionsText={!companyIdList.length ? 'please select company first' : 'no options'}
                        onChange={(_: any, value: any) => {
                          setValue(
                            'journalId',
                            value.length
                              ? value.map((value: any) => {
                                  return value.value
                                })
                              : []
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            InputLabelProps={{ color: 'secondary', shrink: true }}
                            label='Journal'
                            className='form-control'
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid item xs={12}>
                    <FormControl variant='standard' fullWidth>
                      <Autocomplete
                        multiple
                        autoHighlight
                        getOptionLabel={option => option.label}
                        filterOptions={(options, state) => {
                          const displayOptions = options.filter(option =>
                            option.label.toLowerCase().trim().includes(state.inputValue.toLowerCase().trim())
                          )
                          return displayOptions
                        }}
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        ListboxProps={{ style: { maxHeight: '12rem' } }}
                        options={
                          dataDdl
                            ? dataDdl?.data.map((value: dataResponseCompany) => {
                                return {
                                  label: value.name,
                                  value: value.id_odoo_company
                                }
                              })
                            : []
                        }
                        onChange={(_: any, value: any) => {
                          setValue(
                            'companyId',
                            value.length
                              ? value.map((value: any) => {
                                  return value.value
                                })
                              : []
                          )
                          setValue('journalId', [])
                          setValue('journalGroupId', [])
                          setCompanyIdList(
                            value.length
                              ? value.map((value: any) => {
                                  return value.value
                                })
                              : []
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            sx={{
                              '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                  borderColor: '#b95b8c'
                                }
                              }
                            }}
                            {...register('companyId', {
                              required: companyIdList.length ? '' : 'this is required'
                            })}
                            error={get(errors, 'companyId.message', '') === '' || companyIdList.length ? false : true}
                            helperText={companyIdList.length ? '' : get(errors, 'companyId.message', undefined)}
                            InputLabelProps={{ color: 'secondary', shrink: true }}
                            label='Company'
                            className='form-control'
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                </>
              ) : null}

              <Grid item xs={12} display={'flex'}>
                {isAdvanceSearch ? (
                  <Button
                    sx={{
                      mt: 3,
                      backgroundColor: '#b95b8c',
                      color: '#fff',
                      ':hover': { backgroundColor: '#a02866' }
                    }}
                    type='submit'
                    color='inherit'
                    variant='contained'
                  >
                    Generate
                  </Button>
                ) : null}
              </Grid>
            </Grid>

            <MaterialReactTable
              columns={columns()}
              data={!isAdvanceSearch ? dataTable.filter((value: any) => !value.headerId) : []} //data is undefined on first render
              initialState={{ density: 'compact' }}
              enablePagination={false}
              enableSorting={false}
              enableGlobalFilter={false}
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableStickyHeader
              enableStickyFooter
              enableExpandAll={false} //hide expand all double arrow in column header
              enableExpanding={true}
              getSubRows={row => dataTable.filter((value: any) => value.headerId === row.id)}
              muiLinearProgressProps={({}) => ({
                color: 'inherit',
                sx: { color: '#b95b8c !important' }
              })}
              muiTableBodyRowProps={({ row }) => ({
                onClick: () => {
                  row.toggleExpanded(!row.getIsExpanded())
                },
                sx: {
                  backgroundColor: '#FFFFFF'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
              renderTopToolbarCustomActions={renderToolbar}
              onPaginationChange={setPagination}
              positionToolbarAlertBanner='bottom'
              state={{
                pagination,
                showProgressBars
              }}
              muiToolbarAlertBannerProps={
                isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              muiTableContainerProps={{ sx: { maxHeight: '700px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
              displayColumnDefOptions={{
                'mrt-row-expand': {
                  Cell: ({ row }) => {
                    if (toInteger(row.getValue('account')) !== 0) {
                      return false
                    } else if (row.getIsExpanded()) {
                      return <KeyboardArrowUp sx={{ cursor: 'pointer' }} onClick={() => row.toggleExpanded(false)} />
                    } else if (!row.getIsExpanded()) {
                      return <KeyboardArrowDown sx={{ cursor: 'pointer' }} onClick={() => row.toggleExpanded(true)} />
                    }
                  }
                }
              }}
            />
          </form>
        </Card>
      </>
    )
  }, [
    handleSubmit,
    handleGenerate,
    isAdvanceSearch,
    control,
    watchAllField.period,
    watchAllField.year,
    watchAllField.journalGroupId,
    watchAllField.journalId,
    period,
    allYear,
    companyIdList,
    ddlJournalGroup,
    loadingOptions,
    dataDdlJournal,
    dataDdl,
    dataTable,
    renderToolbar,
    pagination,
    showProgressBars,
    isError,
    watch,
    errors,
    setValue,
    handlePeriod,
    register,
    handleYear
  ])

  return RenderMain
}

export default MainPage
