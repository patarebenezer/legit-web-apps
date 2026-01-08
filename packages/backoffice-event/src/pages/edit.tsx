import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Box, Breadcrumbs, Button, Typography } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import {
  useGetEventById,
  useGetListBufferTime,
  useGetListMenuProcessingTime,
  useGetListOutlet,
  useGetListToken,
  useGetListTokenFooma,
  useUpdateEvent,
  useUpdateListBufferTime,
  useUpdateListMenuProcessingTime
} from 'src/hooks'
import {
  IPropsEditEvent,
  IPropsGetListBufferTimeData,
  IPropsGetListMenuprocessingTimeData,
  IPropsListArea,
  IPropsListOutlet,
  IPropsListQds
} from 'src/types'
import { useFieldArray, useForm } from 'react-hook-form'
import { isEmpty, isEqual } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { checkEventQueueDisplay } from 'src/service'
import EditEventArea from './editEventArea'
import EditBufferTime from './editBufferTime'
import EditMenuAPT from './editMenuAPT'

export type IProps = {
  ID: string
}

enum EVENT_TAB {
  AREA_EVENT,
  BUFFER_TIME,
  MENU_APT
}

const listTab = [
  {
    label: 'EVENT INFORMATION',
    value: EVENT_TAB.AREA_EVENT
  },
  {
    label: 'BUFFER TIME SETTINGS',
    value: EVENT_TAB.BUFFER_TIME
  },
  {
    label: 'MENU PROCESSING SETTINGS',
    value: EVENT_TAB.MENU_APT
  }
]

const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Brand & Outlet</Typography>
  </Link>,
  <Link key='3' passHref href='/event' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Event Area</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    View Event Area
  </Typography>
]

export function EditEvent(props: IProps) {
  // STATE: GLOBAL
  const { ID } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mode = router.route.split('/')[2]

  const [selectedTab, setSelectedTab] = useState<EVENT_TAB>(EVENT_TAB.AREA_EVENT)

  // STATE: EVENT & QDS AREA
  const [listAreaState, setListAreaState] = useState<IPropsListArea[]>([])
  const [listQdsState, setListQdsState] = useState<IPropsListQds[]>([])
  const [isStatus, setIsStatus] = useState<boolean>()
  const [isUpdate, setIsUpdate] = useState<boolean>(false)
  const [isUpdateArea, setIsUpdateArea] = useState<boolean>(false)
  const [isUpdateQds, setIsUpdateQds] = useState<boolean>(false)
  const [isUpdateOutlet, setIsUpdateOutlet] = useState<boolean>(false)
  const [isUpdateOutletQds, setIsUpdateOutletQds] = useState<boolean>(false)

  // STATE: BUFFER TIME
  const [listBufferTime, setListBufferTime] = useState<IPropsGetListBufferTimeData[]>([])
  const [prevDataBufferTime, setPrevDataBufferTime] = useState<IPropsGetListBufferTimeData[]>([])
  const [changedBufferTime, setChangedBufferTime] = useState<number[]>([])

  // STATE: MENU PROCESSING TIME
  const [listMenuProcessingTime, setListMenuProcessingTime] = useState<IPropsGetListMenuprocessingTimeData[]>([])
  const [prevDataMenuProcessingTime, setPrevDataMenuProcessingTime] = useState<IPropsGetListMenuprocessingTimeData[]>(
    []
  )
  const [changedMenuProcessingTime, setChangedMenuProcessingTime] = useState<number[]>([])
  const [menuTypeOption, setMenuTypeOption] = useState<string[]>([])

  // QUERY: EVENT & QDS AREA
  const { data: dataDetailEvent } = useGetEventById({
    id: ID
  })

  const { data: listByOutlet } = useGetListOutlet({
    globalFilterOutlet: '',
    paginationOutlet: {
      pageIndex: 0,
      pageSize: 1000
    }
  })

  const { data: listByToken } = useGetListToken({
    globalFilterToken: ''
  })

  const { data: listByTokenFooma } = useGetListTokenFooma()

  const mutationUpdateEvent = useUpdateEvent()

  // QUERY: BUFFER TIME
  const { refetch: refecthBufferTime } = useGetListBufferTime({
    eventId: ID,
    handleSuccess: data => {
      setListBufferTime(data.listOutlet)
      setPrevDataBufferTime(JSON.parse(JSON.stringify(data.listOutlet)))
    }
  })

  const updateBufferTimeMt = useUpdateListBufferTime()

  // QUERY: MENU PROCESSING TIME
  const { refetch: refetchMenuProcessingTime } = useGetListMenuProcessingTime({
    eventId: ID,
    handleSuccess: data => {
      setListMenuProcessingTime(data.listMenu)
      setPrevDataMenuProcessingTime(JSON.parse(JSON.stringify(data.listMenu)))
      setMenuTypeOption(data.averageProcessingTimeCategoryEnum)
    }
  })

  const updateMenuProcessingTimeMt = useUpdateListMenuProcessingTime()

  // HOOKS-FORM: EVENT & QDS AREA
  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    register,
    control,
    formState: { errors },
    setError
  } = useForm<IPropsEditEvent>({
    defaultValues: {
      eventName: '',
      tokenId: '',
      tokenName: '',
      tokenCode: '',
      tokenConversionRate: 0,
      listArea: [
        {
          areaName: '',
          areaTitle: '',
          areaCode: '',
          sequence: 0,
          outletIds: [],
          isShownInFooma: false,
          imgUrl: ''
        }
      ],
      listQueueDisplay: [
        {
          queueDisplayCode: '',
          sequence: 0,
          listOutlet: []
        }
      ]
    }
  })

  useFieldArray({
    name: 'listArea',
    control,
    rules: {
      required: 'This is required'
    }
  })

  const watchState = watch()

  // FUNCTION: GLOBAL
  const handleChangeTab = useCallback((val: EVENT_TAB) => {
    setSelectedTab(val)
  }, [])

  // FUNCTION: EVENT & QDS AREA
  const filterListArea = useCallback(() => {
    return listAreaState.filter(areaFilter => !areaFilter.isDelete)
  }, [listAreaState])

  const filterListQds = useCallback(() => {
    return listQdsState.filter(areaFilter => !areaFilter.isDelete)
  }, [listQdsState])

  const checkForChanges = useCallback(() => {
    const initialResponseData = {
      eventName: dataDetailEvent?.data?.eventName,
      tokenId: dataDetailEvent?.data?.tokenId,
      tokenName: dataDetailEvent?.data?.tokenName,
      isActive: dataDetailEvent?.data?.isActive,
      listArea: dataDetailEvent?.data?.listArea.map((area: IPropsListArea) => ({
        ...area
      })),
      listQueueDisplay: dataDetailEvent?.data?.listQueueDisplay?.map((qds: IPropsListQds) => ({
        ...qds
      }))
    }

    const currentFormData = {
      eventName: watchState.eventName,
      tokenId: watchState.tokenId,
      tokenName: watchState.tokenName,
      isActive: isStatus,
      listArea: filterListArea().map((area: IPropsListArea) => ({
        ...area
      })),
      listQueueDisplay: filterListQds().map((qds: IPropsListQds) => ({
        ...qds
      }))
    }

    setIsUpdate(!isEqual(currentFormData, initialResponseData))
    setIsUpdateOutlet(!isEqual(currentFormData.listArea, initialResponseData.listArea))
    setIsUpdateOutletQds(!isEqual(currentFormData.listQueueDisplay, initialResponseData.listQueueDisplay))
    setIsUpdateArea(!isEqual(currentFormData.listArea, initialResponseData.listArea))
    setIsUpdateQds(!isEqual(currentFormData.listQueueDisplay, initialResponseData.listQueueDisplay))
  }, [
    dataDetailEvent?.data?.eventName,
    dataDetailEvent?.data?.isActive,
    dataDetailEvent?.data?.listArea,
    dataDetailEvent?.data?.listQueueDisplay,
    dataDetailEvent?.data?.tokenId,
    dataDetailEvent?.data?.tokenName,
    filterListArea,
    filterListQds,
    isStatus,
    watchState.eventName,
    watchState.tokenId,
    watchState.tokenName
  ])

  const onSubmit = useCallback(
    async (val: IPropsEditEvent) => {
      const isCheckQueueDisplay = await checkEventQueueDisplay({
        eventId: ID,
        listQueueDisplayCode: listQdsState.map(value => value.queueDisplayCode)
      })
      const listQueueDisplayCodeExist: string[] = isCheckQueueDisplay?.data?.data?.listQueueDisplayCodeExist
      if (listQueueDisplayCodeExist?.length > 0) {
        listQdsState.forEach((code, index) => {
          if (
            listQueueDisplayCodeExist.filter(value => value.toLowerCase() === code.queueDisplayCode.toLowerCase())
              .length > 0
          ) {
            setError(`listQueueDisplay.${index}.queueDisplayCode`, {
              type: 'manual',
              message: 'Code must be unique'
            })
          }
        })
      } else {
        let tempListEvent: {
          id?: string
          areaName: string
          areaTitle: string
          areaCode: string
          sequence: number
          outletIds: number[]
          isShownInFooma: boolean
          imgUrl: string
          isDelete?: boolean
          isUpdate?: boolean
          isUpdateOutlet?: boolean
        }[] = []

        let tempListQds: {
          id?: string
          queueDisplayCode: string
          queueDisplayName: string
          sequence: number
          listOutlet: IPropsListOutlet[]
          isDelete?: boolean
          isUpdate?: boolean
          isUpdateOutlet?: boolean
        }[] = []

        listAreaState.forEach((area: IPropsListArea, index: number) => {
          tempListEvent.push({
            id: area.id,
            areaName: area.areaName,
            areaTitle: area.areaTitle,
            areaCode: area.areaCode,
            sequence: index + 1,
            outletIds: area.outletIds,
            isShownInFooma: area.isShownInFooma,
            imgUrl: area.imgUrl,
            isUpdate: isUpdateArea,
            isDelete: area.isDelete ?? false,
            isUpdateOutlet: isUpdateOutlet
          })
        })

        listQdsState.forEach((qds: IPropsListQds, index: number) => {
          tempListQds.push({
            id: qds.id,
            queueDisplayCode: qds.queueDisplayCode,
            queueDisplayName: qds.queueDisplayName,
            sequence: index + 1,
            listOutlet: qds.listOutlet,
            isUpdate: isUpdateQds,
            isDelete: qds.isDelete ?? false,
            isUpdateOutlet: isUpdateOutletQds
          })
        })

        try {
          mutationUpdateEvent.mutate(
            {
              id: ID,
              eventName: val.eventName,
              tokenId: val.tokenId,
              tokenName: val.tokenName,
              tokenCode: val.tokenCode,
              tokenConversionRate: val.tokenConversionRate,
              isActive: isStatus,
              isUpdate: isUpdate,
              listArea: tempListEvent,
              listQueueDisplay: tempListQds
            },
            {
              onSuccess(data) {
                if (data) {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update Event Area'
                    })
                  )
                  router.push(`/event`)
                }
              },
              onError(_err) {}
            }
          )
        } catch (err) {}
      }
    },
    [
      ID,
      dispatch,
      isStatus,
      isUpdate,
      isUpdateArea,
      isUpdateOutlet,
      isUpdateOutletQds,
      isUpdateQds,
      listAreaState,
      listQdsState,
      mutationUpdateEvent,
      router,
      setError
    ]
  )

  const cancelEditing = useCallback(() => {
    reset({
      id: '',
      eventName: '',
      tokenId: '',
      tokenName: '',
      isActive: true,
      listArea: [
        {
          areaName: '',
          areaTitle: '',
          areaCode: '',
          sequence: 0,
          outletIds: [],
          isShownInFooma: false,
          imgUrl: '',
          id: ''
        }
      ]
    })
    router.push(`/event`)
  }, [reset, router])

  // EFFECT: EVENT & QDS AREA
  useEffect(() => {
    checkForChanges()
  }, [listAreaState, isStatus, checkForChanges])

  useEffect(() => {
    setValue('listArea', listAreaState)
  }, [listAreaState, setValue])

  useEffect(() => {
    setValue('listQueueDisplay', listQdsState)
  }, [listQdsState, setValue])

  useEffect(() => {
    if (mode === 'detail' && dataDetailEvent?.data && listByOutlet?.data) {
      const areaMapping = dataDetailEvent?.data.listArea.map((area: IPropsListArea) => {
        return {
          ...area,
          isDelete: false,
          isUpdate: false
        }
      })

      setListAreaState(areaMapping)

      const qdsMapping = dataDetailEvent?.data.listQueueDisplay.map((qds: IPropsListQds) => {
        return {
          ...qds,
          isDelete: false,
          isUpdate: false
        }
      })

      setListQdsState(qdsMapping)
    }
  }, [dataDetailEvent?.data, listByOutlet?.data, mode, setValue])

  useEffect(() => {
    if (mode === 'detail' && dataDetailEvent) {
      setValue('eventName', dataDetailEvent?.data?.eventName)
      setValue('tokenId', dataDetailEvent?.data?.tokenId)
      setValue('tokenName', dataDetailEvent?.data?.tokenName)
      setValue('tokenCode', dataDetailEvent?.data?.tokenCode)
      setValue('tokenConversionRate', dataDetailEvent?.data?.tokenConversionRate)
      setIsStatus(dataDetailEvent?.data?.isActive)
    }
  }, [dataDetailEvent, listAreaState, mode, setValue])

  // FUNCTION: BUFFER TIME
  const handleChangedDataBufferTime = useCallback(
    (idx: number, value: number) => {
      const isRecorded = changedBufferTime.find(e => e === idx)
      if (isRecorded !== undefined) {
        if (prevDataBufferTime?.[idx]?.bufferAverageProcessingTimeInMinutes === value) {
          const filtered = changedBufferTime.filter(e => e !== idx)
          setChangedBufferTime(filtered)
        }
      } else {
        setChangedBufferTime(prev => [...prev, idx])
      }
    },
    [changedBufferTime, prevDataBufferTime]
  )

  const handleCancelBufferTime = useCallback(() => {
    refecthBufferTime()
    setChangedBufferTime([])
  }, [refecthBufferTime])

  const handleSubmitBufferTime = useCallback(() => {
    const listUpdateEventOutlet = changedBufferTime.map(e => ({
      outletId: Number(listBufferTime[e].outletId),
      bufferAverageProcessingTimeInMinutes: listBufferTime[e].bufferAverageProcessingTimeInMinutes
    }))

    updateBufferTimeMt.mutate(
      {
        listUpdateEventOutlet,
        isUpdate: true
      },
      {
        onSuccess: data => {
          if (data) {
            setChangedBufferTime([])
            refecthBufferTime()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Buffer time changed successfully'
              })
            )
            // router.push(`/event`)
          }
        }
      }
    )
  }, [changedBufferTime, dispatch, listBufferTime, refecthBufferTime, updateBufferTimeMt])

  const handleResetBufferTime = useCallback(() => {
    const listUpdateEventOutlet = prevDataBufferTime.map(e => ({
      outletId: Number(e.outletId),
      bufferAverageProcessingTimeInMinutes: 0
    }))

    updateBufferTimeMt.mutate(
      {
        listUpdateEventOutlet,
        isUpdate: true
      },
      {
        onSuccess: data => {
          if (data) {
            setChangedBufferTime([])
            refecthBufferTime()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Buffer time reseted successfully'
              })
            )
            // router.push(`/event`)
          }
        }
      }
    )
  }, [dispatch, prevDataBufferTime, refecthBufferTime, updateBufferTimeMt])

  // FUNCTION: MENU PROCESSING TIME
  const handleChangedDataMenuProcessingTime = useCallback(
    (idx: number) => {
      const isRecorded = changedMenuProcessingTime.find(e => e === idx)
      if (isRecorded !== undefined) {
        if (
          prevDataMenuProcessingTime?.[idx]?.averageProcessingTimeInMinutes ===
            listMenuProcessingTime?.[idx]?.averageProcessingTimeInMinutes &&
          prevDataMenuProcessingTime?.[idx]?.averageProcessingTimeCategory ===
            listMenuProcessingTime?.[idx]?.averageProcessingTimeCategory
        ) {
          const filtered = changedMenuProcessingTime.filter(e => e !== idx)
          setChangedMenuProcessingTime(filtered)
        }
      } else {
        setChangedMenuProcessingTime(prev => [...prev, idx])
      }
    },
    [changedMenuProcessingTime, listMenuProcessingTime, prevDataMenuProcessingTime]
  )

  const handleCancelMenuProcessingTime = useCallback(() => {
    refetchMenuProcessingTime()
    setChangedMenuProcessingTime([])
  }, [refetchMenuProcessingTime])

  const handleSubmitMenuProcessingTime = useCallback(() => {
    const listUpdateEventMenu = changedMenuProcessingTime.map(e => ({
      menuId: listMenuProcessingTime[e].menuId,
      averageProcessingTimeInMinutes: listMenuProcessingTime[e].averageProcessingTimeInMinutes,
      averageProcessingTimeCategory: listMenuProcessingTime[e].averageProcessingTimeCategory
    }))

    updateMenuProcessingTimeMt.mutate(
      {
        listUpdateEventMenu,
        isUpdate: true
      },
      {
        onSuccess: data => {
          if (data) {
            setChangedMenuProcessingTime([])
            refetchMenuProcessingTime()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Average processing time and/or menu type changed successfully'
              })
            )
            // router.push(`/event`)
          }
        }
      }
    )
  }, [
    changedMenuProcessingTime,
    dispatch,
    listMenuProcessingTime,
    refetchMenuProcessingTime,
    updateMenuProcessingTimeMt
  ])

  // RENDER
  const renderTab = useMemo(() => {
    if (selectedTab === EVENT_TAB.BUFFER_TIME) {
      return (
        <EditBufferTime
          listBufferTime={listBufferTime}
          setListBufferTime={setListBufferTime}
          recordChangedData={handleChangedDataBufferTime}
          disableCancel={isEmpty(changedBufferTime)}
          onCancelBufferTime={handleCancelBufferTime}
          onSubmitBufferTime={handleSubmitBufferTime}
          onResetBufferTime={handleResetBufferTime}
        />
      )
    } else if (selectedTab === EVENT_TAB.MENU_APT) {
      return (
        <EditMenuAPT
          menuTypeOption={menuTypeOption}
          listMenuProcessingTime={listMenuProcessingTime}
          setListMenuProcessingTime={setListMenuProcessingTime}
          recordChangedData={handleChangedDataMenuProcessingTime}
          disableCancel={isEmpty(changedMenuProcessingTime)}
          onCancelMenuProcessingTime={handleCancelMenuProcessingTime}
          onSubmitMenuProcessingTime={handleSubmitMenuProcessingTime}
        />
      )
    }

    return (
      <EditEventArea
        listByTokenFooma={listByTokenFooma}
        listByToken={listByToken}
        listByOutlet={listByOutlet}
        dataDetailEvent={dataDetailEvent}
        mutationUpdateEvent={mutationUpdateEvent}
        watchState={watchState}
        register={register}
        errors={errors}
        setValue={setValue}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        listAreaState={listAreaState}
        setListAreaState={setListAreaState}
        filterListArea={filterListArea}
        listQdsState={listQdsState}
        setListQdsState={setListQdsState}
        filterListQds={filterListQds}
        isStatus={isStatus}
        setIsStatus={setIsStatus}
        cancelEditing={cancelEditing}
      />
    )
  }, [
    selectedTab,
    listByTokenFooma,
    listByToken,
    listByOutlet,
    dataDetailEvent,
    mutationUpdateEvent,
    watchState,
    register,
    errors,
    setValue,
    handleSubmit,
    onSubmit,
    listAreaState,
    filterListArea,
    listQdsState,
    filterListQds,
    isStatus,
    cancelEditing,
    listBufferTime,
    handleChangedDataBufferTime,
    changedBufferTime,
    handleCancelBufferTime,
    handleSubmitBufferTime,
    handleResetBufferTime,
    menuTypeOption,
    listMenuProcessingTime,
    handleChangedDataMenuProcessingTime,
    changedMenuProcessingTime,
    handleCancelMenuProcessingTime,
    handleSubmitMenuProcessingTime
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Box sx={{ display: 'flex', gap: 4, my: 4 }}>
          {listTab.map(e => (
            <Button
              key={e.value}
              variant={selectedTab === e.value ? 'contained' : 'outlined'}
              onClick={() => handleChangeTab(e.value)}
            >
              {e.label}
            </Button>
          ))}
        </Box>
        {renderTab}
      </>
    )
  }, [handleChangeTab, renderTab, selectedTab])

  return RenderMain
}

export default EditEvent
