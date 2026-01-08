import { FC, useMemo, useState, useCallback, useEffect, useContext } from 'react'
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Button,
  Typography,
  Breadcrumbs,
  LinearProgress,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText
} from '@mui/material'
import Link from 'next/link'
import Autocomplete from '@mui/material/Autocomplete'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import * as Utils from '@backoffice/utils'
import { get, isEmpty } from 'lodash'
import { NavigateNext, Save } from '@mui/icons-material'
import useUpdateARCharacters from 'src/hooks/useUpdateARCharacters'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IFormInput, IPropsDetailARCharacters } from 'src/types'
import {
  useGetDetailARCharacters,
  useGetListCharacter,
  useGetListCoins,
  useGetListEvent,
  useGetListPOSVoucher,
  useGetListRewards,
  useGetListVoucher
} from 'src/hooks'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { startCase, camelCase } from 'lodash'
import { ModalConfirm } from 'src/components/ModalConfirm'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      CMS
    </Typography>
  </Link>,
  <Link passHref href='/characters-ar'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      AR Characters
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='500'>
    Edit AR Characters
  </Typography>
]

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const toSnakeCase = (str: any) => {
  return str.toUpperCase().replace(/\s+/g, '_')
}

const MainPage: FC<IPropsDetailARCharacters> = props => {
  const { arId, status } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: listEvent } = useGetListEvent()
  const { data: listRewards } = useGetListRewards()
  const { data: listVoucher } = useGetListVoucher()
  const { data: listCoins } = useGetListCoins()
  const { data: listPOSVoucher } = useGetListPOSVoucher()
  const { data: listCharacter } = useGetListCharacter()
  const [isRewards, setIsRewards] = useState<string>('')
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const toggleModalConfirm = () => {
    setIsModalConfirmOpen(prev => !prev)
  }
  const { data: dataDetailARCharacters, refetch } = useGetDetailARCharacters({ characterId: arId })
  const mutation = useUpdateARCharacters({ characterId: arId })
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors }
  } = useForm<IFormInput>()

  useEffect(() => {
    if (
      !isEmpty(dataDetailARCharacters?.data) ||
      !listCharacter ||
      !listCoins?.data ||
      !listEvent ||
      !listPOSVoucher ||
      !listRewards ||
      !listVoucher
    ) {
      setValue('name', dataDetailARCharacters?.data?.name)
      setValue('eventId', dataDetailARCharacters?.data?.eventId)
      setValue('characterId', dataDetailARCharacters?.data?.characterName)
      setValue('coinId', dataDetailARCharacters?.data?.coinId)
      setValue('killCount', dataDetailARCharacters?.data?.killCount)
      setValue('rewardType', dataDetailARCharacters?.data?.rewardType)
      setIsRewards(dataDetailARCharacters?.data?.rewardType)
      setValue('rewardTypeValue', dataDetailARCharacters?.data?.rewardTypeValue)
      setValue('voucherId', dataDetailARCharacters?.data?.voucherId)
      setValue('status', status)
    }
  }, [
    dataDetailARCharacters?.data,
    listCharacter,
    listCoins?.data,
    listEvent,
    listPOSVoucher,
    listRewards,
    listVoucher,
    setValue,
    status
  ])

  const watchState = watch()

  const onConfirm = useCallback(
    (val: any) => {
      if (Number(val?.killCount) === 0) {
        setIsModalConfirmOpen(false)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Minimal Kill Count 1'
          })
        )
      }
      if (Number(val?.killCount) > 100) {
        setIsModalConfirmOpen(false)
        return dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Maximal Kill Count 100'
          })
        )
      }
      if (toSnakeCase(val?.rewardType) === 'TOKEN' || toSnakeCase(val?.rewardType) === 'COINS') {
        if (Number(val?.rewardTypeValue) === 0) {
          setIsModalConfirmOpen(false)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Minimal Amount 1'
            })
          )
        }
      }
      toggleModalConfirm()
    },
    [dispatch]
  )

  const onSubmit = useCallback(
    (val: IFormInput, statusAR: string) => {
      try {
        if (isModalConfirmOpen) {
          setIsModalConfirmOpen(false)
        }
        mutation.mutate(
          {
            name: val?.name,
            status:
              statusAR === 'ACTIVE' && val?.status === 'ACTIVE'
                ? 'ACTIVE'
                : statusAR === 'ACTIVE' && status === 'DRAFT'
                ? 'ACTIVE'
                : statusAR === 'ACTIVE' && val?.status === 'INACTIVE'
                ? 'INACTIVE'
                : statusAR,
            rewardType: toSnakeCase(val?.rewardType),
            rewardTypeValue: val?.rewardTypeValue ?? '',
            killCount: val?.killCount ?? null,
            eventId:
              toSnakeCase(val?.rewardType) === 'TOKEN'
                ? listEvent?.find((e: any) => e?.name === val.eventId)?.id
                  ? listEvent?.find((e: any) => e?.name === val.eventId)?.id
                  : listEvent?.find((e: any) => e?.id === val.eventId)?.id
                : '' ?? '',
            coinId:
              toSnakeCase(val?.rewardType) === 'COINS'
                ? listCoins?.data?.find((e: any) => e?.name === val.coinId)?.id
                  ? listCoins?.data?.find((e: any) => e?.name === val.coinId)?.id
                  : listCoins?.data?.find((e: any) => e?.id === val.coinId)?.id
                : '' ?? '',
            characterId: listCharacter?.find((e: any) => e?.name === val.characterId)?.characterId ?? '',
            voucherId:
              toSnakeCase(val?.rewardType) === 'VOUCHER' || toSnakeCase(val?.rewardType) === 'POS_VOUCHER'
                ? val?.voucherId
                : '' ?? ''
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/characters-ar')
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Edit AR Characters'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Submit'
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
            msg: error?.response?.data?.message ?? 'Error Submit'
          })
        )
      }
    },
    [isModalConfirmOpen, mutation, status, listEvent, listCoins?.data, listCharacter, dispatch, router, refetch]
  )

  const onChangeVoucher = useCallback(
    (values: any) => {
      if (values) {
        setValue('rewardTypeValue', values.voucherName)
        setValue('voucherId', values.voucherId)
      }
    },
    [setValue]
  )

  const onChangePOSVoucher = useCallback(
    (values: any) => {
      if (values) {
        setValue('rewardTypeValue', values.voucherName)
        setValue('voucherId', values.id)
      }
    },
    [setValue]
  )

  const onChangeEvent = useCallback(
    (values: any) => {
      if (values) {
        setValue('eventId', values.id)
      }
    },
    [setValue]
  )

  const onChangeCoin = useCallback(
    (values: any) => {
      if (values) {
        setValue('coinId', values.id)
      }
    },
    [setValue]
  )

  const RenderMain = useMemo(() => {
    if (
      isEmpty(dataDetailARCharacters?.data) ||
      !listCharacter ||
      !listCoins?.data ||
      !listEvent ||
      !listPOSVoucher ||
      !listRewards ||
      !listVoucher
    )
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between'
            }}
          >
            <CardHeader title='Edit Character' />
            <Box
              sx={{
                backgroundColor: status === 'ACTIVE' ? '#eefbe5' : status === 'INACTIVE' ? '#6e7081' : '#f3eada',
                borderRadius: '16px',
                color: status === 'ACTIVE' ? '#72e128' : status === 'INACTIVE' ? '#efeff0' : '#fdb528',
                width: '9ch',
                height: '28px',
                mt: 3,
                mr: 3,
                textAlign: 'center',
                alignItems: 'center'
              }}
            >
              {status === 'ACTIVE' ? (
                <span>Active</span>
              ) : status === 'INACTIVE' ? (
                <span>InActive</span>
              ) : status === 'DRAFT' ? (
                <span>Draft</span>
              ) : (
                <span>-</span>
              )}
            </Box>
          </Box>
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    size='small'
                    label='Character Name'
                    placeholder='Enter Character Name'
                    fullWidth
                    {...register('name', { required: 'This is required.' })}
                    color='error'
                    InputLabelProps={{
                      shrink: true
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'name.message', '') === '' ? false : true}
                    helperText={get(errors, 'name.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}></Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listCharacter || []}
                    fullWidth
                    getOptionLabel={(options: any) => options?.name}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    value={
                      dataDetailARCharacters?.data?.characterId
                        ? listCharacter?.find(
                            (_f: any) => _f?.characterId === dataDetailARCharacters?.data?.characterId
                          )
                        : []
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('characterId', { required: 'This is required.' })}
                        className='form-control'
                        label='Assets'
                        placeholder='Choose Assets'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'characterId.message', '') === '' ? false : true}
                        helperText={get(errors, 'characterId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}></Grid>
                <Grid item xs={12} sm={6}>
                  <NumericFormat
                    size='small'
                    label={`Kill Count`}
                    placeholder={`Enter Kill Count`}
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    {...register('killCount', {
                      required: 'This is required.'
                    })}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    value={watchState?.killCount}
                    onKeyPress={(event: any) => {
                      if (!/^[0-9]+$/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    onValueChange={val => {
                      const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                      setValue('killCount', floatValue)
                    }}
                    error={get(errors, 'killCount.message', '') === '' ? false : true}
                    helperText={get(errors, 'killCount.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}></Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listRewards || []}
                    fullWidth
                    onChange={(e, values: any) => {
                      setIsRewards(values)
                    }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    value={isRewards}
                    getOptionLabel={(options: any) => toPascalCase(options)}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('rewardType', { required: 'This is required.' })}
                        className='form-control'
                        label='Reward'
                        placeholder='Choose Reward'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'rewardType.message', '') === '' ? false : true}
                        helperText={get(errors, 'rewardType.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}></Grid>
                {isRewards === 'TOKEN' && (
                  <>
                    <Grid item xs={12} sm={3}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={listEvent || []}
                        getOptionLabel={(options: any) => options?.name}
                        fullWidth
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        defaultValue={
                          listEvent &&
                          listEvent[
                            listEvent?.findIndex((x: any) => x?.id === dataDetailARCharacters?.data?.eventId) ?? 0
                          ]
                        }
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('eventId', { required: isRewards === 'TOKEN' && 'This is required.' })}
                            className='form-control'
                            label='Event'
                            placeholder='Choose Event'
                            size='small'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'eventId.message', '') === '' ? false : true}
                            helperText={get(errors, 'eventId.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      <NumericFormat
                        size='small'
                        label={`Amount`}
                        placeholder={`Enter Amount`}
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        fullWidth
                        color='error'
                        {...register('rewardTypeValue', {
                          required: 'This is required.'
                        })}
                        value={dataDetailARCharacters?.data?.rewardTypeValue}
                        onKeyPress={(event: any) => {
                          if (!/^[0-9]+$/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        onValueChange={val => {
                          const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                          setValue('rewardTypeValue', floatValue)
                        }}
                        error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                        helperText={get(errors, 'rewardTypeValue.message', undefined)}
                      />
                    </Grid>
                  </>
                )}
                {isRewards === 'COINS' && (
                  <>
                    <Grid item xs={12} sm={3}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={listCoins?.data || []}
                        getOptionLabel={(options: any) => options?.name}
                        fullWidth
                        defaultValue={
                          listCoins?.data &&
                          listCoins?.data[
                            listCoins?.data?.findIndex((x: any) => x?.id === dataDetailARCharacters?.data?.coinId) ?? 0
                          ]
                        }
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('coinId', { required: isRewards === 'COINS' && 'This is required.' })}
                            className='form-control'
                            label='Coins Program'
                            placeholder='Choose Coins Program'
                            size='small'
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'coinId.message', '') === '' ? false : true}
                            helperText={get(errors, 'coinId.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                      <NumericFormat
                        size='small'
                        label={`Amount`}
                        placeholder={`Enter Amount`}
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        fullWidth
                        color='error'
                        value={dataDetailARCharacters?.data?.rewardTypeValue}
                        {...register('rewardTypeValue', {
                          required: 'This is required.'
                        })}
                        onKeyPress={(event: any) => {
                          if (!/^[0-9]+$/.test(event.key)) {
                            event.preventDefault()
                          }
                        }}
                        onValueChange={val => {
                          const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                          setValue('rewardTypeValue', floatValue)
                        }}
                        error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                        helperText={get(errors, 'rewardTypeValue.message', undefined)}
                      />
                    </Grid>
                  </>
                )}
                {isRewards === 'VOUCHER' && (
                  <>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={
                          listVoucher?.data?.map((e: any) => ({
                            ...e,
                            voucherLabel: `${e?.voucherCode} - ${e?.voucherName}`
                          })) || []
                        }
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        {...register('rewardTypeValue', {
                          required: isRewards === 'VOUCHER' && 'This is required.'
                        })}
                        onChange={(e, values) => {
                          onChangeVoucher(values)
                          clearErrors('rewardTypeValue')
                        }}
                        defaultValue={listVoucher?.data
                          ?.map((e: any) => ({ ...e, voucherLabel: `${e?.voucherCode} - ${e?.voucherName}` }))
                          ?.find((e: any) => dataDetailARCharacters?.data?.voucherId === e?.voucherId)}
                        getOptionLabel={(options: any) => options.voucherLabel}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            label='Voucher ID'
                            placeholder='Choose Voucher ID'
                            size='small'
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                            helperText={get(errors, 'rewardTypeValue.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                  </>
                )}
                {isRewards === 'POS_VOUCHER' && (
                  <>
                    <Grid item xs={12} sm={6}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={
                          listPOSVoucher?.map((e: any) => ({
                            ...e,
                            voucherLabel: `${e?.voucherId} - ${e?.voucherName}`
                          })) || []
                        }
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        {...register('rewardTypeValue', {
                          required: isRewards === 'POS_VOUCHER' && 'This is required.'
                        })}
                        onChange={(e, values) => {
                          onChangePOSVoucher(values)
                          clearErrors('rewardTypeValue')
                        }}
                        defaultValue={listPOSVoucher
                          ?.map((e: any) => ({ ...e, voucherLabel: `${e?.voucherId} - ${e?.voucherName}` }))
                          ?.find((e: any) => dataDetailARCharacters?.data?.voucherId === e?.id)}
                        getOptionLabel={(options: any) => options.voucherLabel}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            label='POS Voucher ID'
                            placeholder='Choose POS Voucher ID'
                            size='small'
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'rewardTypeValue.message', '') === '' ? false : true}
                            helperText={get(errors, 'rewardTypeValue.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                  </>
                )}
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={status}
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
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: 3,
                  justifyContent: 'space-between',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      router.push(`/characters-ar`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      justifyContent: 'space-between'
                    }}
                  >
                    {status === 'DRAFT' && (
                      <Button
                        size='medium'
                        color='primary'
                        variant='contained'
                        startIcon={<Save />}
                        onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                        disabled={mutation?.isLoading}
                      >
                        Save as Draft
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='primary'
                      variant='contained'
                      onClick={handleSubmit(onConfirm)}
                      disabled={mutation?.isLoading}
                    >
                      {status === 'DRAFT' ? 'Submit' : 'Save Changes'}
                    </Button>
                  </Box>
                )}
              </Box>
            </form>
          </CardContent>
        </Card>
        <ModalConfirm
          isModalOpen={isModalConfirmOpen}
          toggle={toggleModalConfirm}
          onSubmit={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
          submit={mutation?.isLoading}
        />
      </>
    )
  }, [
    dataDetailARCharacters?.data,
    listCharacter,
    listCoins?.data,
    listEvent,
    listPOSVoucher,
    listRewards,
    listVoucher,
    status,
    register,
    ability,
    router,
    errors,
    watchState?.killCount,
    isRewards,
    mutation?.isLoading,
    handleSubmit,
    onConfirm,
    isModalConfirmOpen,
    setValue,
    onChangeVoucher,
    clearErrors,
    onChangePOSVoucher,
    onSubmit
  ])
  return RenderMain
}

export default MainPage
