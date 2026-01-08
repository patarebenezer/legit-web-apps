import { FC, useEffect, useMemo, useState } from 'react'
import { Card, CircularProgress, FormControl, Grid, Skeleton, TextField, Typography, useTheme } from '@mui/material'
import ReactApexcharts from 'prpo/src/core/components/react-apexcharts'
import { useGetListPurchaseOrder } from '../../hooks'
import { useAppSelector } from 'prpo/src/hooks/useStore'
// import { ApexOptions } from 'apexcharts'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const date = new Date()
  const resultStartDate = new Date(date.getTime() - 86400000 * 7)
  const resultEndDate = new Date(date.getTime() - 86400000)
  resultStartDate.toLocaleDateString()
  resultEndDate.toLocaleDateString()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Purchase Order Cycle`)?.payload

  const [startDate, setStartDate] = useState<string>(resultStartDate.toJSON().slice(0, 10))
  const [endDate, setEndDate] = useState<string>(resultEndDate.toJSON().slice(0, 10))
  const [switchStatus, setSwitchStatus] = useState<boolean>(true)

  const siteCode = userData.user_whse.default_site_code ?? 'KNL'
  const dataPoCycle = useGetListPurchaseOrder({
    siteCode,
    startDate,
    endDate
  })
  const { data, isFetching } = dataPoCycle

  const arrayData = [
    {
      name: 'Overall',
      series: [parseFloat(data?.overallPending), parseFloat(data?.overallProgress), parseFloat(data?.overallComplete)],
      count: [data?.overallPendingAmount, data?.overallProgressAmount, data?.overallCompleteAmount]
    },
    {
      name: 'FA',
      series: [parseFloat(data?.faPending), parseFloat(data?.faProgress), parseFloat(data?.faComplete)],
      count: [data?.faPendingAmount, data?.faProgressAmount, data?.faCompleteAmount]
    },
    {
      name: 'RM',
      series: [parseFloat(data?.rmPending), parseFloat(data?.rmProgress), parseFloat(data?.rmComplete)],
      count: [data?.rmPendingAmount, data?.rmProgressAmount, data?.rmCompleteAmount]
    },
    {
      name: 'GN',
      series: [parseFloat(data?.gnPending), parseFloat(data?.gnProgress), parseFloat(data?.gnComplete)],
      count: [data?.gnPendingAmount, data?.gnProgressAmount, data?.gnCompleteAmount]
    },
    {
      name: 'SP',
      series: [parseFloat(data?.spPending), parseFloat(data?.spProgress), parseFloat(data?.spComplete)],
      count: [data?.spPendingAmount, data?.spProgressAmount, data?.spCompleteAmount]
    },
    {
      name: 'WP',
      series: [parseFloat(data?.wpPending), parseFloat(data?.wpProgress), parseFloat(data?.wpComplete)],
      count: [data?.wpPendingAmount, data?.wpProgressAmount, data?.wpCompleteAmount]
    }
  ].map((e: any) => ({
    titleName: e.name,
    valueCount: e.count,
    chart: { type: 'donut' },
    series: e.series,
    colors: ['#5b93ff', '#ffd66b', '#ff8f6b', '#f7ffff'],
    labels: ['Pending', 'Progress', 'Complete', ''],
    tooltip: { enabled: false },
    dataLabels: { enabled: false },
    states: {
      hover: { filter: { type: 'none' } },
      active: { filter: { type: 'none' } }
    },
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
      fontSize: '14px',
      fontFamily: 'Helvetica, Arial',
      offsetX: 0,
      offsetY: 0,
      markers: {
        width: 12,
        height: 12,
        strokeWidth: 0,
        strokeColor: '#fff',
        radius: 12,
        offsetX: 0,
        offsetY: 0
      },
      onItemClick: { toggleDataSeries: true },
      onItemHover: { highlightDataSeries: true }
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '32px',
              fontWeight: 600,
              color: 'black',
              offsetY: 25
            },
            value: {
              show: true,
              fontSize: '36px',
              fontFamily: 'Calibri',
              fontWeight: 600,
              offsetY: -20,
              formatter: function (val: any) {
                return `${val}%`
              }
            },
            total: {
              label: 'Complete',
              show: true,
              formatter(val: any) {
                return typeof val === 'string' ? `${val}%` : `${e.series[e.series.length - 1]}%`
              }
            }
          }
        }
      }
    }
  }))

  const dataparams = useMemo(() => {
    return {
      page: 'Purchase Order Cycle',
      startDate: startDate,
      endDate: endDate
    }
  }, [endDate, startDate])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setStartDate(activeTabData?.startDate)
      setEndDate(activeTabData?.endDate)
    }
  }, [activeTabData?.startDate, activeTabData?.endDate])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Grid container>
          <Grid item md={2}>
            <Typography variant='h5'>PO Cycle Time</Typography>
          </Grid>
          <Grid item md={6}>
            <div className='switch-button'>
              <>
                <input
                  id='status'
                  type='radio'
                  name='switch'
                  onClick={() => {
                    setSwitchStatus(true)
                  }}
                />
                <input
                  id='export'
                  type='radio'
                  name='switch'
                  onClick={() => {
                    setSwitchStatus(false)
                  }}
                />
                <label id='labelAction' htmlFor='status'>
                  Pie Chart
                </label>
                <label id='labelAction' htmlFor='export'>
                  Detail
                </label>
                <span className='highlighter'></span>
              </>
            </div>
          </Grid>
          <Grid item md={4}>
            <Grid container spacing={3} sx={{ mb: 3 }} justifyContent={'flex-end'}>
              <Grid item sx={{ maxWidth: '180px' }}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date'
                    label='Start Date'
                    type='date'
                    size='small'
                    fullWidth
                    value={startDate}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{ inputProps: { max: new Date(endDate).toJSON()?.slice(0, 10) } }}
                    onChange={e => e.target.value !== '' && setStartDate(e.target.value)}
                    color='primary'
                  />
                </FormControl>
              </Grid>
              <Grid item sx={{ maxWidth: '180px' }}>
                <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
                  <TextField
                    id='date'
                    label='End Date'
                    type='date'
                    size='small'
                    fullWidth
                    value={endDate}
                    InputLabelProps={{ shrink: true }}
                    InputProps={{
                      inputProps: {
                        min: new Date(startDate).toJSON()?.slice(0, 10),
                        max: resultEndDate.toJSON().slice(0, 10)
                      }
                    }}
                    onChange={e => e.target.value !== '' && setEndDate(e.target.value)}
                    color='primary'
                  />
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          {arrayData.map((e: any, idx: number) => (
            <Grid key={idx} item md={4}>
              {!isFetching ? (
                <Card sx={{ p: 3 }}>
                  <Typography sx={{ fontWeight: 600 }}>{e.titleName}</Typography>
                  {switchStatus ? (
                    <ReactApexcharts options={e} series={e.series} type={e.chart?.type} height={300} />
                  ) : (
                    <Grid container spacing={2} sx={{ p: 4 }}>
                      <Grid item xs={5}>
                        <span
                          style={{
                            width: '15px',
                            height: '15px',
                            backgroundColor: 'rgb(91, 147, 255)',
                            display: 'inline-block',
                            borderRadius: '10px'
                          }}
                        ></span>{' '}
                        Pending
                      </Grid>
                      <Grid item xs={7}>
                        : {e.valueCount[0]} Req Line
                      </Grid>
                      <Grid item xs={5}>
                        <span
                          style={{
                            width: '15px',
                            height: '15px',
                            backgroundColor: 'rgb(255, 214, 107)',
                            display: 'inline-block',
                            borderRadius: '10px'
                          }}
                        ></span>{' '}
                        Progress
                      </Grid>
                      <Grid item xs={7}>
                        : {e.valueCount[1]} Req Line
                      </Grid>
                      <Grid item xs={5}>
                        <span
                          style={{
                            width: '15px',
                            height: '15px',
                            backgroundColor: 'rgb(255, 143, 107)',
                            display: 'inline-block',
                            borderRadius: '10px'
                          }}
                        ></span>{' '}
                        Complete
                      </Grid>
                      <Grid item xs={7}>
                        : {e.valueCount[2]} Req Line
                      </Grid>
                      <Grid item xs={5} sx={{ fontWeight: 700 }}>
                        <span
                          style={{
                            width: '15px',
                            height: '15px',
                            backgroundColor: 'gray',
                            display: 'inline-block',
                            borderRadius: '10px'
                          }}
                        ></span>{' '}
                        Total
                      </Grid>
                      <Grid item xs={7} sx={{ fontWeight: 700 }}>
                        :{' '}
                        {e.valueCount.reduce((a: number, b: number) => {
                          return a + b
                        }, 0)}{' '}
                        Req Line
                      </Grid>
                    </Grid>
                  )}
                </Card>
              ) : (
                <Card sx={{ p: 3 }}>
                  <Skeleton variant='rounded' width='20%' height={20} />
                  <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                    <Skeleton variant='circular' width={230} height={230} sx={{ margin: '10px 0' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                    <Skeleton variant='rounded' width='70%' height={20} />
                  </div>
                </Card>
              )}
            </Grid>
          ))}
        </Grid>
        <div style={{ display: 'flex' }}></div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [theme, dataparams, startDate, endDate, setStartDate, setEndDate, isFetching, switchStatus, setSwitchStatus])

  return RenderMain
}

export default MainPage
