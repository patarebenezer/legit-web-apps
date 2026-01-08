import { useMemo, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
// hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetDetailToken } from '../hooks'
//types
import { IListMember, IPropsRefund } from 'src/types'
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
  Breadcrumbs,
  Autocomplete,
  InputAdornment,
  debounce,
  FormHelperText
} from '@mui/material'
import { NavigateNext, QrCode2 } from '@mui/icons-material'
//third party
import { get, size } from 'lodash'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//components
import useRefundCheck from 'src/hooks/useRefundCheck'
import useRefund from 'src/hooks/useRefund'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import MaterialReactTable from 'material-react-table'
import columnRefund from './columnRefund'

interface ResponseObject {
  userId: string
  tokenId: string
  eventId: string
  eventName: string
  tokenValue: number
  priceToken: number
  memberCode: string
  memberName: string
  isRefundedToday: boolean
  isRefunded: boolean
  dm1: number
  refundMaxDm1: number
  dm2: number
  refundMaxDm2: number
  dm3: number
  refundMaxDm3: number
}

interface FormattedResponse {
  paymentMethod: string
  dmTopUp: number
  dmRefund: number
}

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
    Refund
  </Typography>
]

const typeOptions = [
  { label: 'Bank Transfer', value: 'BANK_TRANSFER' },
  { label: 'E-wallet', value: 'E_WALLET' },
  { label: 'Cash', value: 'CASH' },
  { label: 'DM', value: 'DM' }
]

type IProps = {
  tokenId: string
}

const numberSeparator = (number: any) => {
  const formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return formattedNumber
}

const RefundToken = (props: IProps) => {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const { tokenId } = props

  //QUERY
  const MutationRefundCheck = useRefundCheck()
  const MutationRefund = useRefund()

  const { data: detailToken } = useGetDetailToken({ tokenId })
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsRefund>()

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  //STATE
  const [dataRefund, setDataRefund] = useState<IPropsRefund>({
    memberCode: '',
    tokenAmount: 0,
    totalRefund: 0,
    paymentMethod: ''
  })
  const [dataMember, setDataMember] = useState<IListMember>({
    fullName: '',
    memberCode: '',
    tokenBalance: null
  })
  const [qrString, setQrString] = useState<string>('')
  const [isExecuteQr, setIsExecuteQR] = useState<boolean>(false)
  const [isRefunded, setIsRefunded] = useState<boolean>(false)
  const [isRefundedToday, setIsRefundedToday] = useState<boolean>(false)
  const [isResponseQr, setIsResponseQr] = useState<any>()
  const [formattedResponse, setFormattedResponse] = useState<FormattedResponse[]>([])

  const debouncedOnScanQR = useCallback((qrString: string) => {
    if (size(qrString) > 200) {
      debouncedResults(() => {
        setIsExecuteQR(true)
      })
    } else {
      setIsRefundedToday(false)
      debouncedResults(() => {
        setIsExecuteQR(false)
      })
      setDataMember({
        fullName: '',
        memberCode: '',
        tokenBalance: null
      })
      setDataRefund({
        memberCode: '',
        tokenAmount: 0,
        totalRefund: 0,
        paymentMethod: ''
      })
      setFormattedResponse([])
      setIsRefunded(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // useEffect(() => {
  //   debouncedOnScanQR(qrString)
  // }, [debouncedOnScanQR, qrString])

  const onSubmitRefund = useCallback(() => {
    try {
      if (dataRefund?.tokenAmount && dataRefund?.paymentMethod) {
        MutationRefund.mutate(
          {
            tokenId,
            qrString,
            tokenAmount: dataRefund?.tokenAmount,
            paymentMethod: dataRefund?.paymentMethod,
            paymentDate: moment().format('YYYY-MM-DD HH:mm:ss')
          },
          {
            onSuccess(data) {
              if (data) {
                // router.push('/token')
                setDataMember({
                  fullName: '',
                  memberCode: '',
                  tokenBalance: null
                })
                setDataRefund({
                  memberCode: '',
                  tokenAmount: 0,
                  totalRefund: 0,
                  paymentMethod: ''
                })
                setFormattedResponse([])
                setQrString('')
                setIsExecuteQR(false)
                setIsRefunded(false)
                setIsRefundedToday(false)
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Refund Successfully Processed'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('error submit refund:', err)
            }
          }
        )
      }
    } catch (err) {
      console.log('error submit refund:', err)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataRefund, dispatch, tokenId])

  useEffect(() => {
    if (isExecuteQr) {
      MutationRefundCheck.mutate(
        { qrString },
        {
          onSuccess({ data }: any) {
            // IF isRefundable false
            // Pass
            setIsResponseQr(data)
            const paymentMethods = ['DM1', 'DM2', 'DM3']
            paymentMethods.forEach((paymentMethod, index) => {
              const dmTopUp = data[paymentMethod.toLowerCase() as keyof ResponseObject]
              const dmRefund = data[`refundMaxDm${index + 1}` as keyof ResponseObject]
              formattedResponse.push({
                paymentMethod: paymentMethod,
                dmTopUp: dmTopUp as number,
                dmRefund: typeof dmRefund === 'number' ? dmRefund : 0
              })
            })
            setIsRefunded(data?.isRefunded)
            setIsRefundedToday(data?.isRefundedToday)
            setDataMember(prev => ({
              ...prev,
              fullName: data?.memberName,
              memberCode: data?.memberCode,
              tokenBalance: data?.tokenValue
            }))
          },
          onError(err: any) {
            console.log('error refund check:', err)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, isExecuteQr])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card sx={{ mt: '24px' }}>
          <CardHeader title={`Refund ${detailToken?.data?.currencyName} ${detailToken?.data?.eventName}`} />

          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <TextField
                    size='small'
                    label='Scan QR'
                    placeholder='Enter Scan QR'
                    fullWidth
                    value={qrString}
                    onChange={e => {
                      debouncedOnScanQR(e?.target?.value)
                      setQrString(e?.target?.value)
                    }}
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
                  />
                  {isRefundedToday ? (
                    <FormHelperText sx={{ color: '#FDB528', fontSize: '13px', p: '10px' }}>
                      Notes: Member has already refunded the token today
                    </FormHelperText>
                  ) : isRefunded ? (
                    <FormHelperText sx={{ color: '#FDB528', fontSize: '13px', p: '10px' }}>
                      Notes: Member has already refunded the token on this event
                    </FormHelperText>
                  ) : null}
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
                        {dataMember.tokenBalance || dataMember.tokenBalance === 0
                          ? numberSeparator(dataMember.tokenBalance)
                          : '-'}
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
                      const floatValue = val.floatValue === undefined ? 0 : val.floatValue

                      setValue('tokenAmount', floatValue)
                      setValue('totalRefund', floatValue * detailToken?.data?.tokenValue)

                      setDataRefund((prev: IPropsRefund) => {
                        return {
                          ...prev,
                          tokenAmount: floatValue,
                          totalRefund: floatValue * detailToken?.data?.tokenValue
                        }
                      })
                    }}
                    value={dataRefund?.tokenAmount}
                    error={get(errors, 'tokenAmount.message', '') === '' ? false : true}
                    helperText={get(errors, 'tokenAmount.message', undefined)}
                  />
                </Grid>

                <Grid item xs={3}>
                  <Typography variant='body1'>Total Refund</Typography>

                  <Typography variant='h6'>
                    Rp.{' '}
                    {dataRefund?.totalRefund === 0 || dataRefund?.totalRefund === undefined
                      ? 0
                      : numberSeparator(dataRefund?.totalRefund)}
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
                      setDataRefund((prev: IPropsRefund) => ({
                        ...prev,
                        paymentMethod: e?.value ?? ''
                      }))
                    }}
                    value={typeOptions?.find((_f: any) => _f.value === dataRefund?.paymentMethod) || null}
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
                {(isResponseQr?.dm1 > 0 || isResponseQr?.dm2 > 0 || isResponseQr?.dm3 > 0) && isExecuteQr && (
                  <>
                    <Grid item xs={6}>
                      <MaterialReactTable
                        columns={columnRefund}
                        data={formattedResponse.length ? formattedResponse : [] || []} //data is undefined on first render
                        initialState={{ showColumnFilters: false, density: 'compact' }}
                        manualPagination
                        manualFiltering
                        enableStickyHeader
                        manualSorting
                        enableSorting={false}
                        enableDensityToggle={false}
                        enableHiding={false}
                        enableFullScreenToggle={false}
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
                        enableRowSelection={false}
                        enablePagination={false}
                        enableColumnFilters={false}
                        enableGlobalFilter={false}
                        positionToolbarAlertBanner='bottom'
                        rowCount={formattedResponse?.length ?? 0}
                        muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                      />
                    </Grid>
                    <Grid item xs={6}></Grid>
                  </>
                )}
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
                  disabled={MutationRefund.isLoading}
                >
                  Cancel
                </Button>

                <Button
                  size='medium'
                  color='primary'
                  variant='contained'
                  onClick={handleSubmit(onSubmitRefund)}
                  disabled={!dataRefund?.paymentMethod || !dataRefund?.tokenAmount || MutationRefund.isLoading}
                >
                  Process
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    detailToken?.data?.currencyName,
    detailToken?.data?.eventName,
    detailToken?.data?.tokenValue,
    qrString,
    isRefundedToday,
    isRefunded,
    dataMember.memberCode,
    dataMember.fullName,
    dataMember.tokenBalance,
    register,
    dataRefund?.tokenAmount,
    dataRefund?.totalRefund,
    dataRefund?.paymentMethod,
    errors,
    isResponseQr?.dm1,
    isResponseQr?.dm2,
    isResponseQr?.dm3,
    isExecuteQr,
    formattedResponse,
    MutationRefund.isLoading,
    handleSubmit,
    onSubmitRefund,
    debouncedOnScanQR,
    setValue,
    router
  ])

  return RenderMain
}

export default RefundToken
