import React, { SyntheticEvent, useCallback, useMemo, useState } from 'react'
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Stack,
  Typography,
  styled,
  Chip,
  Grid,
  Card,
  CardContent,
  useMediaQuery
} from '@mui/material'

import ReactApexcharts from 'wms-backoffice/src/core/components/react-apexcharts'
import { ApexOptions } from 'apexcharts'

import { Sensors, DeviceThermostat, Opacity, Co2, SensorsOff, WarningAmber, AccessTime } from '@mui/icons-material'

import Image from 'next/image'
import { ExpandMore } from '@mui/icons-material'

import type { IProps } from './types'
import Thermometer from '../Thermometer'

const StyledAccordion = styled(Accordion)({
  boxShadow: 'none !important',
  border: 'none !important',
  borderTop: '1px solid #E9E9EC !important',
  '&::before': { content: 'none' }
})

interface Props {
  data: Array<{
    icon: any
    value: string | number
    /** @default false */
    isDanger?: boolean
    /** @default false */
    isOverThirtyMinutes?: boolean
    warningColor: string
  }>
}

const IndicatorBar: React.FC<Props> = props => {
  const { data } = props

  return (
    <Stack
      direction='row'
      alignItems='center'
      spacing={2}
      sx={{
        width: 'fit-content',
        backgroundColor: 'rgba(76, 78, 100, 0.1)',
        borderRadius: '100px',
        px: 4,
        py: 1
      }}
    >
      {data.map(datum => (
        <Box
          sx={theme => ({
            border:
              datum.isDanger && datum.warningColor === 'red'
                ? `1px solid ${theme.palette.error.main}`
                : datum.isDanger && datum.warningColor === 'orange'
                ? '1px solid orange'
                : undefined,
            fontWeight: 500,
            borderRadius: '100px'
          })}
        >
          <Chip
            color={
              datum.isDanger && datum.warningColor === 'red'
                ? 'error'
                : datum.isDanger && datum.warningColor === 'orange'
                ? 'warning'
                : undefined
            }
            sx={{ border: 'none' }}
            label={datum.value}
            variant='outlined'
            icon={<datum.icon />}
          />
          {datum.isOverThirtyMinutes && datum.warningColor === 'red' ? (
            <Chip color='error' label='Over 30 min' />
          ) : datum.isOverThirtyMinutes && datum.warningColor === 'orange' ? (
            <Chip color='warning' label='Over 30 min' />
          ) : null}
        </Box>
      ))}
    </Stack>
  )
}

const IoTAccordion: React.FC<IProps> = props => {
  const { index, histories, totalPersona = {}, currentPersona = {}, activeWarehouseIds = {}, disabled = false } = props

  const options: ApexOptions = useMemo(
    () => ({
      chart: {
        id: 'basic-bar'
      },
      xaxis: {
        type: 'category'
      },
      yaxis: {
        min: -30,
        max: 30
      },
      plotOptions: {
        bar: {
          colors: {
            ranges: [
              {
                from: 0,
                to: -30,
                color: '#F15B46'
              },
              {
                from: 0,
                to: 30,
                color: '#FEB019'
              }
            ]
          },
          columnWidth: '80%'
        }
      }
    }),
    []
  )

  const lineOptions: ApexOptions = useMemo(
    () => ({
      chart: {
        id: 'basic-line'
      },
      xaxis: {
        type: 'category'
      },
      plotOptions: {
        bar: {
          colors: {
            ranges: [
              {
                from: 0,
                to: -100,
                color: '#F15B46'
              },
              {
                from: 0,
                to: 100,
                color: '#FEB019'
              }
            ]
          },
          columnWidth: '80%'
        }
      }
    }),
    []
  )

  const temperatureSeries = useMemo(() => {
    if (!histories) return []

    return [
      {
        name: 'series-1',
        data: histories.histories.map((history: any) => ({
          x: history.hour,
          y: Math.floor(history.topics.temperature)
        }))
      }
    ]
  }, [histories])

  const humiditySeries = useMemo(() => {
    if (!histories) return []

    return [
      {
        name: 'series-1',
        data: histories.histories.map((history: any) => ({
          x: history.hour,
          y: Math.floor(history.topics.humidity)
        }))
      }
    ]
  }, [histories])

  const co2Series = useMemo(() => {
    if (!histories) return []

    return [
      {
        name: 'series-1',
        data: histories.histories.map((history: any) => ({
          x: history.hour,
          y: Math.floor(history.topics.co2)
        }))
      }
    ]
  }, [histories])

  /* States */
  const [expanded, setExpanded] = useState<string | false>(false)

  const handleChange = (panel: string) => (event: SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false)
  }

  const getOverValueType = useCallback((temp: number, name: string) => {
    if (name.includes('chiller')) {
      if (temp >= 0 && temp <= 4) {
        return 'green'
      } else if (temp < -5 || (temp >= 4.1 && temp <= 10)) {
        return 'orange'
      } else if (temp > 10) {
        return 'red'
      } else {
        return 'green'
      }
    } else {
      if (temp >= -30 && temp <= -18) {
        return 'green'
      } else if (temp < -18 || (temp >= -17.9 && temp <= -10)) {
        return 'orange'
      } else if (temp > -9.9) {
        return 'red'
      } else {
        return 'green'
      }
    }
  }, [])

  /* Variables */
  const isMobileView = useMediaQuery('(max-width: 600px)')

  return (
    <div>
      <Accordion expanded={expanded === `panel${index}`} onChange={handleChange(`panel${index}`)}>
        <AccordionSummary
          id='panel-header-1'
          aria-controls='panel-content-1'
          expandIcon={isMobileView ? null : <ExpandMore />}
        >
          <Grid id='boxinfo' container justifyContent='flex-end' style={{ marginRight: '20px' }}>
            <Grid item style={{ marginRight: '20px' }}>
              <Typography fontSize={20}>{currentPersona.name}</Typography>
            </Grid>
            <Grid item>
              {currentPersona.dataCo2 === '-' && currentPersona.dataTemp === '-' ? (
                isMobileView ? (
                  // Menampilkan hanya ikon di tampilan mobile
                  <>
                    <SensorsOff sx={{ color: 'red' }} />
                  </>
                ) : (
                  // Menampilkan teks dan ikon di tampilan desktop
                  <Chip
                    sx={{ backgroundColor: 'rgb(224,68,64,0.10)' }}
                    label='Disconnected'
                    color='error'
                    variant='outlined'
                    icon={<SensorsOff />}
                  />
                )
              ) : isMobileView ? (
                // Menampilkan hanya ikon di tampilan mobile
                <>
                  <Sensors sx={{ color: 'green' }} />
                </>
              ) : (
                // Menampilkan teks dan ikon di tampilan desktop
                <Chip
                  sx={{ backgroundColor: 'rgb(100,198,35,0.10)' }}
                  label='Connected'
                  color='success'
                  variant='outlined'
                  icon={<Sensors />}
                />
              )}
            </Grid>
            {expanded ? (
              <Grid item style={{ marginLeft: 'auto' }}></Grid>
            ) : (
              <Grid item style={{ marginLeft: 'auto' }}>
                <IndicatorBar
                  data={[
                    {
                      icon: DeviceThermostat,
                      value: `${currentPersona.dataTemp}°`,
                      isOverThirtyMinutes: currentPersona.tempOvertime?.overtime,
                      isDanger:
                        getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'green' ? false : true,
                      warningColor: getOverValueType(currentPersona.dataTemp, currentPersona.name)
                    },
                    {
                      icon: Opacity,
                      value: `${Number(currentPersona.dataHum) || '-'}`,
                      warningColor: getOverValueType(currentPersona.dataTemp, currentPersona.name)
                    },
                    {
                      icon: Co2,
                      value: `${Number(currentPersona.dataCo2) || '-'}`,
                      warningColor: getOverValueType(currentPersona.dataTemp, currentPersona.name)
                    }
                  ]}
                />
              </Grid>
            )}
          </Grid>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={4} justifyContent='flex-end'>
            <Grid item xs={12} sm={6} lg={4}>
              <Card
                sx={{
                  border:
                    getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'green'
                      ? 'none'
                      : getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'orange'
                      ? '1px solid orange'
                      : '1px solid red',
                  backgroundColor:
                    getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'green'
                      ? '#FFF'
                      : 'rgb(254,242,242,0.25)'
                }}
              >
                <CardContent>
                  <Grid container justifyContent='flex-end'>
                    <Grid item>
                      <Typography sx={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>
                        Temperature{' '}
                        {getOverValueType(currentPersona.dataTemp, currentPersona.name) ===
                        'green' ? null : getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'orange' ? (
                          <WarningAmber sx={{ fontSize: 16, color: 'orange' }} />
                        ) : (
                          <WarningAmber sx={{ fontSize: 16, color: 'red' }} />
                        )}
                      </Typography>
                    </Grid>
                    <Grid item style={{ marginLeft: 'auto' }}>
                      {currentPersona.tempOvertime?.overtime ? (
                        <Chip color='error' label='Over 30 min' icon={<AccessTime />} />
                      ) : null}
                    </Grid>
                  </Grid>

                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={4}
                      sx={{ marginRight: 3, display: 'flex', justifyContent: 'right', alignItems: 'center' }}
                    >
                      <Box>
                        <Thermometer value={Math.floor(currentPersona.dataTemp | 0) / 10} goal={40} />
                      </Box>
                    </Grid>
                    <Grid item xs={5} sx={{ display: 'flex', justifyContent: 'left', alignItems: 'center' }}>
                      <Typography
                        sx={{
                          fontSize: 48,
                          fontWeight: 600,
                          color:
                            getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'green'
                              ? '#4C4E64'
                              : getOverValueType(currentPersona.dataTemp, currentPersona.name) === 'orange'
                              ? '#ffaa49'
                              : '#FF4D49'
                        }}
                      >
                        {`${currentPersona.dataTemp}°`}
                      </Typography>
                      <Typography sx={{ marginLeft: 2, fontSize: 16, fontWeight: 500 }}>Celcius</Typography>
                    </Grid>
                  </Grid>
                  <Grid container justifyContent='center'>
                    <ReactApexcharts type='bar' height={200} options={options} series={temperatureSeries} />
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} lg={4} style={{ marginLeft: 'auto' }}>
              <Card>
                <CardContent>
                  <Grid container justifyContent='flex-end'>
                    <Grid item>
                      <Typography sx={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Humidity</Typography>
                    </Grid>
                    <Grid item style={{ marginLeft: 'auto' }}></Grid>
                  </Grid>

                  <Grid container spacing={2}>
                    <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
                      <Image
                        src={'/images/pages/wms/humidity.svg'}
                        alt={'iot_humidity_image'}
                        width={100}
                        height={130}
                      />
                    </Grid>
                    <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'left', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: 48, fontWeight: 600 }}>
                        {`${Number(currentPersona.dataHum) || '-'}%`}
                      </Typography>
                    </Grid>
                  </Grid>
                  <Grid container justifyContent='center'>
                    <ReactApexcharts type='line' height={200} options={lineOptions} series={humiditySeries} />
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} lg={4} style={{ marginLeft: 'auto' }}>
              <Card>
                <CardContent>
                  <Grid container justifyContent='flex-end'>
                    <Grid item>
                      <Typography sx={{ fontSize: 16, fontWeight: 600, marginBottom: 10 }}>Co2</Typography>
                    </Grid>
                    <Grid item style={{ marginLeft: 'auto' }}></Grid>
                  </Grid>

                  <Grid container spacing={2}>
                    <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'right', alignItems: 'center' }}>
                      <Image src={'/images/pages/wms/gauge.svg'} alt={'iot_gauge_image'} width={132} height={132} />
                    </Grid>
                    <Grid item xs={6} sx={{ display: 'flex', justifyContent: 'left', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: 48, fontWeight: 600 }}>
                        {`${Number(currentPersona.dataCo2) || '-'}`}
                      </Typography>
                      <Typography sx={{ marginLeft: 2, fontSize: 16, fontWeight: 500 }}>ppm</Typography>
                    </Grid>
                  </Grid>
                  <Grid container justifyContent='center'>
                    <ReactApexcharts type='line' height={200} options={lineOptions} series={co2Series} />
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
    </div>
  )
}

export default IoTAccordion
