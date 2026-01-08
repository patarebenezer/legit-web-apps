import React, { useMemo, useState, useCallback } from 'react'
import { useRouter } from 'next/router'
//hook
import { useForm } from 'react-hook-form'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useAddTask,
  useAddMission,
  useDeleteTasks,
  useGetListTier,
  useGetDetailTasks,
  useGetAllVoucherCode,
  useGetListVoucherActive,
  useGetListCustomerGroup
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
  createFilterOptions
} from '@mui/material'
//third party
import { get } from 'lodash'
import moment from 'moment'
import { NumericFormat } from 'react-number-format'
//componentes
import columns from './columnTask'
import { Dropzone, ModalAddAutomatic, ModalViewTask } from 'src/components'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { ModalAddTask, ModalDeleteTask, ModalDuplicate } from 'src/components'
import * as Utils from '@backoffice/utils'

//options dropdown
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

const DEFAULT_VALUE = {
  missionName: '',
  missionType: '',
  missionStructure: '',
  validFrom: '',
  validTo: '',
  expiredDays: 365,
  imageUrl: '',
  howToPlay: '',
  termsAndConditions: '',
  status: '',
  customerGroups: [],
  customerTiers: [],
  excludeCustomerGroups: [],
  rewardType: '',
  taskIds: []
}

const uniqueArrayOfObject = (object: any) =>
  object.filter((value: any, index: number) => {
    return index === object.findIndex((o: any) => value.id === o.id)
  })

export function AddMission() {
  //QUERY
  const router = useRouter()
  const mutation = useAddMission()
  const mutationAddTask = useAddTask()
  const mutationDelete = useDeleteTasks()
  const dispatch = useAppDispatch()
  const filter = createFilterOptions()
  const { data: listTier } = useGetListTier()
  const { data: listVoucherCode } = useGetAllVoucherCode()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const { data: listVoucherActive } = useGetListVoucherActive()

  const [taskSelected, setTaskSelected] = useState<any>()
  const { data: dataDetailTask } = useGetDetailTasks({ tasksId: taskSelected?.original?.id })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsMission>({
    defaultValues: DEFAULT_VALUE
  })

  //STATE
  const IS_VISIBLE = true
  const [linkImage, setLinkImage] = useState<any>(null)
  const [tasks, setTasks] = useState<any>(() => [])
  const [automaticValue, setAutomaticValue] = useState<any>(() => [])

  const [openModalTask, setOpenModalTask] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModalAutomatic, setOpenModalAutomatic] = useState<boolean>(false)
  const [openModalDuplicateTask, setOpenModalDuplicateTask] = useState<boolean>(false)
  const [openModalUpdateTask, setOpenModalUpdateTask] = useState<boolean>(false)

  const [groupValue, setGroupValue] = useState<any>([])
  const [tierValue, setTierValue] = useState<any>([])
  const [exVouchersValue, setExVouchersValue] = useState<any>([])
  const [validFromValue, setValidFromValue] = useState<any>('')
  const [isNoReward, setIsNoReward] = useState<boolean>(false)
  const [isRewardVoucher, setIsRewardVoucher] = useState<boolean>(false)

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
        setValue('customerGroups', values?.map((e: any) => e))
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
        setValue('customerTiers', values?.map((e: any) => e))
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
        console.log(values)
        setExVouchersValue(values)
        setValue('excludeVouchers', values?.map((e: any) => ({ id: e?.voucherId, name: e?.voucherName })))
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
        <Button color='primary' onClick={handleAddTask} variant='contained'>
          Add Task
        </Button>
      </Box>
    )
  }, [handleAddTask])

  const onSubmitAddTask = useCallback(
    (val: any) => {
      setTasks((prev: IPropsTask[]) => [...prev, val])
      toggleModalTask()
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

  const onSubmitAddAutomatic = useCallback(
    (val: any) => {
      setAutomaticValue(val?.additionalDatas)
      toggleModalAutomatic()
    },
    [toggleModalAutomatic]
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
            console.log('<<error', err)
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
      console.log('<<error', error)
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
            console.log('<<error', err)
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
      console.log('<<error', error)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: error?.response?.data?.message ?? 'Error Delete Task'
        })
      )
    }
  }, [dispatch, mutationDelete, taskSelected?.index, taskSelected?.original?.id, tasks, toggleModalDelete])

  const onSubmitError = useCallback(() => {
    window.scrollTo({
      top: 0
    })
  }, [])

  const onSubmit = useCallback(
    (val: IPropsMission, status: string) => {
      if (moment(val?.validTo).format('YYYY-MM-DD HH:mm:ss') < moment(val?.validFrom).format('YYYY-MM-DD HH:mm:ss')) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Invalid Mission Active Period'
          })
        )
      }
      if (!linkImage) {
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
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
          missionType: missionTypeOptions.find((x: any) => x?.label === val.missionType)?.value,
          missionStructure: missionStructureOptions.find((x: any) => x?.label === val.missionStructure)?.value,
          rewardType: rewardTypeOptions.find(e => e.label === val?.rewardType)?.value,
          rewardTypeValue: !isNoReward ? val?.rewardTypeValue?.toString().split('-')[0].trim() : '',
          validFrom: moment(val?.validFrom).format('YYYY-MM-DD HH:mm:ss'),
          validTo: moment(val.validTo).format('YYYY-MM-DD HH:mm:ss'),
          transactionType: transactionOptions.find(e => e.label === val?.transactionType)?.value,
          imageUrl: linkImage?.data?.data?.link ?? null,
          status,
          customerGroups:
            val.customerGroups.length === listCustomerGroup?.data.length
              ? []
              : val.customerGroups?.map((e: any) => ({ id: e?.id, name: e?.groupName })) ?? [],
          customerTiers:
            val.customerTiers.length === listTier?.data.length
              ? []
              : val.customerTiers?.map((e: any) => ({ id: e?.id, name: e?.tierName })) ?? [],
          excludeCustomerGroups: val?.excludeCustomerGroups?.map((e: any) => ({ id: e?.id, name: e?.groupName })) ?? [],
          excludeVouchers: uniqueArrayOfObject(val?.excludeVouchers ?? []) ?? [],
          taskIds: tasks?.map((e: IPropsTask) => e?.id),
          notifications: automaticValue
        },
        {
          onSuccess(data: any) {
            if (data) {
              router.push(`/mission`)
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Mission'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Add Mission'
              })
            )
          }
        }
      )
    },
    [dispatch, isNoReward, linkImage, automaticValue, listCustomerGroup?.data, listTier?.data, mutation, router, tasks]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <form>
          <Card>
            <CardHeader title='Add Mission' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Mission Name'
                    fullWidth
                    placeholder='Enter Mission Name'
                    {...register('missionName', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'missionName.message', '') === '' ? false : true}
                    helperText={get(errors, 'missionName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={missionTypeOptions}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('missionType', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Mission Type'
                        size='small'
                        color='error'
                        label='Mission Type '
                        error={get(errors, 'missionType.message', '') === '' ? false : true}
                        helperText={get(errors, 'missionType.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={missionStructureOptions}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('missionStructure', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Mission Structure'
                        size='small'
                        color='error'
                        label='Mission Structure '
                        error={get(errors, 'missionStructure.message', '') === '' ? false : true}
                        helperText={get(errors, 'missionStructure.message', undefined)}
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
                    onChange={(e: any) => setValidFromValue(e.target.value)}
                    id='datetime-local'
                    label='Valid From'
                    type='datetime-local'
                    fullWidth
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
                    disabled={validFromValue === ''}
                    InputLabelProps={{
                      shrink: true
                    }}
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
                    options={transactionOptions}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('transactionType', {
                          required: 'This is required.'
                        })}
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
                    onValueChange={val => setValue('expiredDays', val.floatValue)}
                    {...register('expiredDays', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                    helperText={get(errors, 'expiredDays.message', undefined)}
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
                    options={rewardTypeOptions}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('rewardType', {
                          required: 'This is required.'
                        })}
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
                {!isRewardVoucher && (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label='Amount'
                      {...register('rewardTypeValue', {
                        required: !isNoReward && 'This Is Required'
                      })}
                      sx={{ display: `${isNoReward ? 'none' : 'block'}` }}
                      placeholder='Enter Amount'
                      customInput={TextField}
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
                <Grid item xs={12}>
                  <NumericFormat
                    size='small'
                    label='Task Completed Waiting Period'
                    {...register('bufferTime', {
                      required: 'This Is Required'
                    })}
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
                    error={get(errors, 'bufferTime.message', '') === '' ? false : true}
                    helperText={get(errors, 'bufferTime.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Image</Typography>
                  <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    label='Description'
                    placeholder='Enter Description'
                    id='textarea-outlined-static'
                    {...register('description', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    label='How To Play'
                    placeholder='Enter How To Play'
                    id='textarea-outlined-static'
                    {...register('howToPlay', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'howToPlay.message', '') === '' ? false : true}
                    helperText={get(errors, 'howToPlay.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    rows={4}
                    multiline
                    fullWidth
                    label='Terms And Conditions'
                    placeholder='Enter Terms And Conditions'
                    id='textarea-outlined-static'
                    {...register('termsAndConditions', {
                      required: 'This is required'
                    })}
                    color='error'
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
                    onChange={(e, values) => onChangeCustomerGroup(values)}
                    getOptionLabel={(options: any) => options.groupName || options}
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
                    value={groupValue}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Customer Group'
                        size='small'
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
                    getOptionLabel={(options: any) => options.tierName || options}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    value={tierValue}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Membership Tier'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Membership Tier'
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
                    options={listCustomerGroup?.data || []}
                    onChange={(e, values) => setValue('excludeCustomerGroups', values)}
                    getOptionLabel={(options: any) => options.groupName}
                    fullWidth
                    defaultValue={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Customer Group'
                        size='small'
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
                    onChange={(_, values) => onChangeExcludeVouchers(values)}
                    getOptionLabel={(options: any) => options.voucherLabel || options}
                    fullWidth
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return ['Select All', ...filtered]
                    }}
                    value={exVouchersValue}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Voucher'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Exclude Voucher'
                        color='error'
                        error={get(errors, 'excludeVouchers.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button size='medium' variant='contained' onClick={handleAddAutomatic}>
                    add automatic push notification
                  </Button>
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
                'DRAFT',
                IS_VISIBLE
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
              enableRowOrdering
              enableRowNumbers
              rowNumberMode='static'
              enableSorting={false}
              initialState={{
                showColumnFilters: false,
                density: 'compact'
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
                <Button
                  size='medium'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'), onSubmitError)}
                >
                  Submit
                </Button>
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
              <Button
                size='medium'
                color='secondary'
                variant='outlined'
                disabled={mutation?.isLoading}
                onClick={handleSubmit(val => onSubmit(val, 'DRAFT'), onSubmitError)}
              >
                Save As Draft
              </Button>
            </CardContent>
          </Card>
        </form>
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
            isNotDraft={false}
            onSubmitUpdateTask={(val: any) => onSubmitUpdateTask(val)}
          />
        )}
        <ModalAddAutomatic
          openModal={openModalAutomatic}
          toggle={toggleModalAutomatic}
          automaticValue={automaticValue}
          from={'Add'}
          totalTask={tasks.length}
          onSubmitAddAutomatic={(val: any) => onSubmitAddAutomatic(val)}
        />
        <ModalDuplicate
          openModal={openModalDuplicateTask}
          toggle={toggleModalDuplicateTask}
          isLoading={false}
          onSubmitDuplicate={onSubmitDuplicateTask}
        />
        <ModalDeleteTask openModal={openModalDelete} toggle={toggleModalDelete} onSubmitDelete={onSubmitDelete} />
      </>
    )
  }, [
    register,
    errors,
    validFromValue,
    isNoReward,
    isRewardVoucher,
    listVoucherCode,
    linkImage,
    listCustomerGroup?.data,
    groupValue,
    listTier?.data,
    tierValue,
    exVouchersValue,
    listVoucherActive?.data,
    handleAddAutomatic,
    handleOpenModalDetail,
    handleOpenModalDelete,
    handleOpenModalDuplicateTask,
    IS_VISIBLE,
    tasks,
    renderToolbar,
    mutation?.isLoading,
    handleSubmit,
    openModalTask,
    toggleModalTask,
    taskSelected,
    openModalUpdateTask,
    toggleModalUpdateTask,
    openModalAutomatic,
    toggleModalAutomatic,
    automaticValue,
    openModalDuplicateTask,
    toggleModalDuplicateTask,
    onSubmitDuplicateTask,
    openModalDelete,
    toggleModalDelete,
    onSubmitDelete,
    setValue,
    onChangeCustomerGroup,
    filter,
    onChangeTier,
    onChangeExcludeVouchers,
    onSubmit,
    onSubmitError,
    router,
    onSubmitAddTask,
    onSubmitUpdateTask,
    onSubmitAddAutomatic
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddMission
