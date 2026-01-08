import React, { FC, useMemo, useCallback, useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Box,
  Button,
  Typography,
  Breadcrumbs,
  InputAdornment
} from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import * as Utils from '@backoffice/utils'
import { get } from 'lodash'
import { useGetAutoFillData, useGetListTier, useGetListVoucherCode } from '../hooks'
import useAddReedemItem from 'src/hooks/useAddReedemItem'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IPropsReedem } from 'src/types'
import { NumericFormat } from 'react-number-format'
import LinkNext from 'next/link'
import { NavigateNext } from '@mui/icons-material'
import { ModalSubmit } from 'src/components'
import moment from 'moment'

const breadcrumbs = [
  <LinkNext passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </LinkNext>,
  <LinkNext passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Loyalty Program
    </Typography>
  </LinkNext>,
  <LinkNext passHref href='/reedem-item' color='error'>
    <Typography key='3'>Rewards Item</Typography>
  </LinkNext>,
  <Typography key='4' fontWeight='600'>
    Add Reward Item
  </Typography>
]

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
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

interface FormQuestion {
  tierId: string
  priceCoin?: number | null
  tierName?: string | null
}

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutation = useAddReedemItem()
  const dispatch = useAppDispatch()
  const { data: listTier } = useGetListTier()
  const initialFormQuestions: FormQuestion[] =
    listTier?.data?.map((item: any) => ({
      tierId: item?.id || '',
      priceCoin: null,
      tierName: item?.tierName || ''
    })) || []
  const [paramsVoucherId, setParamsVoucherId] = useState<any>(-99)
  const { data: listVoucherCode } = useGetListVoucherCode()
  const { data: dataAutoFill } = useGetAutoFillData({ voucherId: paramsVoucherId })
  const [priceValue, setPriceValue] = useState<any>()
  const [priceTier, setPriceTier] = useState<FormQuestion[]>(initialFormQuestions)
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const toggleModalConfirm = useCallback(() => {
    setIsModalConfirmOpen(prev => !prev)
  }, [setIsModalConfirmOpen])

  useEffect(() => {
    if (dataAutoFill?.data?.tiers) {
      const updatedFormQuestions = dataAutoFill?.data?.tiers?.map((item: any) => ({
        tierId: item?.id || '',
        priceCoin: null,
        tierName: item?.tierName
      }))
      setPriceTier(updatedFormQuestions)
    }
  }, [dataAutoFill?.data?.tiers])

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    setValue,
    formState: { errors }
  } = useForm<IPropsReedem>({
    defaultValues: {
      voucherId: '',
      voucherCode: '',
      coinCost: null,
      validFrom: '',
      validTo: '',
      status: ''
    }
  })

  useEffect(() => {
    setPriceValue(dataAutoFill?.data?.price)
    setValue('price', dataAutoFill?.data?.price)
  }, [dataAutoFill?.data?.price, setValue])

  const onConfirm = useCallback(
    (val: any) => {
      toggleModalConfirm()

      return
    },
    [toggleModalConfirm]
  )

  const onSubmit = useCallback(
    (val: IPropsReedem) => {
      try {
        mutation.mutate(
          {
            voucherId: val.voucherId,
            price: priceTier,
            status: 'ACTIVE'
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/reedem-item')
                reset({
                  voucherId: '',
                  status: ''
                })
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Add Reward Item'
                  })
                )
                if (isModalConfirmOpen) {
                  setIsModalConfirmOpen(false)
                }
              }
            },
            onError(err) {
              console.log('error submit add notification', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit add notification::', error)
      }
    },
    [dispatch, isModalConfirmOpen, mutation, priceTier, reset, router]
  )

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleChange = (event: any, id: string) => {
    const updatedFormQuestions = priceTier?.map(formQuestion => {
      if (formQuestion.tierId === id) {
        return {
          ...formQuestion,
          priceCoin: event,
          tierName: formQuestion?.tierName
        }
      }
      return formQuestion
    })
    setPriceTier(updatedFormQuestions)
  }

  const desiredOrder = ['Basic', 'Silver', 'Gold', 'Diamond', 'Black', 'Black (Shareholder)']
  const sortedTiers = dataAutoFill?.data?.tiers?.sort((a: any, b: any) => {
    return desiredOrder.indexOf(a.name) - desiredOrder.indexOf(b.name)
  })

  const renderItems = useCallback(() => {
    return sortedTiers?.map((item: any, index: any) => (
      <React.Fragment key={index}>
        <Grid item xs={12} sm={2}>
          <Typography fontWeight='400' sx={{ mt: 3 }}>
            {item?.name ?? item?.tierName}
          </Typography>
        </Grid>
        <Grid item xs={12} sm={4}>
          <NumericFormat
            size='medium'
            placeholder='Price using Fooma coins'
            customInput={TextField}
            thousandSeparator='.'
            decimalSeparator=','
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Typography
                    sx={{
                      color: '#9ea0ab'
                    }}
                  >
                    coins
                  </Typography>
                </InputAdornment>
              )
            }}
            onValueChange={val => {
              handleChange(val.floatValue, item.id)
            }}
            color='error'
          />
        </Grid>
        <Grid item xs={12} sm={6}></Grid>
      </React.Fragment>
    ))
  }, [sortedTiers, handleChange])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='medium' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <form onSubmit={handleSubmit(onConfirm)}>
          <Card>
            <CardHeader title='Add Reward Item' />
            <CardContent>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={listVoucherCode?.data || []}
                    getOptionLabel={(options: any) => options.voucherCode}
                    onChange={(_, value) => {
                      setParamsVoucherId(value?.id), setValue('voucherId', value?.id)
                      clearErrors('voucherCode')
                      clearErrors('price')
                    }}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('voucherCode', {
                          required: 'This is required.'
                        })}
                        className='form-control'
                        placeholder='Choose Voucher ID'
                        size='medium'
                        color='error'
                        label='Voucher ID '
                        error={get(errors, 'voucherCode.message', '') === '' ? false : true}
                        helperText={get(errors, 'voucherCode.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    fullWidth
                    readOnly
                    disabled
                    sx={style}
                    value={
                      dataAutoFill?.data?.brands
                        ? dataAutoFill?.data?.brands.length === 0
                          ? [{ brandName: 'Select All' }]
                          : dataAutoFill?.data.brands
                        : []
                    }
                    getOptionLabel={(options: any) => options.brandName || options.name}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Brand'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Brand'
                        color='error'
                        error={get(errors, 'brands.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    size='medium'
                    className='form-control'
                    label='Product Name'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    fullWidth
                    placeholder='Enter Product Name'
                    value={dataAutoFill?.data?.productName}
                    InputLabelProps={{ shrink: true }}
                    {...register('productName')}
                    color='error'
                    error={get(errors, 'productName.message', '') === '' ? false : true}
                    helperText={get(errors, 'productName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <NumericFormat
                    size='medium'
                    label='Product Price'
                    {...register('price', { required: 'This is required.' })}
                    value={Math.round(priceValue)}
                    onValueChange={val => {
                      setValue('price', val.floatValue), setPriceValue(val.floatValue)
                    }}
                    readOnly
                    sx={style}
                    disabled
                    placeholder='Product Price'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    error={get(errors, 'price.message', '') === '' ? false : true}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <Typography
                            sx={{
                              color: '#9ea0ab'
                            }}
                          >
                            Rp
                          </Typography>
                        </InputAdornment>
                      )
                    }}
                  />
                </Grid>

                {/* <Grid item xs={12} md={6}>
                  <NumericFormat
                    size='medium'
                    label='Coin Cost'
                    {...register('coinCost', {
                      required: 'This is required.'
                    })}
                    placeholder='Coin Cost'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    onValueChange={val => setValue('coinCost', val.floatValue)}
                    color='error'
                    error={get(errors, 'coinCost.message', '') === '' ? false : true}
                    helperText={get(errors, 'coinCost.message', undefined)}
                  />
                </Grid> */}
                <Grid item xs={12}>
                  <NumericFormat
                    size='medium'
                    label='Quota'
                    {...register('qty')}
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    value={dataAutoFill?.data?.qty}
                    InputLabelProps={{ shrink: true }}
                    placeholder='Quota'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    onValueChange={val => setValue('qty', val.floatValue)}
                    color='error'
                    error={get(errors, 'qty.message', '') === '' ? false : true}
                    helperText={get(errors, 'qty.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    value={
                      dataAutoFill?.data?.validFrom
                        ? moment(dataAutoFill?.data?.validFrom).format('YYYY-MM-DD HH:mm')
                        : null
                    }
                    size='medium'
                    id='datetime-local'
                    label='Periode From'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    type='datetime-local'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    // inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                    color='error'
                    error={get(errors, 'validFrom.message', '') === '' ? false : true}
                    helperText={get(errors, 'validFrom.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    value={
                      dataAutoFill?.data?.validTo
                        ? moment(dataAutoFill?.data?.validTo).format('YYYY-MM-DD HH:mm')
                        : null
                    }
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    size='medium'
                    id='datetime-local'
                    label='Periode To'
                    type='datetime-local'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'validTo.message', '') === '' ? false : true}
                    helperText={get(errors, 'validTo.message', undefined)}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    size='medium'
                    className='form-control'
                    label='Voucher Redeem Expired'
                    InputProps={{
                      readOnly: true
                    }}
                    sx={style}
                    disabled
                    fullWidth
                    placeholder='Enter Voucher Redeem Expired'
                    value={dataAutoFill?.data?.expiredDays}
                    InputLabelProps={{ shrink: true }}
                    {...register('expiredDays')}
                    color='error'
                    error={get(errors, 'expiredDays.message', '') === '' ? false : true}
                    helperText={get(errors, 'expiredDays.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    getOptionLabel={(options: any) => options.tierName || options?.name}
                    fullWidth
                    value={
                      dataAutoFill?.data?.tiers
                        ? dataAutoFill?.data?.tiers.length === 0 || listTier?.total === dataAutoFill?.data?.tiers.length
                          ? [{ tierName: 'Select All' }]
                          : dataAutoFill?.data?.tiers
                        : []
                    }
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Membership Tier'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Membership Tier'
                        color='error'
                        error={get(errors, 'tiers.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    multiple
                    disablePortal
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    value={dataAutoFill?.data?.excludeCustomerGroups || []}
                    getOptionLabel={(options: any) => options.name}
                    fullWidth
                    defaultValue={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Exclude Customer Group'
                        size='medium'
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
                    id='combo-box-demo'
                    options={[]}
                    readOnly
                    sx={style}
                    disabled
                    value={
                      dataAutoFill?.data?.customerGroups
                        ? dataAutoFill?.data?.customerGroups.length === 0
                          ? [{ customerGroupName: 'Select All' }]
                          : dataAutoFill?.data.customerGroups
                        : []
                    }
                    getOptionLabel={(options: any) => options.customerGroupName || options.name}
                    fullWidth
                    defaultValue={[]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Customer Group'
                        size='medium'
                        InputLabelProps={{ shrink: true }}
                        label='Customer Group'
                        color='error'
                        error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
          <Card sx={{ mt: 5 }}>
            <CardContent
              sx={{
                display: 'flex'
              }}
            >
              <Typography fontWeight='500'>Set Product Price using Fooma Coins, per Tier</Typography>
            </CardContent>
            {!dataAutoFill?.data?.tiers ? (
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  my: '5rem'
                }}
              >
                <Typography variant='h5' fontWeight='500' className='mx-auto'>
                  No voucher selected
                </Typography>
                <Typography fontWeight='400' className='mx-auto'>
                  Please select the voucher first to view its tier
                </Typography>
              </CardContent>
            ) : (
              <CardContent
                sx={{
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <Grid container spacing={6}>
                  {renderItems()}
                  <Grid item xs={6}>
                    <Typography fontWeight='400'>
                      The customer can only use this voucher if he matches the voucher’s tier requirement. Otherwise,
                      Fooma will say that the voucher is “Not Eligible.”
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            )}
          </Card>
          <Card sx={{ mt: 5 }}>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 3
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
                    reset({
                      voucherId: '',
                      voucherCode: '',
                      qty: null,
                      validFrom: '',
                      validTo: '',
                      status: ''
                    })
                    router.push(`/reedem-item`)
                  }}
                >
                  Cancel
                </Button>
                <Button size='medium' type='submit' variant='contained' disabled={mutation?.isLoading}>
                  Submit
                </Button>
              </Box>
            </CardContent>
          </Card>
        </form>

        <ModalSubmit
          isModalOpen={isModalConfirmOpen}
          toggle={toggleModalConfirm}
          onSubmit={handleSubmit(val => onSubmit(val))}
          submit={mutation?.isLoading}
        />
      </>
    )
  }, [
    clearErrors,
    dataAutoFill?.data.brands,
    dataAutoFill?.data.customerGroups,
    dataAutoFill?.data?.excludeCustomerGroups,
    dataAutoFill?.data?.expiredDays,
    dataAutoFill?.data?.productName,
    dataAutoFill?.data?.qty,
    dataAutoFill?.data?.tiers,
    dataAutoFill?.data?.validFrom,
    dataAutoFill?.data?.validTo,
    errors,
    handleSubmit,
    isModalConfirmOpen,
    listTier?.total,
    listVoucherCode?.data,
    mutation?.isLoading,
    onConfirm,
    onSubmit,
    priceValue,
    register,
    renderItems,
    reset,
    router,
    setValue,
    toggleModalConfirm
  ])

  return RenderMain
}

export default MainPage
