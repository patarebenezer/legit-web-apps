import { useMemo, useCallback, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useAddPresale, useGetDetailToken } from '../hooks'
//types
import { IPropsPresale } from 'src/types'
//mui
import {
  Box,
  Card,
  Grid,
  Button,
  TextField,
  CardHeader,
  Typography,
  CardContent,
  Breadcrumbs,
  InputAdornment,
  Autocomplete,
  FormControlLabel,
  Switch,
  createFilterOptions
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
//third party
import moment from 'moment'
import { get } from 'lodash'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

//components
import { Dropzone } from 'src/components'
import useGetListVoucherTable from 'src/hooks/useGetListVoucher'
import * as Utils from '@backoffice/utils'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/token'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Token
    </Typography>
  </Link>,
  <Link passHref href={'/token'}>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Pre-Sale Token
    </Typography>
  </Link>,
  <Typography key='5' fontWeight='500'>
    Add Pre-Sale Token
  </Typography>
]

type IProps = {
  tokenId: string
}

const AddPresale = (props: IProps) => {
  //query
  const { tokenId } = props
  const router = useRouter()
  const filter = createFilterOptions()
  const mutation = useAddPresale()
  const dispatch = useAppDispatch()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dropdownRewardOption = [
    { dataSourceId: 'Voucher', dataSourceType: 'VOUCHER' },
    { dataSourceId: 'Coupon', dataSourceType: 'COUPON' },
    { dataSourceId: 'Scan QR', dataSourceType: 'SCAN_QR' }
  ]

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const { data: detailToken } = useGetDetailToken({ tokenId })
  const { data: listVoucher } = useGetListVoucherTable({ eventId: detailToken?.data?.eventId })

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsPresale>({
    defaultValues: {
      isMultiple: null,
      name: '',
      iconUrl: '',
      description: '',
      pushNotif: '',
      dataSourceType: '',
      minBuyToken: 0,
      couponCode: '',
      couponQuota: 0,
      qrRewardAmount: 0,
      qrQuota: 0,
      periodStartDatetime: '',
      periodEndDatetime: '',
      announcementDatetime: ''
    }
  })

  //state
  const selectedReward = watch('dataSourceType')
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isMulti, setIsMulti] = useState(false)
  const [presaleVoucher, setPresaleVoucher] = useState<any>([])

  //functions

  const onChangePresaleProgramVouchers = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setPresaleVoucher(
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.id,
            voucherCode: item?.voucherName,
            qty: item?.qty,
            status: item?.status
          }))
        )
        setValue(
          'presaleProgramVouchers',
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.id,
            voucherCode: item?.voucherName,
            qty: item?.qty,
            status: item?.status
          })) || []
        )
      } else {
        setPresaleVoucher(values)
        setValue(
          'presaleProgramVouchers',
          values.map((e: any) => ({
            voucherId: e?.id,
            voucherCode: e?.voucherName,
            qty: e?.qty,
            status: e?.status
          })) || []
        )
      }
    },
    [setValue, listVoucher?.data]
  )

  const onSubmit = useCallback(
    (val: IPropsPresale, status: string) => {
      try {
        if (val?.minBuyToken && val?.minBuyToken < 1)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Token Value Minimal 1'
            })
          )

        mutation.mutate(
          {
            ...val,
            isMultiple: isMulti,
            name: val.name,
            iconUrl: linkImage?.data?.data?.link,
            description: val?.description,
            pushNotif: val?.pushNotif,
            dataSourceType: val?.dataSourceType,
            minBuyToken: val?.minBuyToken,
            couponCode: val.dataSourceType !== 'COUPON' ? '' : val.couponCode,
            couponQuota: val.dataSourceType !== 'COUPON' ? 0 : val.couponQuota,
            qrRewardAmount: val.dataSourceType !== 'SCAN_QR' ? 0 : val.qrRewardAmount,
            qrQuota: val.dataSourceType !== 'SCAN_QR' ? 0 : val.qrQuota,
            periodStartDatetime: moment(val?.periodStartDatetime).format('YYYY-MM-DD HH:mm:ss'),
            periodEndDatetime: moment(val?.periodEndDatetime).format('YYYY-MM-DD HH:mm:ss'),
            announcementDatetime:
              val.dataSourceType !== 'COUPON' ? null : moment(val?.announcementDatetime).format('YYYY-MM-DD HH:mm:ss'),
            tokenId: tokenId,
            presaleProgramVouchers: val.dataSourceType === 'VOUCHER' ? val.presaleProgramVouchers : [],
            status
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/token/presale/${tokenId}`)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Presale Successfully Submited'
                  })
                )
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
    [dispatch, isMulti, linkImage?.data?.data?.link, mutation, router, tokenId]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Add Pre-Sale Token Program' />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Typography sx={{ mb: 3 }} variant='subtitle2'>
                    Program Information
                  </Typography>
                  <TextField
                    {...register('name', { required: 'This is required.' })}
                    sx={{ width: '50%' }}
                    size='small'
                    label='Program Name'
                    placeholder='Program Name*'
                    color='error'
                    error={get(errors, 'name.message', '') === '' ? false : true}
                    helperText={get(errors, 'name.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dropdownRewardOption || []}
                    fullWidth
                    {...register('dataSourceType', {
                      required: 'This is required'
                    })}
                    onChange={(_, value) => setValue('dataSourceType', value?.dataSourceType ?? '')}
                    getOptionLabel={(options: any) => options.dataSourceId}
                    isOptionEqualToValue={(option, value) => option.dataSourceType === value.dataSourceType}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Reward'
                        size='small'
                        label='Reward*'
                        color='error'
                        error={get(errors, 'dataSourceType.message', '') === '' ? false : true}
                        helperText={get(errors, 'dataSourceType.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6} hidden={selectedReward !== 'VOUCHER'}>
                  <Autocomplete
                    multiple
                    disablePortal
                    limitTags={2}
                    id='combo-box-demo'
                    options={listVoucher?.data || []}
                    onChange={(e, values) => onChangePresaleProgramVouchers(values)}
                    getOptionLabel={(options: any) => {
                      if (!!options.voucherName) {
                        return options.voucherName
                      } else {
                        return options.voucherCode
                      }
                    }}
                    fullWidth
                    value={presaleVoucher}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.id}>
                          {option.voucherName}
                        </li>
                      )
                    }}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return listVoucher?.data.length
                        ? [{ voucherName: 'Select All', id: 0 }, ...filtered]
                        : [...filtered]
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter Voucher'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Voucher'
                        color='error'
                        error={get(errors, 'voucher.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6} hidden={selectedReward !== 'COUPON'}>
                  <Grid container spacing={2}>
                    <Grid item md={6}>
                      <TextField
                        fullWidth
                        {...register('couponCode', { required: selectedReward === 'COUPON' && 'This is required.' })}
                        size='small'
                        label='Coupon Code'
                        placeholder='Coupon Code*'
                        color='error'
                        error={get(errors, 'couponCode.message', '') === '' ? false : true}
                        helperText={get(errors, 'couponCode.message', undefined)}
                      />
                    </Grid>
                    <Grid item md={6}>
                      <NumericFormat
                        size='small'
                        label='Coupon quota*'
                        placeholder='Enter qouta'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('couponQuota', {
                          required: selectedReward === 'COUPON' && 'This is required.'
                        })}
                        onValueChange={val => {
                          setValue('couponQuota', val.floatValue)
                        }}
                        InputProps={{
                          endAdornment: <InputAdornment position='end'>Qty</InputAdornment>
                        }}
                        error={get(errors, 'couponQuota.message', '') === '' ? false : true}
                        helperText={get(errors, 'couponQuota.message', undefined)}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} md={6} hidden={selectedReward !== 'SCAN_QR'}>
                  <Grid container spacing={2}>
                    <Grid item md={6}>
                      <NumericFormat
                        size='small'
                        label='Reward Field*'
                        placeholder='Reward Field'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('qrRewardAmount', {
                          required: selectedReward === 'SCAN_QR' && 'This is required.'
                        })}
                        onValueChange={val => {
                          setValue('qrRewardAmount', val.floatValue || 0)
                        }}
                        error={get(errors, 'qrRewardAmount.message', '') === '' ? false : true}
                        helperText={get(errors, 'qrRewardAmount.message', undefined)}
                      />
                    </Grid>
                    <Grid item md={6}>
                      <NumericFormat
                        size='small'
                        label='Quota*'
                        placeholder='Enter qouta'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('qrQuota', {
                          required: selectedReward === 'SCAN_QR' && 'This is required.'
                        })}
                        onValueChange={val => {
                          setValue('qrQuota', val.floatValue || 0)
                        }}
                        InputProps={{
                          endAdornment: <InputAdornment position='end'>Qty</InputAdornment>
                        }}
                        error={get(errors, 'qrQuota.message', '') === '' ? false : true}
                        helperText={get(errors, 'qrQuota.message', undefined)}
                      />
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item xs={12} hidden={selectedReward !== 'COUPON'}>
                  <TextField
                    sx={{ width: '50%' }}
                    id='announcementDatetime'
                    label='Winner announcement date*'
                    type='datetime-local'
                    size='small'
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('announcementDatetime', {
                      required: selectedReward === 'COUPON' && 'This is required.'
                    })}
                    color='error'
                    error={get(errors, 'announcementDatetime.message', '') === '' ? false : true}
                    helperText={get(errors, 'announcementDatetime.message', undefined)}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography sx={{ mb: 2 }} variant='subtitle2'>
                    Token Requirements
                  </Typography>

                  <FormControlLabel
                    sx={{ mb: 4 }}
                    control={<Switch name='multiple' checked={isMulti} onChange={() => setIsMulti(!isMulti)} />}
                    label='Apply for multiple'
                  />
                  <NumericFormat
                    size='small'
                    label='Minimum token purchase*'
                    placeholder='Enter Token Value'
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    {...register('minBuyToken', {
                      required: 'This is required.'
                    })}
                    onValueChange={val => {
                      setValue('minBuyToken', val.floatValue)
                    }}
                    InputProps={{
                      endAdornment: <InputAdornment position='end'>Tokens</InputAdornment>
                    }}
                    error={get(errors, 'minBuyToken.message', '') === '' ? false : true}
                    helperText={get(errors, 'minBuyToken.message', undefined)}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant='subtitle2' sx={{ mb: 3 }}>
                    Program Period
                  </Typography>
                  <TextField
                    id='periodStartDatetime'
                    label='Start Date'
                    type='datetime-local'
                    size='small'
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('periodStartDatetime', {
                      required: 'This is required.'
                    })}
                    color='error'
                    error={get(errors, 'periodStartDatetime.message', '') === '' ? false : true}
                    helperText={get(errors, 'periodStartDatetime.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant='subtitle2' sx={{ mb: 3 }} display={{ xs: 'none', md: 'block' }}>
                    &nbsp;
                  </Typography>
                  <TextField
                    id='periodEndDatetime'
                    label='End Date'
                    type='datetime-local'
                    size='small'
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('periodEndDatetime', {
                      required: 'This is required.'
                    })}
                    color='error'
                    error={get(errors, 'periodEndDatetime.message', '') === '' ? false : true}
                    helperText={get(errors, 'periodEndDatetime.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Program Icon Image</Typography>
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    {...register('description', {
                      required: 'This is required'
                    })}
                    size='small'
                    multiline
                    rows={4}
                    label='Description'
                    placeholder='Description'
                    color='error'
                    error={get(errors, 'description.message', '') === '' ? false : true}
                    helperText={get(errors, 'description.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    {...register('pushNotif', {
                      required: 'This is required'
                    })}
                    size='small'
                    multiline
                    rows={4}
                    label='Push Notification Message'
                    placeholder='Push Notification Message*'
                    color='error'
                    error={get(errors, 'pushNotif.message', '') === '' ? false : true}
                    helperText={get(errors, 'pushNotif.message', undefined)}
                  />
                </Grid>
                {/* <Grid item xs={12}>
                  <Typography variant='body2'>Status</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                    >
                      <FormControlLabel
                        value={'ACTIVE'}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatusCheck(true)
                            }}
                          />
                        }
                        label='Active'
                      />
                      <FormControlLabel
                        value={'INACTIVE'}
                        control={
                          <Radio
                            {...register('isActive', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setStatusCheck(false)
                            }}
                          />
                        }
                        label='InActive'
                      />
                    </RadioGroup>
                  </FormControl>
                </Grid> */}

                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%',
                    mt: '26px'
                  }}
                >
                  <Box
                    sx={{
                      pl: 5,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    <Button
                      onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                      disabled={mutation?.isLoading}
                      size='medium'
                      variant='contained'
                    >
                      Submit
                    </Button>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        router.push(`/token`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                    disabled={mutation?.isLoading}
                  >
                    Save As Draft
                  </Button>
                </Box>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    dropdownRewardOption,
    errors,
    filter,
    handleSubmit,
    isMulti,
    linkImage,
    listVoucher?.data,
    mutation?.isLoading,
    onChangePresaleProgramVouchers,
    onSubmit,
    presaleVoucher,
    register,
    router,
    selectedReward,
    setValue
  ])

  return RenderMain
}

export default AddPresale
