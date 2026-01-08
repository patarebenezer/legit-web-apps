import { useMemo, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { get, isEmpty } from 'lodash'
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
  createFilterOptions,
  LinearProgress,
  FormControl,
  Radio,
  RadioGroup
} from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
//third party
import moment from 'moment'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'

//components
import { Dropzone } from 'src/components'
import * as Utils from '@backoffice/utils'
import useGetDetailPresale from 'src/hooks/useGetDetailPresale'
import useGetListVoucherTable from 'src/hooks/useGetListVoucher'
import useUpdatePresale from 'src/hooks/useUpdatePresale'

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
    Edit Pre-Sale Token
  </Typography>
]

type IProps = {
  tokenId: string
}

const EditPresale = (props: IProps) => {
  //query
  const router = useRouter()
  const { tokenId } = props
  const { eventId, status } = router.query
  const mutation = useUpdatePresale({ tokenId })
  const dispatch = useAppDispatch()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dropdownRewardOption = [
    { dataSourceId: 'Voucher', dataSourceType: 'VOUCHER' },
    { dataSourceId: 'Coupon', dataSourceType: 'COUPON' },
    { dataSourceId: 'Scan QR', dataSourceType: 'SCAN_QR' }
  ]

  const filter = createFilterOptions()
  const { data: listVoucher } = useGetListVoucherTable({ eventId: eventId as string })
  const { data: detailPresale, isFetching, refetch } = useGetDetailPresale({ tokenId })
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsPresale>({})

  //state
  const selectedReward = watch('dataSourceType')
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isMulti, setIsMulti] = useState(detailPresale?.data?.data?.isMultiple)
  const [presaleVoucher, setPresaleVoucher] = useState<any>([])

  //functions
  const onChangePresaleProgramVouchers = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setPresaleVoucher(listVoucher?.data)
        setValue('presaleProgramVouchers', listVoucher?.data)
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

        presaleVoucher.forEach((obj: any) => {
          if (obj.hasOwnProperty('voucherName')) {
            obj.voucherCode = obj.voucherName
            return delete obj.voucherName
          }
        })

        const presaleProgramVouchersData = (presaleVoucher || []).map((item: any) => ({
          createdAt: item.createdAt ?? moment(new Date()).format('YYYY-MM-DDTHH:mm:ss'),
          createdBy: null,
          updatedAt: item.updatedAt ?? moment(new Date()).format('YYYY-MM-DDTHH:mm:ss'),
          updatedBy: null,
          disabledAt: null,
          disbaledBy: null,
          voucherId: item.id,
          voucherCode: item.voucherCode,
          memberId: null,
          memberName: null,
          memberCode: null,
          qty: item?.qty
        }))

        mutation.mutate(
          {
            ...val,
            isMultiple: isMulti,
            name: val.name,
            iconUrl:
              linkImage?.data?.data?.link === undefined
                ? detailPresale?.data?.data?.iconUrl
                : linkImage?.data?.data?.link,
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
            tokenId: detailPresale?.data?.data?.tokenId,
            presaleProgramVouchers: val.dataSourceType === 'VOUCHER' ? presaleProgramVouchersData : [],
            status: status ? status : val.isActive ? val.isActive : 'ACTIVE'
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/token/presale/${detailPresale?.data?.data?.tokenId ?? ''}`)
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Presale Successfully Updated'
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
    [
      dispatch,
      presaleVoucher,
      linkImage,
      detailPresale?.data?.data?.iconUrl,
      detailPresale?.data?.data?.tokenId,
      mutation,
      isMulti,
      router,
      refetch
    ]
  )

  useEffect(() => {
    if (!isEmpty(detailPresale?.data)) {
      setValue('minBuyToken', detailPresale?.data?.data?.minBuyToken)
      setValue('name', detailPresale?.data?.data?.name)
      setLinkImage(detailPresale?.data?.data?.iconUrl)
      setIsMulti(detailPresale?.data?.data?.isMultiple)
      setValue('description', detailPresale?.data?.data?.description)
      setValue('pushNotif', detailPresale?.data?.data?.pushNotif)
      setValue('dataSourceType', detailPresale?.data?.data?.dataSourceType)
      setValue('minBuyToken', detailPresale?.data?.data?.minBuyToken)
      setValue('couponCode', detailPresale?.data?.data?.couponCode)
      setValue('couponQuota', detailPresale?.data?.data?.couponQuota)
      setValue('qrRewardAmount', detailPresale?.data?.data?.qrRewardAmount)
      setValue('qrQuota', detailPresale?.data?.data?.qrQuota)
      setPresaleVoucher(
        !detailPresale?.data?.data?.presaleProgramVouchers
          ? []
          : listVoucher?.data?.filter(
              (e: any) => detailPresale?.data?.data?.presaleProgramVouchers?.find((f: any) => e?.id === f?.voucherId)
            ) ?? []
      )
      setValue('periodStartDatetime', detailPresale?.data?.data?.periodStartDatetime)
      setValue('periodEndDatetime', detailPresale?.data?.data?.periodEndDatetime)
      setValue('isActive', detailPresale?.data?.data?.status)
    }
  }, [detailPresale?.data, listVoucher?.data, setValue])

  const RenderMain = useMemo(() => {
    if (isFetching) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }

    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Detail Pre-Sale Token Program' />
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
                    defaultValue={detailPresale?.data?.data?.name}
                    color='error'
                    error={get(errors, 'name.message', '') === '' ? false : true}
                    helperText={get(errors, 'name.message', undefined)}
                    InputLabelProps={{
                      shrink: true
                    }}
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
                    defaultValue={dropdownRewardOption.find(
                      option => option.dataSourceType === detailPresale?.data?.data?.dataSourceType
                    )}
                    onChange={(_, value) => setValue('dataSourceType', value?.dataSourceType ?? '')}
                    getOptionLabel={(options: any) => options.dataSourceId}
                    isOptionEqualToValue={(option: any, value: any) => option.dataSourceType === value.dataSourceType}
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
                      if (!!options.voucherCode) {
                        return options.voucherCode
                      } else {
                        return options.voucherName
                      }
                    }}
                    fullWidth
                    value={presaleVoucher}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.voucherCode ? option.voucherId : option.id}>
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
                        defaultValue={detailPresale?.data?.data?.couponQuota}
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
                        defaultValue={detailPresale?.data?.data?.qrRewardAmount}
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
                        defaultValue={detailPresale?.data?.data?.qrQuota}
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
                    defaultValue={moment(detailPresale?.data?.data?.announcementDatetime).format('YYYY-MM-DDTHH:mm')}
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
                    control={<Switch checked={isMulti} onChange={() => setIsMulti(!isMulti)} />}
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
                    defaultValue={detailPresale?.data?.data?.minBuyToken}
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
                    defaultValue={moment(detailPresale?.data?.data?.periodStartDatetime).format('YYYY-MM-DDTHH:mm')}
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
                    defaultValue={moment(detailPresale?.data?.data?.periodEndDatetime).format('YYYY-MM-DDTHH:mm')}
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
                    label='Description'
                    placeholder='Description'
                    color='error'
                    multiline
                    InputLabelProps={{
                      shrink: true
                    }}
                    rows={4}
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
                    label='Push Notification Message'
                    placeholder='Push Notification Message*'
                    color='error'
                    multiline
                    InputLabelProps={{
                      shrink: true
                    }}
                    rows={4}
                    error={get(errors, 'pushNotif.message', '') === '' ? false : true}
                    helperText={get(errors, 'pushNotif.message', undefined)}
                  />
                </Grid>
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl fullWidth>
                      <RadioGroup
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        defaultValue={status}
                        row
                      >
                        <FormControlLabel
                          value={'ACTIVE'}
                          control={
                            <Radio
                              {...register('isActive', {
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
                              {...register('isActive', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='InActive'
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                )}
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
                      onClick={handleSubmit(val => onSubmit(val, status === 'DRAFT' ? 'ACTIVE' : ''))}
                      disabled={mutation?.isLoading}
                      size='medium'
                      variant='contained'
                    >
                      Save Changes
                    </Button>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        router.back()
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                  <Button
                    sx={{
                      display:
                        detailPresale?.data?.data?.status === 'DRAFT'
                          ? 'block'
                          : detailPresale?.data?.data?.status
                          ? 'none'
                          : 'none'
                    }}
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
    isFetching,
    register,
    detailPresale?.data?.data?.name,
    detailPresale?.data?.data?.couponQuota,
    detailPresale?.data?.data?.minBuyToken,
    detailPresale?.data?.data?.announcementDatetime,
    detailPresale?.data?.data?.periodStartDatetime,
    detailPresale?.data?.data?.periodEndDatetime,
    detailPresale?.data?.data?.status,
    detailPresale?.data?.data?.dataSourceType,
    detailPresale?.data?.data?.qrQuota,
    detailPresale?.data?.data?.qrRewardAmount,
    errors,
    dropdownRewardOption,
    selectedReward,
    listVoucher?.data,
    presaleVoucher,
    isMulti,
    linkImage,
    status,
    handleSubmit,
    mutation?.isLoading,
    setValue,
    onChangePresaleProgramVouchers,
    filter,
    onSubmit,
    router
  ])

  return RenderMain
}

export default EditPresale
