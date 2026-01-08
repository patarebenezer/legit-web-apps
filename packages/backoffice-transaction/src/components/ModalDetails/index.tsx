import React, { useMemo, useEffect, useState } from 'react'
import {
  Dialog,
  DialogActions,
  DialogContent,
  Grid,
  Button,
  Typography,
  DialogTitle,
  Box,
  TableContainer,
  Table,
  TableBody,
  TableRow
} from '@mui/material'
import TableCell, { TableCellBaseProps } from '@mui/material/TableCell'
import { styled } from '@mui/material/styles'
import { useGetListTable } from '../../hook'
import moment from 'moment'
import { Star } from '@mui/icons-material'
import { IListTransaction } from 'src/types'
import { Commons } from '@backoffice/utils'
import { startCase, camelCase } from 'lodash'

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ').toUpperCase()
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  cartId: any
  newDate: any
  visible: any
  actionFinishByOutlet: (_row: IListTransaction) => void
  toggleModalDeliveryDetails: (_row: IListTransaction) => void
  actionCalculateCoins: (_row: IListTransaction) => void
  fetchData: any
  fetchingSubmit: any
}

const MUITableCell = styled(TableCell)<TableCellBaseProps>(({ theme }) => ({
  borderBottom: 1,
  padding: `${theme.spacing(1, 1)} !important`,
  width: '50%'
}))

export function ModalDetails(props: IProps) {
  const {
    openModal,
    toggle,
    cartId,
    newDate,
    visible,
    actionFinishByOutlet,
    toggleModalDeliveryDetails,
    fetchData,
    actionCalculateCoins,
    fetchingSubmit
  } = props
  const [clickCalculate, setClickCalculate] = useState<boolean>(false)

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

  const dataTable = useGetListTable({
    newDate,
    cartId
  })
  const { data, refetch } = dataTable

  useEffect(() => {
    if (openModal) {
      setClickCalculate(false)
    }
  }, [openModal])

  useEffect(() => {
    if (openModal && fetchData) {
      refetch()
    }
  }, [openModal, refetch, fetchData])

  useEffect(() => {
    if (clickCalculate) {
      if (openModal && fetchingSubmit) {
        refetch()
      }
      refetch()
    }
  }, [openModal, refetch, fetchingSubmit, clickCalculate])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Transaction Detail
            </Typography>
          </DialogTitle>
          <Grid container spacing={6}>
            <DialogContent sx={{ padding: 16 }}>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <TableContainer>
                    <Table>
                      <TableBody>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>STATUS</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Box
                              sx={theme => ({
                                backgroundColor:
                                  // data?.data[0]?.status === 'COMPLETED' && data?.data[0]?.transactionType !== 'takeAway'
                                  //   ? '#e5f8fe'
                                  //   : data?.data[0]?.status === 'COMPLETED' &&
                                  //     data?.data[0]?.transactionType === 'takeAway'
                                  //   ? '#fff6e5'
                                  //   : data?.data[0]?.status === 'FINISH_BY_OUTLET'
                                  //   ? '#eefbe5'
                                  //   : data?.data[0]?.status === 'WAITING'
                                  //   ? '#f3eada'
                                  //   : data?.data[0]?.status === 'SUBMITTED' &&
                                  //     data?.data[0]?.transactionType !== 'takeAway'
                                  //   ? '#eefbe5'
                                  //   : data?.data[0]?.status === 'SUBMITTED' &&
                                  //     data?.data[0]?.transactionType === 'takeAway'
                                  //   ? '#edeff1'
                                  //   : theme.palette.error.main,
                                  data?.data[0]?.status === 'COMPLETED'
                                    ? '#e5f8fe'
                                    : data?.data[0]?.status === 'FINISH_BY_OUTLET'
                                    ? '#eefbe5'
                                    : data?.data[0]?.status === 'WAITING'
                                    ? '#f3eada'
                                    : data?.data[0]?.status === 'SUBMITTED'
                                    ? '#eefbe5'
                                    : data?.data[0]?.status === 'CANCELLED'
                                    ? theme.palette.error.main
                                    : '',
                                borderRadius: '16px',
                                color:
                                  // data?.data[0]?.status === 'COMPLETED' && data?.data[0]?.transactionType !== 'takeAway'
                                  //   ? '#26c4f6'
                                  //   : data?.data[0]?.status === 'COMPLETED' &&
                                  //     data?.data[0]?.transactionType === 'takeAway'
                                  //   ? '#FDB528'
                                  //   : data?.data[0]?.status === 'FINISH_BY_OUTLET'
                                  //   ? '#72e128'
                                  //   : data?.data[0]?.status === 'WAITING'
                                  //   ? '#fdb528'
                                  //   : data?.data[0]?.status === 'SUBMITTED' &&
                                  //     data?.data[0]?.transactionType !== 'takeAway'
                                  //   ? '#72e128'
                                  //   : data?.data[0]?.status === 'SUBMITTED' &&
                                  //     data?.data[0]?.transactionType === 'takeAway'
                                  //   ? '#6D788D'
                                  //   : '#fff',
                                  data?.data[0]?.status === 'COMPLETED'
                                    ? '#26c4f6'
                                    : data?.data[0]?.status === 'FINISH_BY_OUTLET'
                                    ? '#72e128'
                                    : data?.data[0]?.status === 'WAITING'
                                    ? '#fdb528'
                                    : data?.data[0]?.status === 'SUBMITTED'
                                    ? '#72e128'
                                    : '#fff',
                                maxWidth: '17ch',
                                p: '0.25rem',
                                textAlign: 'center',
                                alignItems: 'center'
                              })}
                            >
                              {/* {data?.data[0]?.status ? (
                                data?.data[0]?.status === 'FINISH_BY_OUTLET' ? (
                                  <span>Finished By Outlet</span>
                                ) : data?.data[0]?.status === 'SUBMITTED' &&
                                  data?.data[0]?.transactionType === 'takeAway' ? (
                                  <span>Un-picked</span>
                                ) : data?.data[0]?.status === 'COMPLETED' &&
                                  data?.data[0]?.transactionType === 'takeAway' ? (
                                  <span>Picked Up</span>
                                ) : (
                                  data?.data[0]?.status
                                )
                              ) : (
                                <span>-</span>
                              )} */}
                              {data?.data[0]?.status ? (
                                data?.data[0]?.status === 'FINISH_BY_OUTLET' ? (
                                  <span>Finished By Outlet</span>
                                ) : (
                                  data?.data[0]?.status
                                )
                              ) : (
                                <span>-</span>
                              )}
                            </Box>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>ORDER ID</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2' sx={{ color: '#666CFF' }}>
                              {data?.data[0]?.billNum ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>SALES NUM</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2' sx={{ color: '#666CFF' }}>
                              {data?.data[0]?.salesNo ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>ORDER DATE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              {moment(data?.data[0]?.orderDate).format('DD-MM-YYYY hh:mm A')}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>MEMBER CODE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2' sx={{ color: '#666CFF' }}>
                              {data?.data[0]?.memberCode ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>NAME</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.name ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>PHONE NO</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.phoneNumber ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>EMAIL</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.email ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>ADDRESS</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.address ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>TRANSACTION TYPE</Typography>
                          </MUITableCell>
                          <Typography variant='body2' sx={{ color: '#666CFF' }}>
                            {data?.data[0]?.transactionType ? (
                              data?.data[0]?.transactionType === 'delivery' && data?.data[0]?.status !== 'WAITING' ? (
                                <Box
                                  sx={{ color: '#666CFF', cursor: 'pointer' }}
                                  onClick={() => {
                                    toggleModalDeliveryDetails(data?.data[0])
                                  }}
                                >
                                  {data?.data[0]?.transactionType?.charAt(0).toUpperCase() +
                                    data?.data[0]?.transactionType
                                      ?.slice(1)
                                      .split(/(?=[A-Z])/)
                                      .join(' ')}
                                </Box>
                              ) : (
                                // : data?.data[0]?.transactionType === 'takeAway' ? (
                                // 'Pick Up'
                                // )
                                data?.data[0]?.transactionType?.charAt(0).toUpperCase() +
                                data?.data[0]?.transactionType
                                  ?.slice(1)
                                  .split(/(?=[A-Z])/)
                                  .join(' ')
                              )
                            ) : (
                              <span>-</span>
                            )}
                          </Typography>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>MENU ID</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.menuId ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>MENU NAME</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.menuName ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>QTY</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.qty ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>DISCOUNT</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              Rp.{' '}
                              {data?.data[0]?.discount ? Commons.numberSeparator(data?.data[0]?.discount) : '-' ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>VOUCHER CODE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.voucherCode ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>VOUCHER TYPE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.voucherType ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>VOUCHER PROGRESS</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.voucherProgress ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>DELIVERY FEE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              Rp.{' '}
                              {data?.data[0]?.deliveryFee ? Commons.numberSeparator(data?.data[0]?.deliveryFee) : '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>SUB TOTAL</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            {data?.data[0]?.transactionType !== 'takeAwayEvent' ? (
                              <Typography variant='body2'>
                                Rp.{' '}
                                {data?.data[0]?.subTotal
                                  ? Commons.numberSeparator(data?.data[0]?.subTotal)
                                  : '-' ?? '-'}
                              </Typography>
                            ) : (
                              <Typography variant='body2'>
                                {data?.data[0]?.subTotal
                                  ? Commons.numberSeparator(data?.data[0]?.subTotal)
                                  : '-' ?? '-'}{' '}
                                Token
                              </Typography>
                            )}
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>TOTAL AMOUNT</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            {data?.data[0]?.transactionType !== 'takeAwayEvent' ? (
                              <Typography variant='body2'>
                                Rp.{' '}
                                {data?.data[0]?.totalAmount ? Commons.numberSeparator(data?.data[0]?.totalAmount) : '-'}
                              </Typography>
                            ) : (
                              <Typography variant='body2'>
                                {data?.data[0]?.totalAmount ? Commons.numberSeparator(data?.data[0]?.totalAmount) : '-'}{' '}
                                Token
                              </Typography>
                            )}
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>COINS USE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              {Commons.numberSeparator(data?.data[0]?.coinUse) ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>EARNING COINS</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              {Commons.numberSeparator(data?.data[0]?.earningCoin) ?? '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>BRAND</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.brandName ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>BRAND ID</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.brandId ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>OUTLET</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.outletName ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>PAYMENT TYPE</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              {data?.data[0]?.paymentType ? toPascalCase(data?.data[0]?.paymentType) : '-'}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>OTHER COST</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.isOtherCost ? 'Yes' : 'No' ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>REVIEW</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            {data?.data[0]?.rateValue === null ? (
                              <span>-</span>
                            ) : data?.data[0]?.rateValue === 1 ? (
                              <Box
                                sx={{
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                              </Box>
                            ) : data?.data[0]?.rateValue === 2 ? (
                              <Box
                                sx={{
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                              </Box>
                            ) : data?.data[0]?.rateValue === 3 ? (
                              <Box
                                sx={{
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                              </Box>
                            ) : data?.data[0]?.rateValue === 4 ? (
                              <Box
                                sx={{
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                              </Box>
                            ) : data?.data[0]?.rateValue === 5 ? (
                              <Box
                                sx={{
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                                <Star
                                  sx={{
                                    fontSize: '20px',
                                    color: '#FDB528'
                                  }}
                                />
                              </Box>
                            ) : (
                              <span>-</span>
                            )}
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>COMMENT</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.comment ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>MEMBER TIER</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.tierName ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>PLATFORM</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>
                              {data?.data[0]?.platform ? (
                                data?.data[0]?.platform === '' || data?.data[0]?.platform === null ? (
                                  <span>-</span>
                                ) : data?.data[0]?.platform === 'android' ? (
                                  <span>Android</span>
                                ) : data?.data[0]?.platform === 'ios' ? (
                                  <span>iOS</span>
                                ) : data?.data[0]?.platform === 'POS' ? (
                                  <span>POS</span>
                                ) : data?.data[0]?.platform?.startsWith('chrome') ||
                                  data?.data[0]?.platform?.startsWith('Chrome') ||
                                  data?.data[0]?.platform?.startsWith('safari') ||
                                  data?.data[0]?.platform?.startsWith('Safari') ||
                                  data?.data[0]?.platform?.startsWith('opera') ||
                                  data?.data[0]?.platform?.startsWith('Opera') ||
                                  data?.data[0]?.platform?.startsWith('edge') ||
                                  data?.data[0]?.platform?.startsWith('Edge') ||
                                  data?.data[0]?.platform?.startsWith('firefox') ||
                                  data?.data[0]?.platform?.startsWith('Firefox') ||
                                  data?.data[0]?.platform?.startsWith('ucbrowser') ? (
                                  <span>PWA</span>
                                ) : (
                                  <span>{toPascalCase(data?.data[0]?.platform)}</span>
                                )
                              ) : (
                                <span>-</span>
                              )}
                            </Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>APPS VERSION</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.appVersion ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>CALCULATE COINS</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            {fetchingSubmit === true ? (
                              <span>Loading..</span>
                            ) : data?.data[0]?.isCoinRecalculated === true ? (
                              <Box
                                sx={{
                                  color: '#FFFFFF',
                                  backgroundColor: '#6D788D',
                                  borderRadius: '16px',
                                  maxWidth: '12ch',
                                  p: '0.25rem',
                                  textAlign: 'center',
                                  alignItems: 'center'
                                }}
                              >
                                Calculate
                              </Box>
                            ) : data?.data[0]?.calculate === true ? (
                              <Box
                                sx={theme => ({
                                  backgroundColor: visible ? theme.palette.primary.main : '#9A9CB2',
                                  borderRadius: '16px',
                                  color: '#fff',
                                  maxWidth: '12ch',
                                  p: '0.25rem',
                                  textAlign: 'center',
                                  alignItems: 'center',
                                  cursor: 'pointer'
                                })}
                                onClick={() => {
                                  if (visible) {
                                    actionCalculateCoins(data?.data[0])
                                    setClickCalculate(true)
                                  }
                                }}
                              >
                                Calculate
                              </Box>
                            ) : (
                              <span>-</span>
                            )}
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>CONFIRM FINISH BY OUTLET</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            {data?.data[0]?.status === 'FINISH_BY_OUTLET' ? (
                              <Box
                                sx={{
                                  color: '#FFFFFF',
                                  backgroundColor: '#6D788D',
                                  borderRadius: '16px',
                                  maxWidth: '12ch',
                                  p: '0.25rem',
                                  textAlign: 'center',
                                  alignItems: 'center'
                                }}
                              >
                                Confirmed
                              </Box>
                            ) : data?.data[0]?.deliveryTrackingStatusNow === 'Finish by Outlet' &&
                              data?.data[0]?.status === 'SUBMITTED' &&
                              data?.data[0]?.transactionType === 'delivery' ? (
                              <Box
                                sx={theme => ({
                                  backgroundColor: visible ? theme.palette.primary.main : '#9A9CB2',
                                  borderRadius: '16px',
                                  color: '#fff',
                                  maxWidth: '12ch',
                                  p: '0.25rem',
                                  textAlign: 'center',
                                  alignItems: 'center',
                                  cursor: 'pointer'
                                })}
                                onClick={() => {
                                  if (visible) {
                                    actionFinishByOutlet(data?.data[0])
                                  }
                                }}
                              >
                                Confirm
                              </Box>
                            ) : (
                              <span>-</span>
                            )}
                          </MUITableCell>
                        </TableRow>
                        <TableRow>
                          <MUITableCell>
                            <Typography variant='body2'>CONFIRMED BY</Typography>
                          </MUITableCell>
                          <MUITableCell>
                            <Typography variant='body2'>{data?.data[0]?.confirmedByName ?? '-'}</Typography>
                          </MUITableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' type='submit' onClick={toggle} variant='contained'>
                Close
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [
    openModal,
    toggle,
    actionCalculateCoins,
    fetchingSubmit,
    data?.data,
    toggleModalDeliveryDetails,
    actionFinishByOutlet,
    visible
  ])

  return renderMain
}

export default ModalDetails
