/* React Imports */
import React, { FC, useState, useRef, useCallback, useEffect, useMemo } from 'react'

/* MUI Imports */
import {
  Grid,
  Breadcrumbs,
  Typography,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Autocomplete,
  Stack
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'

import { IoTAccordion } from 'src/components'

/* Custom Package Imports */
import { useGetListOutletIoT, useGetAnomalyIotAlertSensing, useGetListHistoryIoT } from '../hooks'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'

/* Types Import */
import { TAutocompleteDropdownItem, IListSite } from 'src/types'
import type { MqttClient } from 'mqtt'
import mqtt from 'mqtt'

export interface IListDevice {
  tempOvertime?: ITempOvertime
  dataCo2?: string
  dataHum?: string
  dataTemp?: string
  id: string
  name: string
  topics: Topics
  co2?: string
  humidity?: string
  temperature?: string
}

interface ITempOvertime {
  overtime: boolean
  type?: 'DANGER' | 'WARNING'
}

export interface Topics {
  co2: string
  humidity: string
  temperature: string
}

const breadcrumbs = [
  <Typography key='3' fontWeight='600'>
    IoT Alert Sensing
  </Typography>
]

const MainPage: FC = () => {
  /** Hooks */
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* States */
  const [selectedOutletCode, setSelectedOutletCode] = useState('')
  const [listDevice, setListDevice] = useState<IListDevice[]>()
  const [applianceSearch, setApplianceSearch] = useState<string>('')
  const [topics, setTopics] = useState<string[]>([])
  const [listOptionOutlet, setListOptionOutlet] = useState<TAutocompleteDropdownItem[]>()
  const [listBareMessage, setListBareMessage] = useState<Record<string, string>>({})

  /* Queries */
  const { data: dataGetlistOutletIot } = useGetListOutletIoT({
    sites: selectedSite?.sitesCode || ''
  })

  /* Mutations */
  const { mutateAsync } = useGetAnomalyIotAlertSensing()
  const { data, mutateAsync: getHistoryData } = useGetListHistoryIoT()

  const mqttClient = useRef<MqttClient>()

  const onSelectOutlet = useCallback(
    (outletCode: string) => {
      // console.log('masuk', filteredListDevice)
      const findOutlet = dataGetlistOutletIot?.data.find((outlet: any) => outlet.name === outletCode)

      // console.log(findOutlet)
      if (findOutlet) {
        setListDevice(
          findOutlet.devices.map((device: any) => {
            return {
              ...device,
              ...device.topics,
              dataTemp: '-',
              dataHum: '-',
              dataCo2: '-'
            }
          })
        )

        const topicsArray: string[] = []
        findOutlet.devices.forEach((device: IListDevice) => {
          topicsArray.push(device.topics.co2)
          topicsArray.push(device.topics.temperature)
          topicsArray.push(device.topics.humidity)
        })
        setTopics(topicsArray)
      }
    },
    [dataGetlistOutletIot?.data]
  )

  /* Effects */
  useEffect(() => {
    if (selectedOutletCode) {
      ;(async () => {
        await getHistoryData({ params: selectedOutletCode })
      })()
    }
  }, [getHistoryData, selectedOutletCode])

  useEffect(() => {
    return setListOptionOutlet(
      dataGetlistOutletIot?.data.map((outlet: any) => {
        return { id: outlet.code, title: outlet.name }
      })
    )
  }, [dataGetlistOutletIot?.data])

  const filteredListDevice = useMemo(() => {
    if (applianceSearch === '') return listDevice
    return listDevice?.filter(device => device.name.includes(applianceSearch))
  }, [applianceSearch, listDevice])

  const connectMQTT = useCallback(async () => {
    try {
      const mqttHost = 'wss://iot-mosquitto.labstech.asia'
      // add your mqtt topic
      // const topic = `LG012/488b5f7d-0637-4d06-bc9d-9ec5993f2f56/temp`

      const options = {
        keepalive: 30,
        clientId: '',
        clean: true,
        connectTimeout: 5000,
        /**
         * By default, EMQX allows clients to connect without authentication.
         * https://docs.emqx.com/en/enterprise/v4.4/advanced/auth.html#anonymous-login
         */
        username: 'legit',
        password: 'Mqtt@L3g1tBr0kerSecuR3',
        reconnectPeriod: 1000
        // for more options and details, please refer to https://github.com/mqttjs/MQTT.js#mqttclientstreambuilder-options
      }
      // connecting to MQTT serever
      const client = mqtt.connect(mqttHost, options)
      // on connect mqtt
      client.on('connect', () => {
        console.log('client connected!')
      })
      // subscribing a topoic on mqtt

      // getting error
      client.on('error', error => {
        // console.log("Can't connect" + error)
      })
      // receiving messages
      client.on('message', (topic, message) => {
        // console.log(message)
        setListBareMessage((p: any) => ({ ...p, [topic]: message }))
      })

      topics.forEach(topic => {
        client.subscribe(topic, { qos: 1 }, () => {
          // console.log('client subscribed on topic:',topic);
        })
      })
    } catch (err) {
      // console.log('error: ', err)
    }
  }, [topics])

  const mutateAnomaly = useCallback(async () => {
    if (listDevice) {
      const promises = topics
        .filter(topic => topic.endsWith('temp'))
        .map(async topic => {
          try {
            const res = await mutateAsync({ params: topic })

            const matchingChillerIndex = listDevice.findIndex(chiller => {
              return chiller.temperature === topic
            })

            if (matchingChillerIndex !== -1) {
              listDevice[matchingChillerIndex].tempOvertime = res.data
            }
          } catch (error: any) {
            // console.log(error?.response?.message)
          }
        })

      await Promise.all(promises)
    }
  }, [listDevice, mutateAsync, topics])

  /* Effects */
  useEffect(() => {
    connectMQTT()
  }, [connectMQTT, listDevice, topics, topics.length])

  useEffect(() => {
    const interval = setInterval(() => {
      mutateAnomaly()
    }, 5000)

    return () => clearInterval(interval)
  }, [mutateAnomaly])

  useEffect(() => {
    const newDataArray = listDevice

    // Loop melalui Object.keys(objData)
    Object.keys(listBareMessage).forEach(key => {
      const value = listBareMessage[key]
      if (newDataArray) {
        const matchingChillerIndex = newDataArray?.findIndex(chiller => {
          return chiller.co2 === key || chiller.humidity === key || chiller.temperature === key
        })
        if (
          key.endsWith('/co2') &&
          newDataArray[matchingChillerIndex]?.dataCo2 !== undefined &&
          matchingChillerIndex !== -1
        ) {
          newDataArray[matchingChillerIndex].dataCo2 = value
        } else if (
          key.endsWith('/hum') &&
          newDataArray[matchingChillerIndex]?.dataHum !== undefined &&
          matchingChillerIndex !== -1
        ) {
          newDataArray[matchingChillerIndex].dataHum = value
        } else if (
          key.endsWith('/temp') &&
          newDataArray[matchingChillerIndex]?.dataTemp !== undefined &&
          matchingChillerIndex !== -1
        ) {
          newDataArray[matchingChillerIndex].dataTemp = value
        }
      }
    })

    setListDevice(newDataArray)
  }, [listBareMessage, listDevice])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title={`${dayjs().format('DD MMMM YYYY HH:mm')}`} />
        <CardContent>
          <Grid container columnSpacing={6} rowSpacing={4} mb={5}>
            <Grid item xs={12} md={6}>
              <Autocomplete
                options={listOptionOutlet || []}
                getOptionLabel={(option: TAutocompleteDropdownItem) => option.title || ''}
                isOptionEqualToValue={(option: TAutocompleteDropdownItem, value: any) => option.id === value.id}
                onChange={(_, value) => {
                  if (value) {
                    setSelectedOutletCode(value.id)
                  } else {
                    setSelectedOutletCode('')
                  }
                }}
                onSelect={(item: any) => {
                  topics.forEach(topic => {
                    if (mqttClient.current) {
                      mqttClient.current.unsubscribe(topic)
                    }
                  })

                  onSelectOutlet(item.target.value)
                }}
                renderInput={params => <TextField {...params} label='Outlet' placeholder='Enter Outlet Name' />}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label='Appliance Name'
                id='outlined-search'
                className='form-control'
                fullWidth
                onChange={item => setApplianceSearch(item.target.value)}
                placeholder='Appliance Name'
                color='primary'
              />
              {/* <Autocomplete
                options={listOptionOutlet || []}
                getOptionLabel={(option: TAutocompleteDropdownItem) => option.title || ''}
                isOptionEqualToValue={(option: TAutocompleteDropdownItem, value: any) => option.id === value.id}
                onSelect={(item: any) => {
                  topics.forEach(topic => {
                    if (mqttClient.current) {
                      mqttClient.current.unsubscribe(topic)
                    }
                  })

                  onSelectOutlet(item.target.value)
                }}
                renderInput={params => <TextField {...params} label='Appliance Name' placeholder='Search Appliance Name' />}
              /> */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      {filteredListDevice?.map((value, idx) => {
        return (
          <IoTAccordion
            key={idx}
            histories={data?.data.data[idx]}
            index={0}
            totalPersona={0}
            activeWarehouseIds={[0]}
            currentPersona={value}
          />
        )
      })}
    </Stack>
  )
}

export default MainPage
