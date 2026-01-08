import React, { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import {
  Card,
  CardHeader,
  Grid,
  FormControl,
  TextField,
  IconButton,
  Autocomplete,
  Box,
  Typography
} from '@mui/material'
import { Theme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { useKeenSlider, KeenSliderPlugin } from 'keen-slider/react.es'
import { Close } from '@mui/icons-material'
import * as odooAuth from '../../../odoo-auth/src/index'
import moment from 'moment'
import { CardHeaderTop } from 'src/components'
import ReactApexcharts from 'odoo/src/core/components/react-apexcharts'
import { useGetListPO, useGetListSO, useGetListTransactionType, useRefreshToken } from 'src/hooks'
import { baseResponseType, IListData, totalData } from 'src/types'

const MainPage: FC<{}> = () => {
  const dispatch = useAppDispatch()
  const mutation = useRefreshToken()
  const hidden = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'))

  const authRedux = useAppSelector(state => state.auth?.data)

  const [startDate, setStartDate] = useState<string>(moment().format('YYYY-MM-DD'))
  const [endDate, setEndDate] = useState<string>(moment().format('YYYY-MM-DD'))
  const [typeDate, setTypeDate] = useState<string | null>('Today')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 9
  })
  const [detailType, setDetailType] = useState<string>('')
  const [dataDetailType, setDataDetailType] = useState<number[]>([])
  const [detailSource, setDetailSource] = useState<string>('')
  const [isTransactionAll, setIsTransactionAll] = useState<boolean>(true)
  const [tempDataTransactionType, setTempDataTransactionType] = useState<baseResponseType>()
  const [tempDataTransactionPO, setTempDataTransactionPO] = useState<baseResponseType>()
  const [tempDataTransactionSO, setTempDataTransactionSO] = useState<baseResponseType>()
  const [allData, setAllData] = useState<IListData[]>([])
  const [totalData, setTotalData] = useState<totalData>({})
  const [filteredData, setFilteredData] = useState<IListData[]>([])
  const [windowResize, setWindowResize] = useState<any>([])

  const paramsDate = (typeParamsDate: string) => {
    return startDate !== '' && endDate !== '' ? typeParamsDate : undefined
  }

  const dataTableType = useGetListTransactionType({
    dateFrom: paramsDate(startDate),
    dateTo: paramsDate(endDate),
    isFetch: typeDate || (startDate && endDate) ? true : false
  })

  const { data: dataTransactionType, isLoading, isError, isFetching } = dataTableType

  const dataTablePO = useGetListPO({
    dateFrom: paramsDate(startDate),
    dateTo: paramsDate(endDate),
    isFetch: typeDate || (startDate && endDate) ? true : false
  })

  const { data: dataTransactionPO, isLoading: POLoading, isError: POError, isFetching: POFetching } = dataTablePO

  const dataTableSO = useGetListSO({
    dateFrom: paramsDate(startDate),
    dateTo: paramsDate(endDate),
    isFetch: typeDate || (startDate && endDate) ? true : false
  })

  const { data: dataTransactionSO, isLoading: SOLoading, isError: SOError, isFetching: SOFetching } = dataTableSO

  const WheelControls: KeenSliderPlugin = slider => {
    let touchTimeout: ReturnType<typeof setTimeout>
    let position: {
      x: number
      y: number
    }
    let wheelActive: boolean

    function dispatch(e: WheelEvent, name: string) {
      position.x -= e.deltaX
      position.y -= e.deltaY
      slider.container.dispatchEvent(
        new CustomEvent(name, {
          detail: {
            x: position.x,
            y: position.y
          }
        })
      )
    }

    function wheelStart(e: WheelEvent) {
      position = {
        x: e.pageX,
        y: e.pageY
      }
      dispatch(e, 'ksDragStart')
    }

    function wheel(e: WheelEvent) {
      dispatch(e, 'ksDrag')
    }

    function wheelEnd(e: WheelEvent) {
      dispatch(e, 'ksDragEnd')
    }

    function eventWheel(e: WheelEvent) {
      e.preventDefault()
      if (!wheelActive) {
        wheelStart(e)
        wheelActive = true
      }
      wheel(e)
      clearTimeout(touchTimeout)
      touchTimeout = setTimeout(() => {
        wheelActive = false
        wheelEnd(e)
      }, 50)
    }

    slider.on('created', () => {
      slider.container.addEventListener('wheel', eventWheel, {
        passive: false
      })
    })
  }

  const [sliderRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: false,
      rubberband: false,
      vertical: true
    },
    [WheelControls]
  )

  const refreshToken = useCallback(() => {
    mutation.mutate(authRedux.refresh_token, {
      onSuccess: (data: any) => {
        if (data) {
          dispatch(odooAuth.CoreAuthActions.updateToken(data.access_token))
        }
      },
      onError: (err: any) => {
        console.log(err)
      }
    })
  }, [authRedux.refresh_token, dispatch, mutation])

  const options = useCallback(
    (type: string) => {
      return {
        chart: {
          id: 'basic-bar',
          stacked: true,
          events: {
            click: (event: any, chartContext: any, config: any) => {
              if (config.globals.labels[config.dataPointIndex] && config.globals.seriesLog) {
                const data = config.globals.seriesLog[0]
                const data1 = config.globals.seriesLog[1]
                const dataDetail = [data[config.dataPointIndex], data1[config.dataPointIndex]]
                const type = config.globals.labels[config.dataPointIndex]
                setDataDetailType(dataDetail)
                setDetailType(type)
                setDetailSource('')
                setIsTransactionAll(false)
              }
            }
          }
        },
        noData: {
          text: 'No records to display'
        },
        dataLabels: {
          enabled: false
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth:
              type === 'transactionType' && tempDataTransactionType?.data1?.length === 1
                ? '20%'
                : tempDataTransactionType?.data1 &&
                  type === 'transactionType' &&
                  tempDataTransactionType?.data1?.length <= 3
                ? '30%'
                : type === 'transactionType'
                ? '70%'
                : '50%'
          }
        },
        xaxis: {
          categories:
            type === 'transactionType' && tempDataTransactionType
              ? tempDataTransactionType?.data1.map((value: any) => {
                  return value.name_trx
                })
              : type === 'purchaseOrder' && tempDataTransactionPO
              ? tempDataTransactionPO?.data1.map((value: any) => {
                  return value.name_trx
                })
              : type === 'salesOrder' && tempDataTransactionSO
              ? tempDataTransactionSO?.data1.map((value: any) => {
                  return value.name_trx
                })
              : [],
          labels: {
            style: {
              fontSize:
                type === 'transactionType' && tempDataTransactionType?.data1?.length === 1
                  ? '14px'
                  : type === 'transactionType' &&
                    tempDataTransactionType?.data1 &&
                    tempDataTransactionType?.data1?.length <= 3
                  ? '12px'
                  : '10px' // Customize the font size here
            }
          }
        },
        colors: ['#2D8BBA', '#FF5757']
      }
    },
    [tempDataTransactionPO, tempDataTransactionSO, tempDataTransactionType]
  )

  const series = useCallback(
    (type: string) => {
      return [
        {
          name: 'Sync',
          data:
            type === 'transactionType' && tempDataTransactionType
              ? tempDataTransactionType?.data1.map((value: any) => {
                  return value.send
                })
              : type === 'purchaseOrder' && tempDataTransactionPO
              ? tempDataTransactionPO?.data1.map((value: any) => {
                  return value.send
                })
              : type === 'salesOrder' && tempDataTransactionSO
              ? tempDataTransactionSO?.data1.map((value: any) => {
                  return value.send
                })
              : []
        },
        {
          name: 'Not-Sync',
          data:
            type === 'transactionType' && tempDataTransactionType
              ? tempDataTransactionType?.data1.map((value: any) => {
                  return value.not_send
                })
              : type === 'purchaseOrder' && tempDataTransactionPO
              ? tempDataTransactionPO?.data1.map((value: any) => {
                  return value.not_send
                })
              : type === 'salesOrder' && tempDataTransactionSO
              ? tempDataTransactionSO?.data1.map((value: any) => {
                  return value.not_send
                })
              : []
        }
      ]
    },
    [tempDataTransactionPO, tempDataTransactionSO, tempDataTransactionType]
  )

  const options4 = useMemo(() => {
    return {
      tooltip: {
        y: {
          formatter: (valueChart: any, config: any) => {
            return `<div class="custom-tooltip">
          <div>Percentage: ${parseFloat(config.globals.seriesPercent[config.dataPointIndex]).toFixed(2)}%</div>
          <div>Value: ${valueChart}</div>
        </div>` // Format the tooltip value to include the percentage symbol
          },
          title: {
            formatter: () => {
              return ''
            }
          }
        },
        z: {
          formatter: (value: any) => {
            return `${value}%` // Format the tooltip value to include the percentage symbol
          }
        }
      },
      noData: {
        text: 'No records to display',
        offsetY: -60
      },
      dataLabels: {
        enabled: false
      },
      chart: {
        id: 'half-donut'
      },
      labels: ['Sync', 'Not Sync'],
      chartOptions: {
        labels: ['Sync', 'Not Sync']
      },
      grid: {
        padding: {
          bottom: -60
        }
      },
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 90,
          customScale: 0.7,
          offsetY: -30
        }
      },
      legend: {
        show: totalData?.total ? true : false,
        offsetY: -70
      },
      colors: ['#2D8BBA', '#FF5757'],
      responsive: [
        {
          breakpoint: 10000,
          options: {
            legend: {
              position: 'bottom'
            }
          }
        }
      ]
    }
  }, [totalData?.total])

  useEffect(() => {
    if (dataTransactionType?.code === 200 && dataTransactionPO?.code === 200 && dataTransactionSO?.code === 200) {
      setTempDataTransactionType(dataTransactionType)
      setTempDataTransactionPO(dataTransactionPO)
      setTempDataTransactionSO(dataTransactionSO)
      setAllData([...dataTransactionType?.data1, ...dataTransactionPO?.data1, ...dataTransactionSO?.data1])
      setTotalData({
        total:
          dataTransactionType?.data2[0]?.total &&
          dataTransactionPO?.data2[0]?.total &&
          dataTransactionSO?.data2[0]?.total
            ? dataTransactionType?.data2[0]?.total +
              dataTransactionPO?.data2[0]?.total +
              dataTransactionSO?.data2[0]?.total
            : dataTransactionType?.data2[0]?.total && dataTransactionPO?.data2[0]?.total
            ? dataTransactionType?.data2[0]?.total + dataTransactionPO?.data2[0]?.total
            : dataTransactionType?.data2[0]?.total && dataTransactionSO?.data2[0]?.total
            ? dataTransactionType?.data2[0]?.total + dataTransactionSO?.data2[0]?.total
            : dataTransactionPO?.data2[0]?.total && dataTransactionSO?.data2[0]?.total
            ? dataTransactionPO?.data2[0]?.total + dataTransactionSO?.data2[0]?.total
            : dataTransactionType?.data2[0]?.total
            ? dataTransactionType?.data2[0]?.total
            : dataTransactionPO?.data2[0]?.total
            ? dataTransactionPO?.data2[0]?.total
            : dataTransactionSO?.data2[0]?.total,
        send:
          dataTransactionType?.data2[0]?.send && dataTransactionPO?.data2[0]?.send && dataTransactionSO?.data2[0]?.send
            ? dataTransactionType?.data2[0]?.send +
              dataTransactionPO?.data2[0]?.send +
              dataTransactionSO?.data2[0]?.send
            : dataTransactionType?.data2[0]?.send && dataTransactionPO?.data2[0]?.send
            ? dataTransactionType?.data2[0]?.send + dataTransactionPO?.data2[0]?.send
            : dataTransactionType?.data2[0]?.send && dataTransactionSO?.data2[0]?.send
            ? dataTransactionType?.data2[0]?.send + dataTransactionSO?.data2[0]?.send
            : dataTransactionPO?.data2[0]?.send && dataTransactionSO?.data2[0]?.send
            ? dataTransactionPO?.data2[0]?.send + dataTransactionSO?.data2[0]?.send
            : dataTransactionType?.data2[0]?.send
            ? dataTransactionType?.data2[0]?.send
            : dataTransactionPO?.data2[0]?.send
            ? dataTransactionPO?.data2[0]?.send
            : dataTransactionSO?.data2[0]?.send,
        notSend:
          dataTransactionType?.data2[0]?.not_send &&
          dataTransactionPO?.data2[0]?.not_send &&
          dataTransactionSO?.data2[0]?.not_send
            ? dataTransactionType?.data2[0]?.not_send +
              dataTransactionPO?.data2[0]?.not_send +
              dataTransactionSO?.data2[0]?.not_send
            : dataTransactionType?.data2[0]?.not_send && dataTransactionPO?.data2[0]?.not_send
            ? dataTransactionType?.data2[0]?.not_send + dataTransactionPO?.data2[0]?.not_send
            : dataTransactionType?.data2[0]?.not_send && dataTransactionSO?.data2[0]?.not_send
            ? dataTransactionType?.data2[0]?.not_send + dataTransactionSO?.data2[0]?.not_send
            : dataTransactionPO?.data2[0]?.not_send && dataTransactionSO?.data2[0]?.not_send
            ? dataTransactionPO?.data2[0]?.not_send + dataTransactionSO?.data2[0]?.not_send
            : dataTransactionType?.data2[0]?.not_send
            ? dataTransactionType?.data2[0]?.not_send
            : dataTransactionPO?.data2[0]?.not_send
            ? dataTransactionPO?.data2[0]?.not_send
            : dataTransactionSO?.data2[0]?.not_send
      })
      refreshToken()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataTransactionPO, dataTransactionSO, dataTransactionType])

  useEffect(() => {
    if (allData.length && pagination.pageIndex === 0) {
      setFilteredData(
        allData.filter((value: any, index: number) => {
          if (
            index < pagination.pageIndex * pagination.pageSize + pagination.pageSize &&
            index >= pagination.pageIndex * (pagination.pageSize - 1)
          ) {
            return value
          }
        })
      )
    } else if (allData.length && pagination.pageIndex >= 0) {
      setFilteredData(
        allData.filter((value: any, index: number) => {
          if (
            index + 1 < pagination.pageIndex * pagination.pageSize + pagination.pageSize &&
            index > pagination.pageIndex * (pagination.pageSize - 1)
          ) {
            return value
          }
        })
      )
    }
  }, [allData, pagination.pageIndex, pagination.pageSize])

  useEffect(() => {
    window.addEventListener('resize', () => {
      setWindowResize([window.innerHeight, window.innerWidth])
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Grid container>
          <Grid item xs={12}>
            <Grid container spacing={3} sx={{ mb: 3 }} justifyContent={'flex-end'}>
              <Grid item xs={12} md={2}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date start'
                    label='Start Date'
                    type='date'
                    size='small'
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                          borderColor: '#b95b8c'
                        }
                      }
                    }}
                    value={startDate}
                    InputLabelProps={{ shrink: true, color: 'secondary' }}
                    InputProps={{
                      inputProps: { max: moment(endDate).format('YYYY-MM-DD') },
                      endAdornment: (
                        <IconButton
                          sx={{ minWidth: '0 !important', padding: '0 !important' }}
                          onClick={() => {
                            setStartDate('')
                            setTypeDate(null)
                          }}
                        >
                          <Close />
                        </IconButton>
                      )
                    }}
                    onChange={e => {
                      if (endDate !== '') {
                        setIsTransactionAll(true)
                        setDataDetailType([])
                        setDetailSource('')
                        setDetailType('')
                      }
                      setTypeDate(null)
                      setStartDate(e.target.value)
                    }}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date end'
                    label='End Date'
                    type='date'
                    size='small'
                    fullWidth
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '&.Mui-focused fieldset': {
                          borderColor: '#b95b8c'
                        }
                      }
                    }}
                    value={endDate}
                    InputLabelProps={{ shrink: true, color: 'secondary' }}
                    InputProps={{
                      inputProps: {
                        min: moment(startDate).format('YYYY-MM-DD')
                      },
                      endAdornment: (
                        <IconButton
                          sx={{ minWidth: '0 !important', padding: '0 !important' }}
                          onClick={() => {
                            setEndDate('')
                            setTypeDate(null)
                          }}
                        >
                          <Close />
                        </IconButton>
                      )
                    }}
                    onChange={e => {
                      if (startDate !== '') {
                        setIsTransactionAll(true)
                        setDataDetailType([])
                        setDetailSource('')
                        setDetailType('')
                      }
                      setTypeDate(null)
                      setEndDate(e.target.value)
                    }}
                  />
                </FormControl>
              </Grid>
              <Grid item xs={12} md={2} justifyContent={'flex-end'}>
                <FormControl size='small' fullWidth>
                  <Autocomplete
                    disablePortal
                    options={['Today', 'MTD', '1M', 'YTD', '1Y', 'All']}
                    id='select'
                    sx={{
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#b95b8c !important'
                      }
                    }}
                    value={typeDate !== '' ? typeDate : null}
                    onInputChange={(event: any, value: any) => {
                      if (value === '') {
                        setTypeDate('')
                        setIsTransactionAll(true)
                        setDataDetailType([])
                        setDetailSource('')
                        setDetailType('')
                      } else if (value === 'MTD') {
                        setStartDate(moment().startOf('month').format('YYYY-MM-DD'))
                        setEndDate(moment().format('YYYY-MM-DD'))
                      } else if (value === 'YTD') {
                        setStartDate(moment().startOf('year').format('YYYY-MM-DD'))
                        setEndDate(moment().format('YYYY-MM-DD'))
                      } else if (value === '1M') {
                        setStartDate(moment().subtract(1, 'M').format('YYYY-MM-DD'))
                        setEndDate(moment().format('YYYY-MM-DD'))
                      } else if (value === '1Y') {
                        setStartDate(moment().subtract(1, 'years').format('YYYY-MM-DD'))
                        setEndDate(moment().format('YYYY-MM-DD'))
                      } else if (value === 'Today') {
                        setStartDate(moment().format('YYYY-MM-DD'))
                        setEndDate(moment().format('YYYY-MM-DD'))
                      } else if (value === 'All') {
                        setStartDate('')
                        setEndDate('')
                      }
                      setTypeDate(value)
                      setIsTransactionAll(true)
                      setDataDetailType([])
                      setDetailSource('')
                      setDetailType('')
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Type'
                        placeholder='Type'
                        sx={{ color: '#b95b8c !important' }}
                        InputLabelProps={{ shrink: true, color: 'secondary' }}
                        size='small'
                      />
                    )}
                  />
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={4}>
            <CardHeaderTop
              data={{
                name: 'Transaction',
                value: dataDetailType.length
                  ? dataDetailType[0] + dataDetailType[1]
                  : totalData?.total
                  ? totalData?.total
                  : 0
              }}
              onClickAll={() => {
                setIsTransactionAll(true)
                setDataDetailType([])
                setDetailSource('')
                setDetailType('')
              }}
              isTransactionAll={isTransactionAll === false ? true : false}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CardHeaderTop
              data={{
                name: 'Sync',
                value: dataDetailType?.length ? dataDetailType[0] : totalData?.send ? totalData?.send : 0
              }}
              colorValue='#2D8BBA'
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CardHeaderTop
              data={{
                name: 'Not Sync',
                value: dataDetailType?.length ? dataDetailType[1] : totalData?.notSend ? totalData?.notSend : 0
              }}
              colorValue='#FF5757'
            />
          </Grid>
        </Grid>
        <div
          ref={sliderRef}
          className={windowResize[1] < 900 || hidden ? '' : 'keen-slider'}
          style={{ height: windowResize[1] < 900 || hidden ? '' : 600 }}
        >
          <div className={windowResize[1] < 900 || hidden ? '' : 'keen-slider__slide number-slide1'}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card sx={{ padding: 1 }}>
                  <CardHeader
                    title={'Transaction Journal'}
                    sx={{
                      '& .MuiCardHeader-title': {
                        fontSize: '16px !important',
                        marginBottom: '-8px'
                      }
                    }}
                  />
                  <ReactApexcharts
                    options={options('transactionType')}
                    series={series('transactionType')}
                    type='bar'
                    height={170}
                  />
                </Card>
              </Grid>

              <Grid item xs={12} md={4}>
                <Card sx={{ padding: 1 }}>
                  <CardHeader
                    title={'Purchase Order'}
                    sx={{
                      '& .MuiCardHeader-title': {
                        fontSize: '16px !important',
                        marginBottom: '-8px'
                      }
                    }}
                  />
                  <ReactApexcharts
                    options={options('purchaseOrder')}
                    series={series('purchaseOrder')}
                    type='bar'
                    height={150}
                  />
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ padding: 1, maxHeight: '232px' }}>
                  <CardHeader
                    title={detailType !== '' ? detailType : detailSource !== '' ? detailSource : 'All Transaction'}
                    sx={{
                      '& .MuiCardHeader-title': {
                        fontSize: '16px !important',
                        marginBottom: '-20px'
                      }
                    }}
                  />
                  {totalData?.total && totalData?.total > 0 ? (
                    <ReactApexcharts
                      options={options4}
                      series={
                        dataDetailType.length
                          ? dataDetailType
                          : totalData?.total
                          ? [totalData?.send ? totalData?.send : 0, totalData?.notSend ? totalData?.notSend : 0]
                          : []
                      }
                      type='donut'
                      height={300}
                    />
                  ) : (
                    <Box display={'flex'} justifyContent={'center'} alignItems={'center'} height={200}>
                      <Typography variant='body1'>No records to display</Typography>
                    </Box>
                  )}
                </Card>
              </Grid>
              <Grid item xs={12} md={4}>
                <Card sx={{ padding: 1 }}>
                  <CardHeader
                    title={'Sales Order'}
                    sx={{
                      '& .MuiCardHeader-title': {
                        fontSize: '16px !important',
                        marginBottom: '-8px'
                      }
                    }}
                  />
                  <ReactApexcharts
                    options={options('salesOrder')}
                    series={series('salesOrder')}
                    type='bar'
                    height={150}
                  />
                </Card>
              </Grid>
            </Grid>
          </div>
          <div
            className={windowResize[1] < 900 || hidden ? '' : 'keen-slider__slide number-slide2'}
            style={{ overflowY: windowResize[1] < 900 || hidden ? 'hidden' : 'scroll' }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card sx={{ padding: 1 }}>
                  <MaterialReactTable
                    columns={columns()}
                    data={filteredData.length ? filteredData : []} //data is undefined on first render
                    initialState={{ showColumnFilters: false, density: 'compact' }}
                    manualPagination
                    enableSorting={false}
                    enableHiding={false}
                    enableDensityToggle={false}
                    enableFullScreenToggle={false}
                    enableColumnFilters={false}
                    muiTablePaginationProps={{
                      rowsPerPageOptions: [9]
                    }}
                    onPaginationChange={setPagination}
                    rowCount={allData.length ?? 0}
                    enableStickyHeader
                    enableStickyFooter
                    muiLinearProgressProps={({}) => ({
                      color: 'inherit',
                      sx: { color: '#b95b8c !important' }
                    })}
                    renderTopToolbar={
                      <CardHeader
                        title={'All Transaction'}
                        sx={{
                          '& .MuiCardHeader-title': {
                            fontSize: '16px !important'
                          },
                          marginBottom: -5
                        }}
                      />
                    }
                    muiTableBodyRowProps={() => ({
                      sx: {
                        backgroundColor: '#FFFFFF'
                      }
                    })}
                    muiTableHeadRowProps={() => ({
                      sx: {
                        backgroundColor: '#F5F5F7'
                      }
                    })}
                    state={{
                      pagination,
                      showProgressBars: isFetching || SOFetching || POFetching,
                      isLoading: isLoading || SOLoading || POLoading
                    }}
                    muiToolbarAlertBannerProps={
                      isError || SOError || POError
                        ? {
                            color: 'error',
                            children: isError
                              ? 'Error loading data journal'
                              : SOError
                              ? 'Error loading data sales order'
                              : POError
                              ? 'Error loading data purchase order'
                              : 'Error loading data'
                          }
                        : undefined
                    }
                    positionToolbarAlertBanner='bottom'
                    muiTableContainerProps={{ sx: { maxHeight: '500px' } }}
                    muiTableBodyCellProps={{ size: 'small' }}
                  />
                </Card>
              </Grid>
            </Grid>
          </div>
        </div>
      </>
    )
  }, [
    startDate,
    endDate,
    typeDate,
    dataDetailType,
    totalData?.total,
    totalData?.send,
    totalData?.notSend,
    isTransactionAll,
    sliderRef,
    windowResize,
    hidden,
    options,
    series,
    detailType,
    detailSource,
    options4,
    filteredData,
    allData.length,
    pagination,
    isFetching,
    SOFetching,
    POFetching,
    isLoading,
    SOLoading,
    POLoading,
    isError,
    SOError,
    POError
  ])

  return RenderMain
}

export default MainPage
