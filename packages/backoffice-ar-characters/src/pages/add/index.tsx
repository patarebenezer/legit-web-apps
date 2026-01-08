import { FC, useMemo, useState, useCallback } from 'react'
import { Box, Card, CardContent, CardHeader, Grid, TextField, Button, Typography, Breadcrumbs } from '@mui/material'
import Link from 'next/link'
import Autocomplete from '@mui/material/Autocomplete'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import * as Utils from '@backoffice/utils'
import { get } from 'lodash'
import { NavigateNext, Save } from '@mui/icons-material'
import useAddARCharacters from 'src/hooks/useAddARCharacters'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IFormInput } from 'src/types'
import {
  useGetListCharacter,
  useGetListCoins,
  useGetListEvent,
  useGetListPOSVoucher,
  useGetListRewards,
  useGetListVoucher
} from 'src/hooks'
import { NumericFormat } from 'react-number-format'
import { startCase, camelCase } from 'lodash'
import ModalConfirm from 'src/components/ModalConfirm'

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
    Add AR Characters
  </Typography>
]

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const toSnakeCase = (str: any) => {
  return str.toUpperCase().replace(/\s+/g, '_')
}

const DEFAULT_VALUES = {
  name: '',
  asset: '',
  status: '',
  rewardTypeValue: undefined,
  eventId: '',
  rewardType: '',
  voucherId: ''
}

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { data: listEvent } = useGetListEvent()
  const { data: listCoins } = useGetListCoins()
  const { data: listPOSVoucher } = useGetListPOSVoucher()
  const { data: listCharacter } = useGetListCharacter()
  const { data: listRewards } = useGetListRewards()
  const { data: listVoucher } = useGetListVoucher()
  const [isRewards, setIsRewards] = useState<string>('')
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const toggleModalConfirm = () => {
    setIsModalConfirmOpen(prev => !prev)
  }
  const mutation = useAddARCharacters()
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors }
  } = useForm<IFormInput>({ defaultValues: DEFAULT_VALUES })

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
        if (Number(val?.rewardTypeValue) < 1) {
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
    (val: IFormInput, status: string) => {
      try {
        if (Number(val?.killCount) === 0) {
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Minimal Kill Count 1'
            })
          )
        }
        if (Number(val?.killCount) > 100) {
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Maximal Kill Count 100'
            })
          )
        }
        if (toSnakeCase(val?.rewardType) === 'TOKEN' || toSnakeCase(val?.rewardType) === 'COINS') {
          if (Number(val?.rewardTypeValue) < 1) {
            return dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Minimal Amount 1'
              })
            )
          }
        }
        if (isModalConfirmOpen) {
          setIsModalConfirmOpen(false)
        }
        mutation.mutate(
          {
            name: val?.name,
            status,
            rewardType: toSnakeCase(val?.rewardType),
            rewardTypeValue: val?.rewardTypeValue ?? '',
            killCount: val?.killCount ?? null,
            eventId: !val.eventId ? null : listEvent?.find((e: any) => e?.name === val.eventId)?.id ?? '',
            coinId: !val.coinId ? null : listCoins?.data?.find((e: any) => e?.name === val.coinId)?.id ?? '',
            characterId: !val.characterId
              ? null
              : listCharacter?.find((e: any) => e?.name === val.characterId)?.characterId ?? '',
            voucherId: val?.voucherId
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/characters-ar')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Add AR Characters'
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
    [isModalConfirmOpen, mutation, listEvent, listCoins?.data, listCharacter, dispatch, router]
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

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Add New Character' />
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
                      clearErrors('rewardType')
                    }}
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
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('eventId', { required: isRewards === 'TOKEN' && 'This is required.' })}
                            className='form-control'
                            label='Event'
                            placeholder='Choose Event'
                            size='small'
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
                        fullWidth
                        color='error'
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
                {isRewards === 'COINS' && (
                  <>
                    <Grid item xs={12} sm={3}>
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={listCoins?.data || []}
                        getOptionLabel={(options: any) => options?.name}
                        fullWidth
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
                        fullWidth
                        color='error'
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
                        {...register('rewardTypeValue', {
                          required: isRewards === 'VOUCHER' && 'This is required.'
                        })}
                        onChange={(e, values) => {
                          onChangeVoucher(values)
                          clearErrors('rewardTypeValue')
                        }}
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
                        {...register('rewardTypeValue', {
                          required: isRewards === 'POS_VOUCHER' && 'This is required.'
                        })}
                        onChange={(e, values) => {
                          onChangePOSVoucher(values)
                          clearErrors('rewardTypeValue')
                        }}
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
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3,
                    justifyContent: 'space-between'
                  }}
                >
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
                  <Button
                    size='medium'
                    color='primary'
                    variant='contained'
                    onClick={handleSubmit(onConfirm)}
                    disabled={mutation?.isLoading}
                  >
                    Submit
                  </Button>
                </Box>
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
    register,
    errors,
    listCharacter,
    listRewards,
    isRewards,
    listEvent,
    listCoins?.data,
    listVoucher?.data,
    listPOSVoucher,
    mutation?.isLoading,
    handleSubmit,
    onConfirm,
    isModalConfirmOpen,
    setValue,
    clearErrors,
    onChangeVoucher,
    onChangePOSVoucher,
    router,
    onSubmit
  ])

  return RenderMain
}

export default MainPage
