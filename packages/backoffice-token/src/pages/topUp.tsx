import { useMemo, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useTopUpToken, useGetDetailToken, useFindCustomer, useFindTokenBalance } from '../hooks'
//types
import { IListMember, IPropsTopUp } from 'src/types'
//mui
import {
  Box,
  Card,
  Grid,
  Button,
  TextField,
  IconButton,
  CardHeader,
  Typography,
  CardContent,
  debounce,
  Breadcrumbs,
  Autocomplete,
  InputAdornment
} from '@mui/material'
import { NavigateNext, QrCode2 } from '@mui/icons-material'
//third party
import { get, size } from 'lodash'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//components
import { ModalConfirmTopUp } from 'src/components'
import * as Utils from '@backoffice/utils'
import moment from 'moment'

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
  <Typography key='4' fontWeight='500'>
    Top-up
  </Typography>
]

const typeOptions = [
  { label: 'QRIS', value: 'QRIS' },
  { label: 'EDC', value: 'EDC' },
  { label: 'Cash', value: 'CASH' },
  { label: 'DM Day 1', value: 'DM_DAY_1' },
  { label: 'DM Day 2', value: 'DM_DAY_2' },
  { label: 'DM Day 3', value: 'DM_DAY_3' }
]

const numberSeparator = (number: any) => {
  const formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return formattedNumber
}

const styles = {
  disabledField: {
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
}

type IProps = {
  tokenId: string
}

const TopUpToken = (props: IProps) => {
  const { tokenId } = props
  //QUERY
  const router = useRouter()
  const mutation = useTopUpToken()
  const dispatch = useAppDispatch()
  const { data: detailToken } = useGetDetailToken({ tokenId })
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IPropsTopUp>()

  //STATE
  const [memberId, setMemberId] = useState<string>('')
  const [member, setMember] = useState<string>('')
  const [date, setDate] = useState<string>('')
  const [dataTopUp, setDataTopUp] = useState<IPropsTopUp>({
    userId: '',
    tokenId: tokenId,
    tokenAmount: undefined,
    paymentMethod: '',
    paymentDate: ''
  })
  const [dataMember, setDataMember] = useState<IListMember>({
    fullName: '',
    memberCode: '',
    totalPayment: 0,
    tokenBalance: null
  })
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useState<boolean>(false)
  const [searchMember, setSearchMember] = useState<string>('')

  const { data: dataCustomer } = useFindCustomer({
    search: searchMember
  })

  const { data: dataToken } = useFindTokenBalance({
    userId: memberId,
    eventId: detailToken?.data?.eventId ?? ''
  })

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const debouncedOnSearch = useCallback(
    (search: string) => {
      if (size(search) > 5 && size(search) <= 30) {
        debouncedResults(() => {
          setSearchMember(search)
        })
      } else if (size(search) > 30) {
        debouncedResults(() => {
          setSearchMember('')
        })
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Member Not Found'
          })
        )
      } else {
        setDataMember({
          fullName: '',
          memberCode: '',
          totalPayment: 0,
          tokenBalance: null
        })
        setDataTopUp({
          userId: '',
          tokenId: tokenId,
          tokenAmount: 0,
          paymentMethod: '',
          paymentDate: ''
        })
        debouncedResults(() => {
          setSearchMember('')
        })
      }
    },
    [debouncedResults, dispatch, tokenId]
  )

  useEffect(() => {
    if (dataCustomer?.data) {
      setMemberId(dataCustomer?.data?.userId)
      setDataMember((prev: IListMember) => ({
        ...prev,
        fullName: dataCustomer?.data?.name,
        memberCode: dataCustomer?.data?.memberCode,
        mobilePhoneNumber: dataCustomer?.data?.phoneNumber
      }))
      setDataTopUp((prev: IPropsTopUp) => ({
        ...prev,
        userId: dataCustomer?.data?.userId
      }))
      setValue('userId', dataCustomer?.data?.userId)
      setValue('tokenId', tokenId)
    } else if (searchMember && !dataCustomer?.data) {
      setDataMember(() => ({
        fullName: '',
        memberCode: '',
        totalPayment: 0,
        tokenBalance: null
      }))
    }
  }, [dataCustomer?.data, searchMember, setValue, tokenId, dispatch])

  //FUNCTIONS
  const toggleModalConfirm = () => {
    setIsModalConfirmOpen(prev => !prev)
  }

  const onConfirmTopUp = useCallback((val: IPropsTopUp) => {
    // setDataTopUp(val)
    setDate(moment().format('YYYY-MM-DD HH:mm:ss'))
    toggleModalConfirm()
  }, [])

  const onSubmitTopUp = useCallback(() => {
    try {
      mutation.mutate(
        {
          ...dataTopUp,
          paymentMethod: dataTopUp?.paymentMethod,
          paymentDate: date ?? moment().format('YYYY-MM-DD HH:mm:ss')
        },
        {
          onSuccess(data: any) {
            if (data) {
              // router.push('/token')
              setDataMember({
                fullName: '',
                memberCode: '',
                totalPayment: 0,
                tokenBalance: null
              })
              setDataTopUp({
                userId: '',
                tokenId: tokenId,
                tokenAmount: 0,
                paymentMethod: '',
                paymentDate: ''
              })
              setSearchMember('')
              setMember('')
              toggleModalConfirm()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Top-up Successfully Processed'
                })
              )
            }
          },
          onError(err: any) {
            console.log('<<error', err)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: err?.response?.data?.message ?? 'Error Top-up'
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
          msg: error?.response?.data?.message ?? 'Error Top-up'
        })
      )
    }
  }, [dataTopUp, dispatch, mutation, date, tokenId])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title={`Top-up ${detailToken?.data?.currencyName} ${detailToken?.data?.eventName}`} />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <TextField
                    size='small'
                    label='Phone Number Or Member Code'
                    placeholder='Enter Phone Number Or Member Code'
                    fullWidth
                    onKeyDown={ev => {
                      if (ev.key === 'Enter') {
                        // Do code here
                        ev.preventDefault()
                        debouncedOnSearch(member)
                      }
                    }}
                    onChange={(e: any) => {
                      setMember(e.target.value)
                      if (e.target.value === '') {
                        debouncedOnSearch('')
                      }
                    }}
                    value={member}
                    InputProps={{
                      endAdornment: (
                        <InputAdornment position='end' style={{ pointerEvents: 'none' }}>
                          <IconButton>
                            <QrCode2 />
                          </IconButton>
                        </InputAdornment>
                      )
                    }}
                    color='error'
                    error={get(errors, 'memberCode.message', '') === '' ? false : true}
                    helperText={get(errors, 'memberCode.message', undefined)}
                  />
                </Grid>
                <Grid item xs={6}></Grid>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: '#F7F7F9', display: 'flex', gap: '45px', p: '15px' }}>
                    <Box>
                      <Typography>Member Code:</Typography>
                      <Typography>{dataMember.memberCode === '' ? '-' : dataMember.memberCode}</Typography>
                    </Box>
                    <Box>
                      <Typography>Member Name:</Typography>
                      <Typography>{dataMember.fullName === '' ? '-' : dataMember.fullName}</Typography>
                    </Box>
                    <Box>
                      <Typography>Token Balance:</Typography>
                      <Typography>
                        {searchMember === '' || !dataCustomer?.data
                          ? '-'
                          : dataToken?.data?.balance
                          ? numberSeparator(dataToken?.data?.balance)
                          : 0 ?? '-'}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6}></Grid>
                <Grid item xs={3}>
                  <NumericFormat
                    size='small'
                    label={`${detailToken?.data?.currencyName} Amount`}
                    placeholder={`Enter ${detailToken?.data?.currencyName} Amount`}
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    {...register('tokenAmount', {
                      required: 'This is required.'
                    })}
                    onKeyPress={(event: any) => {
                      if (!/^[0-9]*\.?[0-9]*$/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    onValueChange={val => {
                      setValue('tokenAmount', val.floatValue)
                      setDataMember((prev: IListMember) => ({
                        ...prev,
                        totalPayment:
                          val.floatValue === 0 || val.floatValue === undefined || val.floatValue === null
                            ? 0
                            : detailToken?.data?.tokenValue * val.floatValue
                      }))
                      setDataTopUp((prev: IPropsTopUp) => ({
                        ...prev,
                        tokenAmount: val.floatValue
                      }))
                    }}
                    value={dataTopUp?.tokenAmount}
                    error={get(errors, 'tokenAmount.message', '') === '' ? false : true}
                    helperText={get(errors, 'tokenAmount.message', undefined)}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Typography variant='body1'>Total Payment</Typography>
                  <Typography variant='h6'>
                    Rp.{' '}
                    {dataMember?.totalPayment === 0 || dataMember?.totalPayment === undefined
                      ? 0
                      : numberSeparator(dataMember?.totalPayment)}
                  </Typography>
                </Grid>
                <Grid item xs={6}></Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={typeOptions || []}
                    fullWidth
                    getOptionLabel={option => option?.label}
                    onChange={(_, e) => {
                      setDataTopUp((prev: IPropsTopUp) => ({
                        ...prev,
                        paymentMethod: e?.value ?? ''
                      }))
                    }}
                    value={typeOptions?.find((_f: any) => _f.value === dataTopUp?.paymentMethod) || null}
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('paymentMethod', { required: 'This is required.' })}
                        className='form-control'
                        label='Payment Method'
                        placeholder='Choose Payment Method'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'paymentMethod.message', '') === '' ? false : true}
                        helperText={get(errors, 'paymentMethod.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={6}></Grid>
              </Grid>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'end',
                  width: '100%',
                  gap: '10px',
                  mt: '26px'
                }}
              >
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  onClick={() => router.push('/token')}
                  disabled={mutation?.isLoading}
                >
                  Cancel
                </Button>
                <Button
                  size='medium'
                  color='primary'
                  variant='contained'
                  onClick={handleSubmit(onConfirmTopUp)}
                  disabled={
                    mutation?.isLoading || !dataTopUp?.paymentMethod || !dataTopUp?.tokenAmount || !dataCustomer?.data
                  }
                >
                  Process
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
        <ModalConfirmTopUp
          isModalOpen={isModalConfirmOpen}
          toggle={toggleModalConfirm}
          onSubmit={onSubmitTopUp}
          submit={mutation?.isLoading}
          detailToken={detailToken?.data}
          dataMember={dataMember}
          dataTopUp={dataTopUp}
        />
      </>
    )
  }, [
    detailToken?.data,
    member,
    errors,
    dataMember,
    searchMember,
    dataCustomer?.data,
    dataToken?.data?.balance,
    register,
    dataTopUp,
    mutation?.isLoading,
    handleSubmit,
    onConfirmTopUp,
    isModalConfirmOpen,
    onSubmitTopUp,
    debouncedOnSearch,
    setValue,
    router
  ])

  return RenderMain
}

export default TopUpToken
