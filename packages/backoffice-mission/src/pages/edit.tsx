import React, { useMemo, useState, useCallback, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
//hook
import { useForm } from 'react-hook-form'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useEditMission,
  useDeleteTasks,
  useGetListCustomerGroup,
  useGetListTier,
  useGetDetailMission,
  useGetAllVoucherCode,
  useGetDetailTasks,
  useAddTask,
  useExportReportNotification,
  useGetListVoucherActive
} from '../hook/index'
//types
import { IPropsTask, IPropsMission } from 'src/types'
//MUI
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  Typography,
  FormHelperText,
  InputAdornment,
  createFilterOptions,
  LinearProgress,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio
} from '@mui/material'
//third party
import { get, isEmpty, size } from 'lodash'
import moment from 'moment'
import { NumericFormat } from 'react-number-format'
//componentes
import columns from './columnTask'
import { Dropzone, ModalAddAutomatic, ModalViewTask, ModalDuplicate } from 'src/components'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { ModalAddTask, ModalDeleteTask } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const missionTypeOptions: { label: string; value: string }[] = [
  { label: 'Seasonal Mission', value: 'SEASONAL_MISSION' },
  { label: 'Daily Mission', value: 'DAILY_MISSION' }
]

const missionStructureOptions: { label: string; value: string }[] = [
  { label: 'Sequence Mission', value: 'SEQUENCE_MISSION' },
  { label: 'Any Step Mission', value: 'ANY_STEP_MISSION' }
]
const rewardTypeOptions: { label: string; value: string }[] = [
  { label: 'Cashback Coins', value: 'CASHBACK_COINS' },
  { label: 'No Reward', value: 'NO_REWARD' },
  { label: 'Voucher', value: 'VOUCHER' }
]

const transactionOptions: { label: string; value: string }[] = [
  { label: 'Dine In', value: 'DINE_IN' },
  { label: 'Delivery', value: 'DELIVERY' },
  { label: 'Pickup', value: 'TAKE_AWAY' },
  { label: 'Dine In & Pickup', value: 'DINE_IN_TAKE_AWAY' },
  { label: 'Dine In & Delivery', value: 'DINE_IN_DELIVERY' },
  { label: 'Delivery & Pickup', value: 'DELIVERY_TAKE_AWAY' },
  { label: 'Dine In, Delivery & Pickup', value: 'DINE_IN_DELIVERY_TAKE_AWAY' }
]

type IProps = {
  missionID: string
}

const style = {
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
  }
}

const uniqueArrayOfObject = (object: any) =>
  object.filter((value: any, index: number) => {
    return index === object.findIndex((o: any) => value.id === o.id)
  })

export function EditMission(props: IProps) {
  const { missionID } = props

  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const filter = createFilterOptions()
  const mutation = useEditMission({ missionID })
  const mutationAddTask = useAddTask()
  const mutationDelete = useDeleteTasks()
  const { data: listTier } = useGetListTier()
  const { data: listVoucherCode } = useGetAllVoucherCode()
  const { data: listVoucherActive } = useGetListVoucherActive()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: dataDetailMission, refetch } = useGetDetailMission({ missionID })
  const mutationExport = useExportReportNotification({ missionID: missionID })

  const [taskSelected, setTaskSelected] = useState<any>()
  const { data: dataDetailTask } = useGetDetailTasks({ tasksId: taskSelected?.original?.id })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsMission>()

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [tasks, setTasks] = useState<any>(() => [])
  const [automaticValue, setAutomaticValue] = useState<any>(() => [])
  const [openModalTask, setOpenModalTask] = useState<boolean>(false)
  const [openModalUpdateTask, setOpenModalUpdateTask] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModalAutomatic, setOpenModalAutomatic] = useState<boolean>(false)
  const [openModalDuplicateTask, setOpenModalDuplicateTask] = useState<boolean>(false)

  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const [exVouchersValue, setExVouchersValue] = useState<any>([])
  const [validFromValue, setValidFromValue] = useState<any>('')
  const [isNoReward, setIsNoReward] = useState<boolean>(false)
  const [isRewardVoucher, setIsRewardVoucher] = useState<boolean>(false)

  //USE EFFECT
  useEffect(() => {
    if (!isEmpty(dataDetailMission?.data) && !isEmpty(listCustomerGroup?.data) && !isEmpty(listTier?.data)) {
      setValue('missionName', dataDetailMission?.data?.missionName)
      setValue('missionType', dataDetailMission?.data?.missionType)
      setValue('missionStructure', dataDetailMission?.data?.missionStructure)
      setValue('validFrom', dataDetailMission?.data?.validFrom)
      setValue('validTo', dataDetailMission?.data?.validTo)
      setValue('transactionType', dataDetailMission?.data?.transactionType)
      setValue('expiredDays', dataDetailMission?.data?.expiredDays)
      setLinkImage(dataDetailMission?.data?.imageUrl)
      setValue('description', dataDetailMission?.data?.description)
      setValue('howToPlay', dataDetailMission?.data?.howToPlay)
      setValue('termsAndConditions', dataDetailMission?.data?.termsAndConditions)
      setValue('customerGroups', dataDetailMission?.data?.customerGroups ?? [])
      setGroupValue(
        dataDetailMission?.data?.customerGroups?.length
          ? listCustomerGroup?.data?.filter((e: any) =>
              dataDetailMission?.data?.customerGroups?.find((f: any) => e?.id === f?.id)
            )
          : [{ groupName: 'Select All' }]
      )
      setValue('customerTiers', dataDetailMission?.data?.customerTiers ?? [])
      setTierValue(
        dataDetailMission?.data?.customerTiers?.length
          ? listTier?.data?.filter((e: any) =>
              dataDetailMission?.data?.customerTiers?.find((f: any) => e?.id === f?.id)
            )
          : ['Select All']
      )
      setValue('notifications', dataDetailMission?.data?.notifications ?? [])
      setAutomaticValue(dataDetailMission?.data?.notifications)
      setValue('excludeCustomerGroups', dataDetailMission?.data?.excludeCustomerGroups ?? [])
      setValue('excludeVouchers', dataDetailMission?.data?.excludeVouchers ?? [])
      setExVouchersValue(
        size(dataDetailMission?.data?.excludeVouchers) === size(listVoucherActive?.data)
          ? ['Select All']
          : listVoucherActive?.data
              ?.map((e: any) => ({ ...e, voucherLabel: `${e?.voucherCode} - ${e?.voucherName}` }))
              ?.filter((e: any) => dataDetailMission?.data?.excludeVouchers?.find((f: any) => e?.voucherId === f?.id))
      )
      setValue('rewardType', dataDetailMission?.data?.rewardType)
      setIsNoReward(dataDetailMission?.data?.rewardType === 'NO_REWARD')
      setIsRewardVoucher(dataDetailMission?.data?.rewardType === 'VOUCHER')
      setValue('rewardTypeValue', dataDetailMission?.data?.rewardTypeValue)
      setValue('bufferTime', dataDetailMission?.data?.bufferTime)
      setTasks(dataDetailMission?.data?.tasks)
      setValidFromValue(dataDetailMission?.data?.validFrom)
    }
  }, [dataDetailMission?.data, listCustomerGroup?.data, listTier?.data, listVoucherActive?.data, setValue])

  //FUNCTIONS
  const toggleModalTask = useCallback(() => {
    setOpenModalTask(!openModalTask)
  }, [openModalTask])

  const toggleModalAutomatic = useCallback(() => {
    setOpenModalAutomatic(!openModalAutomatic)
  }, [openModalAutomatic])

  const toggleModalUpdateTask = useCallback(() => {
    setOpenModalUpdateTask(!openModalUpdateTask)
  }, [openModalUpdateTask])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalDuplicateTask = useCallback(() => {
    setOpenModalDuplicateTask(!openModalDuplicateTask)
  }, [openModalDuplicateTask])

  const handleAddAutomatic = useCallback(() => {
    toggleModalAutomatic()
  }, [toggleModalAutomatic])

  const handleOpenModalDetail = useCallback(
    (row: MRT_Row<IPropsTask>) => {
      setTaskSelected(row)
      toggleModalUpdateTask()
    },
    [toggleModalUpdateTask]
  )

  const handleOpenModalDelete = useCallback(
    (row: MRT_Row<IPropsTask>) => {
      setTaskSelected(row)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleOpenModalDuplicateTask = useCallback(
    (row: MRT_Row<IPropsTask>) => {
      setTaskSelected(row)
      toggleModalDuplicateTask()
    },
    [toggleModalDuplicateTask]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.groupName === 'Select All')) {
        setGroupValue([{ groupName: 'Select All' }])
        setValue('customerGroups', [])
      } else {
        setGroupValue(values?.map((e: any) => e))
        setValue(
          'customerGroups',
          values?.map((e: any) => e)
        )
      }
    },
    [setValue]
  )

  const onChangeTier = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setTierValue(['Select All'])
        setValue('customerTiers', [])
      } else {
        setTierValue(values?.map((e: any) => e))
        setValue(
          'customerTiers',
          values?.map((e: any) => e)
        )
      }
    },
    [setValue]
  )

  const onChangeExcludeVouchers = useCallback(
    (values: any) => {
      if (values?.some((e: string) => e === 'Select All')) {
        setExVouchersValue(['Select All'])
        setValue(
          'excludeVouchers',
          listVoucherActive?.data?.map((e: any) => ({ id: e?.voucherId, name: e?.voucherName }))
        )
      } else {
        setExVouchersValue(values?.map((e: any) => e))
        setValue(
          'excludeVouchers',
          values?.map((e: any) => ({ id: e?.voucherId ?? e?.id, name: e?.voucherName ?? e?.name }))
        )
      }
    },
    [listVoucherActive?.data, setValue]
  )

  const handleAddTask = useCallback(() => {
    if (tasks.length > 19) {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Maximal 20 Task'
        })
      )
    } else {
      toggleModalTask()
    }
  }, [dispatch, tasks, toggleModalTask])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <Button
            disabled={dataDetailMission?.data?.status !== 'DRAFT'}
            color='primary'
            onClick={handleAddTask}
            variant='contained'
          >
            Add Task
          </Button>
        )}
      </Box>
    )
  }, [ability, dataDetailMission?.data?.status, handleAddTask, router.pathname])

  const onSubmitAddAutomatic = useCallback(
    (val: any) => {
      setAutomaticValue(val?.additionalDatas)
      toggleModalAutomatic()
    },
    [toggleModalAutomatic]
  )

  const onSubmitAddTask = useCallback(
    (val: any) => {
      toggleModalTask()
      setTasks((prev: IPropsTask[]) => [...prev, val])
    },
    [toggleModalTask]
  )

  const onSubmitUpdateTask = useCallback(
    (val: any) => {
      tasks[taskSelected?.index as any] = val
      setTasks([...tasks])
      toggleModalUpdateTask()
    },
    [taskSelected?.index, tasks, toggleModalUpdateTask]
  )

  const onSubmitDuplicateTask = useCallback(() => {
    const dataTaskSelected = tasks.find((e: any) => e.id === taskSelected?.original?.id)
    try {
      mutationAddTask.mutate(
        { ...dataDetailTask?.data, taskName: `Copy Of ${dataDetailTask?.data?.taskName}` },
        {
          onSuccess(data: any) {
            if (data) {
              setTasks((prev: IPropsTask[]) => [
                ...prev,
                { ...dataTaskSelected, id: data?.data?.id, taskName: `Copy Of ${dataDetailTask?.data?.taskName}` }
              ])
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Duplicate Task'
                })
              )
              toggleModalDuplicateTask()
            }
          },
          onError(err: any) {
            console.log('<<err duplicate task', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Duplicate Task'
              })
            )
          }
        }
      )
    } catch (error: any) {
      console.log('<<error duplicate task', error)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: error?.response?.data?.message ?? 'Error Duplicate Task'
        })
      )
    }
  }, [dataDetailTask?.data, dispatch, mutationAddTask, taskSelected?.original?.id, tasks, toggleModalDuplicateTask])

  const onSubmitDelete = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          tasksId: taskSelected?.original?.id
        },
        {
          onSuccess(data: any) {
            if (data) {
              setTaskSelected(undefined)
              tasks.splice(taskSelected?.index, 1)
              setTasks([...tasks])
              toggleModalDelete()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Task'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<err delete task', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Delete Task'
              })
            )
          }
        }
      )
    } catch (error: any) {
      console.log('<<error delete task', error)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: error?.response?.data?.message ?? 'Error Delete Task'
        })
      )
    }
  }, [dispatch, mutationDelete, taskSelected?.index, taskSelected?.original?.id, tasks, toggleModalDelete])

  const onExportFile = useCallback(() => {
    mutationExport.mutate(
      {
        type: 'CSV'
      },
      {
        onSuccess(response: any) {
          if (response) {
            const fileName = `report_notification_mission.csv`
            const url = window.URL.createObjectURL(new Blob([response?.data]))
            const link = document.createElement('a')
            link.href = url
            link.setAttribute('download', fileName)
            document.body.appendChild(link)
            link.click()
          } else {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Error Export'
              })
            )
          }
        }
      }
    )
  }, [mutationExport, dispatch])

  const onSubmitError = useCallback(() => {
    window.scrollTo({
      top: 0
    })
  }, [])

  const onSubmit = useCallback(
    (val: IPropsMission, status: string) => {
      if (!linkImage) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
      }
      if (moment(val?.validTo).format('YYYY-MM-DD HH:mm:ss') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm:ss')) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Invalid Mission Active Period'
          })
        )
      }
      if (tasks.length === 0) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Add Minimal 1 Task'
          })
        )
      }
      mutation.mutate(
        {
          ...val,
          rewardType: rewardTypeOptions.find(e => e.label === val?.rewardType || e.value === val?.rewardType)?.value,
          missionType: missionTypeOptions.find((x: any) => x?.label === val.missionType || x?.value === val.missionType)
            ?.value,
          missionStructure: missionStructureOptions.find(
            (x: any) => x?.label === val.missionStructure || x?.value === val.missionStructure
          )?.value,
          transactionType: transactionOptions.find(
            e => e.label === val?.transactionType || e.value === val?.transactionType
          )?.value,
          validFrom: moment(val?.validFrom).format('YYYY-MM-DD HH:mm:ss'),
          validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm:ss'),
          imageUrl: linkImage?.data?.data?.link ? linkImage?.data?.data?.link : linkImage ?? null,
          customerGroups:
            val.customerGroups.length === listCustomerGroup?.data.length
              ? []
              : val?.customerGroups?.map((e: any) => ({ id: e?.id, name: e?.name ?? e?.groupName })) ?? [],
          customerTiers:
            val.customerTiers.length === listTier?.data.length
              ? []
              : val.customerTiers?.map((e: any) => ({ id: e?.id, name: e?.name ?? e?.tierName })) ?? [],
          excludeCustomerGroups:
            val?.excludeCustomerGroups?.map((e: any) => ({
              id: e?.id,
              name: e?.groupName ?? e?.name
            })) ?? [],
          excludeVouchers: uniqueArrayOfObject(val?.excludeVouchers ?? []) ?? [],
          rewardTypeValue: !isNoReward ? val?.rewardTypeValue?.toString().split('-')[0].trim() : '',
          status: status ? status : val.status ? val.status : 'ACTIVE',
          taskIds: tasks.map((e: IPropsTask) => e?.id),
          notifications: automaticValue
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/mission`)
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Edit Mission'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<err submit', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Edit Mission'
              })
            )
          }
        }
      )
    },
    [
      dispatch,
      isNoReward,
      automaticValue,
      linkImage,
      listCustomerGroup?.data,
      listTier?.data,
      mutation,
      refetch,
      router,
      tasks
    ]
  )

  const RenderForm = useMemo(() => {
    if (!dataDetailMission?.data || !listVoucherCode || !listVoucherActive?.data)
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )

    return (
      <>
        <form>
          <Card>
            <CardHeader title='Edit Mission' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Mission Name'
                    fullWidth
                    sx={style}
                    placeholder='Enter Mission Name'
                    {...register('missionName', {
                      required: 'This is required'
                    })}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    color='error'
                    error={get(errors, 'missionName.message', '') === '' ? false : true}
                    helperText={get(errors, 'missionName.message', undefined)}
                    defaultValue={dataDetailMission?.data?.missionName}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    sx={style}
                    options={missionTypeOptions ?? []}
                    fullWidth
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    defaultValue={
                      missionTypeOptions[
                        missionTypeOptions?.findIndex((x: any) => x.value === dataDetailMission?.data?.missionType) ?? 0
                      ]
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('missionType', {
                          required: 'This is required.'
                        })}
                        sx={style}
                        className='form-control'
                        placeholder='Choose Mission Type'
                        size='small'
                        color='error'
                        label='Mission Type'
                        error={get(errors, 'missionType.message', '') === '' ? false : true}
                        helperText={get(errors, 'missionType.message', undefined)}
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={missionStructureOptions ?? []}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    defaultValue={
                      missionStructureOptions[
                        missionStructureOptions?.findIndex(
                          (x: any) => x.value === dataDetailMission?.data?.missionStructure
                        ) ?? 0
                      ]
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('missionStructure', {
                          required: 'This is required.'
                        })}
                        sx={style}
                        className='form-control'
                        placeholder='Choose Mission Structure'
                        size='small'
                        color='error'
                        label='Mission Structure '
                        error={get(errors, 'missionStructure.message', '') === '' ? false : true}
                        helperText={get(errors, 'missionStructure.message', undefined)}
                        InputLabelProps={{ shrink: true }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    {...register('validFrom', {
                      required: 'This is required.'
                    })}
                    size='small'
                    onChange={(e: any) => {
                      setValidFromValue(e.target.value)
                    }}
                    id='datetime-local'
                    label='Valid From'
                    type='datetime-local'
                    fullWidth
                    sx={style}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    defaultValue={dataDetailMission?.data?.validFrom}
                    InputLabelProps={{
                      shrink: true
                    }}
                    inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    color='error'
                    error={get(errors, 'validFrom.message', '') === '' ? false : true}
                    helperText={get(errors, 'validFrom.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    {...register('validTo', {
                      required: 'This is required.'
                    })}
                    size='small'
                    id='datetime-local'
                    label='Valid To'
                    type='datetime-local'
                    fullWidth
                    defaultValue={dataDetailMission?.data?.validTo}
                    sx={style}
                    InputLabelProps={{
                      shrink: true
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    inputProps={{ min: moment(validFromValue).format('YYYY-MM-DD HH:mm') }}
                    color='error'
                    error={get(errors, 'validTo.message', '') === '' ? false : true}
                    helperText={get(errors, 'validTo.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={transactionOptions || []}
                    defaultValue={
                      transactionOptions[
                        transactionOptions?.findIndex(
                          (x: any) => x.value === dataDetailMission?.data?.transactionType
                        ) ?? 0
                      ]
                    }
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('transactionType', {
                          required: 'This is required.'
                        })}
                        sx={style}
                        className='form-control'
                        placeholder='Choose Transaction Type'
                        size='small'
                        color='error'
                        label='Transaction Type '
                        error={get(errors, 'transactionType.message', '') === '' ? false : true}
                        helperText={get(errors, 'transactionType.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <NumericFormat
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label='Expired Days'
                    placeholder='Enter Expired Days'
                    InputLabelProps={{ shrink: true }}
                    defaultValue={dataDetailMission?.data?.expiredDays}
                    thousandSeparator='.'
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <Typography
                            sx={{
                              color: '#9ea0ab'
                            }}
                          >
                            Days
                          </Typography>
                        </InputAdornment>
                      )
                    }}
                    decimalSeparator=','
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    onValueChange={val => setValue('expiredDays', val.floatValue)}
                    {...register('expiredDays', {
                      required: 'This is required',
                      validate: value => value !== '0' || 'Value 0 not valid'
                    })}
                    color='error'
                    sx={style}
                    error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                  />
                </Grid>
                <Grid item xs={12} md={!isNoReward ? 6 : 12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    onChange={(_, values: any) => {
                      setIsNoReward(values?.value === 'NO_REWARD')
                      setIsRewardVoucher(values?.value === 'VOUCHER')
                    }}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    defaultValue={
                      rewardTypeOptions[
                        rewardTypeOptions?.findIndex((x: any) => x.value === dataDetailMission?.data?.rewardType) ?? 0
                      ]
                    }
                    options={rewardTypeOptions}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('rewardType', {
                          required: 'This is required.'
                        })}
                        sx={style}
                        className='form-control'
                        placeholder='Choose Reward Type'
                        size='small'
                        color='error'
                        label='Reward Type '
                        error={get(errors, 'rewardType.message', '') === '' ? false : true}
                        helperText={get(errors, 'rewardType.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                {!isRewardVoucher && (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Amount'
                      {...register('rewardTypeValue', {
                        required: !isNoReward && 'This Is Required'
                      })}
                      sx={{ display: `${isNoReward ? 'none' : 'block'}` }}
                      value={isRewardVoucher ? '' : dataDetailMission?.data?.rewardTypeValue}
                      placeholder='Amount'
                      customInput={TextField}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      onValueChange={val => setValue('rewardTypeValue', val.floatValue)}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      color='error'
                      error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                    />
                    {errors?.rewardTypeValue && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.rewardTypeValue?.message}</>
                      </FormHelperText>
                    )}
                  </Grid>
                )}
                {isRewardVoucher && (
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      disablePortal
                      id='combo-box-demo'
                      options={
                        listVoucherCode?.map((e: any) => ({
                          voucherId: e?.voucherId,
                          voucherCode: e?.voucherCode,
                          voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                        })) || []
                      }
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      defaultValue={listVoucherCode
                        ?.map((e: any) => ({
                          voucherId: e?.voucherId,
                          voucherCode: e?.voucherCode,
                          voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                        }))
                        ?.find((e: any) => e?.voucherCode === dataDetailMission?.data?.rewardTypeValue)}
                      getOptionLabel={(options: any) => options?.voucherLabel}
                      fullWidth
                      renderInput={params => (
                        <TextField
                          {...params}
                          {...register('rewardTypeValue', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Voucher ID'
                          size='small'
                          color='error'
                          label='Voucher ID '
                          error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors?.rewardTypeValue && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.rewardTypeValue?.message}</>
                      </FormHelperText>
                    )}
                  </Grid>
                )}
                <Grid item xs={12}>
                  <NumericFormat
                    size='small'
                    label='Task Completed Waiting Period'
                    {...register('bufferTime', {
                      required: 'This Is Required'
                    })}
                    sx={style}
                    defaultValue={dataDetailMission?.data?.bufferTime}
                    placeholder='Enter Task Completed Waiting Period'
                    customInput={TextField}
                    onValueChange={val => setValue('bufferTime', val.floatValue)}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end'>
                          <Typography
                            sx={{
                              color: '#9ea0ab'
                            }}
                          >
                            Hours
                          </Typography>
                        </InputAdornment>
                      )
                    }}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      dataDetailMission?.data?.status !== 'DRAFT'
                    }
                    error={get(errors, 'bufferTime.message', '') === '' ? false : true}
                    helperText={get(errors, 'bufferTime.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Image</Typography>
                  <Dropzone
                    setLinkImage={setLinkImage}
                    linkImage={linkImage}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    sx={style}
                    label='Description'
                    placeholder='Enter Description'
                    id='textarea-outlined-static'
                    {...register('description', {
                      required: 'This is required'
                    })}
                    color='error'
                    defaultValue={dataDetailMission?.data?.description}
                    InputLabelProps={{
                      shrink: true
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    sx={style}
                    label='How To Play'
                    placeholder='Enter How To Play'
                    id='textarea-outlined-static'
                    {...register('howToPlay', {
                      required: 'This is required'
                    })}
                    color='error'
                    defaultValue={dataDetailMission?.data?.howToPlay}
                    InputLabelProps={{
                      shrink: true
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'howToPlay.message', '') === '' ? false : true}
                    helperText={get(errors, 'howToPlay.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    sx={style}
                    label='Terms And Conditions'
                    placeholder='Enter Terms And Conditions'
                    id='textarea-outlined-static'
                    {...register('termsAndConditions', {
                      required: 'This is required'
                    })}
                    defaultValue={dataDetailMission?.data?.termsAndConditions}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'termsAndConditions.message', '') === '' ? false : true}
                    helperText={get(errors, 'termsAndConditions.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={listCustomerGroup?.data || []}
                    value={groupValue || []}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return [{ groupName: 'Select All' }, ...filtered]
                    }}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.id}>
                          {option.groupName}
                        </li>
                      )
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={(e, values) => onChangeCustomerGroup(values)}
                    getOptionLabel={(options: any) => options.groupName || options.name || options}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Customer Group'
                        size='small'
                        sx={style}
                        InputLabelProps={{ shrink: true }}
                        label='Customer Group'
                        color='error'
                        error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={listTier?.data || []}
                    onChange={(e, values) => onChangeTier(values)}
                    value={tierValue || []}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    getOptionLabel={(options: any) => options.tierName || options.name || options}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Membership Tier'
                        size='small'
                        sx={style}
                        InputLabelProps={{ shrink: true }}
                        label='Membership Tier'
                        color='error'
                        error={get(errors, 'customerTiers.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={listCustomerGroup?.data || []}
                    onChange={(e, values) => setValue('excludeCustomerGroups', values)}
                    defaultValue={listCustomerGroup?.data?.filter((e: any) =>
                      dataDetailMission?.data?.excludeCustomerGroups?.find((f: any) => e?.id === f?.id)
                    )}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    getOptionLabel={(options: any) => options.groupName || options.name || options}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Customer Group'
                        size='small'
                        sx={style}
                        InputLabelProps={{ shrink: true }}
                        label='Exclude Customer Group'
                        color='error'
                        error={get(errors, 'excludeCustomerGroups.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={
                      listVoucherActive?.data?.map((e: any) => ({
                        ...e,
                        voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                      })) || []
                    }
                    onChange={(e, values) => onChangeExcludeVouchers(values)}
                    value={exVouchersValue}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    getOptionLabel={(options: any) => options.voucherLabel || options}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Voucher'
                        size='small'
                        sx={style}
                        InputLabelProps={{ shrink: true }}
                        label='Exclude Voucher'
                        color='error'
                        error={get(errors, 'excludeVouchers.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Grid item xs={12}>
                    <Button size='medium' variant='contained' onClick={handleAddAutomatic}>
                      add automatic push notification
                    </Button>
                  </Grid>
                )}
                <Grid item xs={12}>
                  {dataDetailMission?.data?.status !== 'DRAFT' && (
                    <Grid item xs={12}>
                      <Typography variant='body2'>Status</Typography>
                      <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                        <RadioGroup
                          sx={{ paddingLeft: 3 }}
                          aria-labelledby='demo-controlled-radio-buttons-group'
                          name='controlled-radio-buttons-group'
                          row
                          defaultValue={dataDetailMission?.data?.status}
                        >
                          <FormControlLabel
                            value={'ACTIVE'}
                            control={
                              <Radio
                                size='small'
                                {...register('status', {
                                  required: 'This is required'
                                })}
                              />
                            }
                            label='Active'
                          />
                          <FormControlLabel
                            value={'INACTIVE'}
                            control={
                              <Radio
                                size='small'
                                {...register('status', {
                                  required: 'This is required'
                                })}
                              />
                            }
                            label='InActive'
                          />
                        </RadioGroup>
                        {errors?.status && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            <>{errors?.status?.message}</>
                          </FormHelperText>
                        )}
                      </FormControl>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          <Card sx={{ mt: '24px' }}>
            <CardHeader title='Tasks' />
            <MaterialReactTable
              columns={columns(
                handleOpenModalDetail,
                handleOpenModalDelete,
                handleOpenModalDuplicateTask,
                dataDetailMission?.data?.status,
                ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
              )}
              data={tasks ?? []}
              enableStickyHeader
              enableStickyFooter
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
              renderTopToolbarCustomActions={renderToolbar}
              autoResetPageIndex={false}
              enableRowOrdering={ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
              enableSorting={false}
              enableRowNumbers
              rowNumberMode='static'
              initialState={{
                showColumnFilters: false,
                density: 'compact',
                columnVisibility: { duplicate: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
              }}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    tasks.splice((hoveredRow as MRT_Row<IPropsTask>).index, 0, tasks.splice(draggingRow.index, 1)[0])
                    setTasks([...tasks])
                  }
                }
              })}
            />
            <ModalAddTask
              openModal={openModalTask}
              toggle={toggleModalTask}
              onSubmitAddTask={(val: any) => onSubmitAddTask(val)}
            />
            {taskSelected !== undefined && (
              <ModalViewTask
                openModal={openModalUpdateTask}
                toggle={toggleModalUpdateTask}
                tasksId={taskSelected?.original?.id}
                isNotDraft={dataDetailMission?.data?.status !== 'DRAFT'}
                onSubmitUpdateTask={(val: any) => onSubmitUpdateTask(val)}
              />
            )}
            <ModalAddAutomatic
              openModal={openModalAutomatic}
              toggle={toggleModalAutomatic}
              automaticValue={automaticValue}
              onExportFile={onExportFile}
              totalTask={dataDetailMission?.data?.tasks.length}
              from={dataDetailMission?.data?.status === 'DRAFT' ? 'Add' : 'View'}
              onSubmitAddAutomatic={(val: any) => onSubmitAddAutomatic(val)}
            />
            <ModalDuplicate
              openModal={openModalDuplicateTask}
              toggle={toggleModalDuplicateTask}
              isLoading={false}
              onSubmitDuplicate={onSubmitDuplicateTask}
            />
            <ModalDeleteTask openModal={openModalDelete} toggle={toggleModalDelete} onSubmitDelete={onSubmitDelete} />
          </Card>
          <Card sx={{ mt: '24px' }}>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 3
                }}
              >
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val, ''), onSubmitError)}
                  >
                    {dataDetailMission?.data?.status === 'DRAFT' ? 'Submit' : 'Save Changes'}
                  </Button>
                )}

                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    router.push(`/mission`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  sx={{
                    display: `${dataDetailMission?.data?.status === 'DRAFT' ? 'block' : 'none'}`
                  }}
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
                >
                  Save As Draft
                </Button>
              )}
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    dataDetailMission?.data,
    listVoucherCode,
    listVoucherActive?.data,
    register,
    ability,
    router,
    errors,
    validFromValue,
    isNoReward,
    isRewardVoucher,
    linkImage,
    listCustomerGroup?.data,
    groupValue,
    listTier?.data,
    tierValue,
    exVouchersValue,
    handleAddAutomatic,
    handleOpenModalDetail,
    handleOpenModalDelete,
    handleOpenModalDuplicateTask,
    tasks,
    renderToolbar,
    openModalTask,
    toggleModalTask,
    taskSelected,
    openModalUpdateTask,
    toggleModalUpdateTask,
    openModalAutomatic,
    toggleModalAutomatic,
    automaticValue,
    onExportFile,
    openModalDuplicateTask,
    toggleModalDuplicateTask,
    onSubmitDuplicateTask,
    openModalDelete,
    toggleModalDelete,
    onSubmitDelete,
    mutation?.isLoading,
    handleSubmit,
    setValue,
    filter,
    onChangeCustomerGroup,
    onChangeTier,
    onChangeExcludeVouchers,
    onSubmitAddTask,
    onSubmitUpdateTask,
    onSubmitAddAutomatic,
    onSubmit,
    onSubmitError
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditMission
