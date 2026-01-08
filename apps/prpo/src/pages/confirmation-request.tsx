// ** React Imports
import { ReactNode, useCallback, useState } from 'react'
import {
  Button,
  Divider,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material'
import jwt from 'jsonwebtoken'

// ** MUI Components
import { styled } from '@mui/material/styles'
import { useAppDispatch } from 'prpo/src/hooks/useStore'
import { useGetListVendorConfirm, useConfirmUpdate, useConfirmReject } from '@prpo/autoapproval'
import { CoreUtilsNumbro } from '@prpo/utils'
import * as Utils from '@prpo/utils'

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

const Img = styled('img')(({ theme }) => ({
  [theme.breakpoints.up('md')]: { width: '40%' },
  [theme.breakpoints.down('md')]: { width: '70%' }
}))

const ConfirmationRequest = () => {
  // const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationUpdate = useConfirmUpdate()
  const mutationReject = useConfirmReject()
  const [listActualQty, setlistActualQty] = useState<any>([])
  const [actualSubTotal, setActualSubTotal] = useState<Array<number>>([])
  const urlParams = new URLSearchParams(window.location.search)
  const poFromUrl = urlParams.get('token')
  const token = poFromUrl as string
  const decoded: any = jwt.decode(token, { complete: true })

  const getListTable = useGetListVendorConfirm({ poNum: decoded !== null ? decoded.payload.po_num : '' })
  const { data, isLoading } = getListTable

  const onActionConfirm = useCallback(() => {
    let checkQty: any = []
    data[0].po_detail.map((e: any, idx: number) => {
      checkQty[idx] = e.qty >= listActualQty[idx]?.actual_qty
    })

    const isSuccess = checkQty.includes(false)
    if (listActualQty.length === data[0].po_detail.length) {
      if (!isSuccess) {
        try {
          mutationUpdate.mutate([...listActualQty], {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: `Successfully approve the order request`
                  })
                )
              }
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          })
        } catch (error) {
          console.log('err>>response>>submit', error)
        }
      } else {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `Actual Qty cannot be more than Qty`
          })
        )
      }
    } else {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: `Actual Qty is Required`
        })
      )
    }
  }, [listActualQty, data])

  const onActionReject = useCallback(() => {
    const payload = decoded !== null ? decoded.payload.po_num : ''
    try {
      mutationReject.mutate(
        { payload },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: `Successfully Reject the order request`
                })
              )
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [listActualQty, decoded])

  const onChangeInput = useCallback((e: any, tax: any) => {
    let value = e.reduce((partialSum: any, a: any) => partialSum + a, 0)
    let elSub: any = document.getElementById('resultSubtotalActual')
    let elTotal: any = document.getElementById('resultTotalActual')
    if (elSub !== null) {
      elSub.innerHTML = CoreUtilsNumbro.default.formatCurrency(value)
      elTotal.innerHTML = CoreUtilsNumbro.default.formatCurrency(value + Number(tax))
    }
  }, [])

  // console.log("valueQty", valueQty);

  return (
    <>
      {!isLoading && data !== undefined && (
        <Grid
          container
          sx={theme => ({
            px: 20,
            py: 15,
            bgcolor: 'white',
            [theme.breakpoints.down('md')]: { px: 5, py: 5 }
          })}
        >
          <Grid item xs={12} md={8}>
            <Img alt='ismaya-logo' src='/images/ismaya-logo.png' />
          </Grid>
          <Grid
            item
            xs={12}
            md={4}
            sx={theme => ({
              mt: 0,
              [theme.breakpoints.down('md')]: { mt: 5 }
            })}
          >
            <Grid container>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                Date
              </Grid>
              <Grid item xs={6}>
                : {data[0].po_header.po_date}
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                Buyer
              </Grid>
              <Grid item xs={6}>
                : {data[0].po_header.created_by}
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                Terms
              </Grid>
              <Grid item xs={6}>
                : {data[0].po_header.vendor_terms_code}
              </Grid>
            </Grid>
          </Grid>
          <Grid
            item
            xs={12}
            sx={theme => ({
              mt: 15,
              [theme.breakpoints.down('md')]: { mt: 5 }
            })}
          >
            <Typography variant='h5'>{data[0].po_header.site_name}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <p style={{ fontWeight: 600 }}>Vendor :</p>
            <p style={{ margin: 0 }}>Vendor Name</p>
            <p style={{ margin: 0 }}>Vendor Address</p>
            <p style={{ margin: 0 }}>Vendor Contact</p>
            {/* <p style={{ margin: 0 }}>{data[0].po_header.vendor_name}</p>
            <p style={{ margin: 0 }}>
              {data[0].po_header.vendor_address1} - {data[0].po_header.vendor_city}
            </p>
            <p style={{ margin: 0 }}>
              {data[0].po_header.vendor_contact} {data[0].po_header.vendor_phone}
            </p> */}
          </Grid>
          <Grid item xs={12} md={6}>
            <p style={{ fontWeight: 600 }}>Ship To :</p>
            <p style={{ margin: 0 }}>{data[0].po_header.whse_name}</p>
            <p style={{ margin: 0 }}>{data[0].po_header.whse_address1}</p>
          </Grid>
          <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <p style={{ fontWeight: 600, marginBottom: 0 }}>{data[0].po_header.remarks}</p>
            <p style={{ marginBottom: 0, color: 'red', fontSize: 14 }}>* Insert Actual Qty</p>
          </Grid>
          <Grid
            item
            xs={12}
            sx={theme => ({
              mt: 2,
              border: '1px solid #EFEEEB',
              borderRadius: '8px',
              [theme.breakpoints.down('md')]: { mt: 2 }
            })}
          >
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 650 }} size='small' aria-label='simple table'>
                <TableHead>
                  <TableRow>
                    <TableCell>Line</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell width={280}>item</TableCell>
                    <TableCell align='right'>Unit Cost</TableCell>
                    <TableCell align='center' width={150}>
                      Qty
                    </TableCell>
                    <TableCell align='right'>Total</TableCell>
                    <TableCell align='center' width={150}>
                      Actual Qty
                    </TableCell>
                    <TableCell width={200}>Notes</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data[0].po_detail.map((row: any, index: number) => (
                    <TableRow key={index} sx={{ '&:last-of-type td, &:last-of-type th': { border: 0 } }}>
                      <TableCell>{row.po_line}</TableCell>
                      <TableCell>{row.due_date}</TableCell>
                      <TableCell>{row.item_desc}</TableCell>
                      <TableCell align='right'>{CoreUtilsNumbro.default.formatCurrency(row.after_discount)}</TableCell>
                      <TableCell align='center'>
                        <Grid container sx={{ width: '100px', bgcolor: '#EFEEEB', px: 2, py: 1, borderRadius: 4 }}>
                          <Grid item xs={6} sx={{ borderRight: '1px solid black' }}>
                            {row.qty}
                          </Grid>
                          <Grid item xs={6}>
                            {row.uom}
                          </Grid>
                        </Grid>
                      </TableCell>
                      <TableCell align='right'>{CoreUtilsNumbro.default.formatCurrency(row.subtotal_price)}</TableCell>
                      <TableCell align='left'>
                        <Grid container sx={{ border: '1px solid #EFEEEB', px: 2, py: 1, borderRadius: 4 }}>
                          <Grid item xs={6} sx={{ borderRight: '1px solid black' }}>
                            <div style={{ width: '100px' }}>
                              <input
                                type='number'
                                min={0}
                                max={row.qty}
                                className='inputConfirmRequest'
                                autoFocus={index === 0 ? true : false}
                                onChange={e => {
                                  let tempData = data[0].po_detail.findIndex((obj: any) => obj.po_line == row.po_line)
                                  listActualQty[tempData] = {
                                    actual_qty: Number(e.target.value),
                                    po_num: row.po_num,
                                    po_line: row.po_line
                                  }

                                  actualSubTotal[tempData] = Number(e.target.value) * Number(row.after_discount)
                                  onChangeInput(actualSubTotal, data[0].po_header.tax)
                                  setlistActualQty(listActualQty)
                                }}
                                style={{
                                  fontFamily: 'Inter,sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto',
                                  width: '40px',
                                  border: 'none',
                                  outline: 'none',
                                  textAlign: 'right',
                                  color: 'rgba(76, 78, 100, 0.87)'
                                }}
                              />
                            </div>
                          </Grid>
                          <Grid item xs={6} sx={{ textAlign: 'center' }}>
                            {row.uom}
                          </Grid>
                        </Grid>
                      </TableCell>
                      <TableCell>{row.remarks}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
          <Grid item xs={2} md={9}></Grid>
          <Grid item xs={10} md={3} sx={{ mt: 15 }}>
            <Grid container>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                SubTotal{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                {CoreUtilsNumbro.default.formatCurrency(data[0].po_header.subtotal_price)}
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                Tax{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                {CoreUtilsNumbro.default.formatCurrency(data[0].po_header.tax)}
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                Total{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                {CoreUtilsNumbro.default.formatCurrency(data[0].po_header.total_price)}
              </Grid>
              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                Actual SubTotal{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                <p id='resultSubtotalActual' style={{ margin: 0 }}>
                  0
                </p>
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                Tax{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                {CoreUtilsNumbro.default.formatCurrency(data[0].po_header.tax)}
              </Grid>
              <Grid item xs={6} sx={{ fontWeight: 700 }}>
                {' '}
                Actual Total{' '}
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                <p id='resultTotalActual' style={{ margin: 0 }}>
                  {CoreUtilsNumbro.default.formatCurrency(data[0].po_header.tax)}
                </p>
              </Grid>
              <Grid item xs={12} sx={{ textAlign: 'right', mt: 5 }}>
                <Button
                  color='error'
                  variant='contained'
                  sx={{ mr: 2 }}
                  size='medium'
                  type='button'
                  onClick={() => onActionReject()}
                >
                  Reject
                </Button>
                <Button
                  color='primary'
                  variant='contained'
                  size='medium'
                  type='button'
                  onClick={() => onActionConfirm()}
                >
                  Confirm
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      )}
    </>
  )
}

ConfirmationRequest.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>
ConfirmationRequest.guestGuard = true

export default ConfirmationRequest
