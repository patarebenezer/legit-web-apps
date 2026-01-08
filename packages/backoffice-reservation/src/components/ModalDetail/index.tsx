import React, { useMemo } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, Grid, Typography } from '@mui/material'
import moment from 'moment'
import { startCase, camelCase } from 'lodash'
import { CoreUtilsNumbro } from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data: any
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

export function ModalAddBrand(props: IProps) {
  const { openModal, toggle, data } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Status</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    <Box
                      sx={theme => ({
                        backgroundColor:
                          data?.status === 'COMPLETED'
                            ? '#e5f8fe'
                            : data?.status === 'FINISH_BY_OUTLET'
                            ? '#eefbe5'
                            : data?.status === 'WAITING'
                            ? '#f3eada'
                            : data?.status === 'SUBMITTED'
                            ? '#eefbe5'
                            : data?.status === 'CANCELLED'
                            ? theme.palette.error.main
                            : '#FFF',
                        borderRadius: '16px',
                        color:
                          data?.status === 'COMPLETED'
                            ? '#26c4f6'
                            : data?.status === 'FINISH_BY_OUTLET'
                            ? '#72e128'
                            : data?.status === 'WAITING'
                            ? '#fdb528'
                            : data?.status === 'SUBMITTED'
                            ? '#72e128'
                            : '#fff',
                        minWidth: '9ch',
                        p: '0.25rem',
                        textAlign: 'center',
                        alignItems: 'center',
                        marginLeft: '0.5rem' // Adding margin for spacing between the spans and the box
                      })}
                    >
                      {data?.status ? (
                        data?.status === 'FINISH_BY_OUTLET' ? (
                          <span>Finished By Outlet</span>
                        ) : (
                          data?.status
                        )
                      ) : (
                        <span>-</span>
                      )}
                    </Box>
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Order ID</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.orderId ? '-' : data?.orderId}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Order Date</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.orderDate ? '-' : moment(data?.orderDate).format('YYYY-MM-DD')}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Transaction type</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.transactionType ? '-' : toPascalCase(data?.transactionType)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Menu ID</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.menuId ? '-' : data?.menuId}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Menu Name</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.menuName ? '-' : data?.menuName}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>QTY</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.quantity ? '-' : CoreUtilsNumbro.default.formatCurrency(data?.quantity)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Subtotal</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.total ? '-' : 'Rp.' + CoreUtilsNumbro.default.formatCurrency(data?.total)}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Brand</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.brand ? '-' : data?.brand}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Outlet</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.outlet ? '-' : data?.outlet}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6} sm={6}>
                  <Typography sx={{ fontWeight: 500, color: 'rgba(76, 78, 100, 0.68)' }}>Payment Type</Typography>
                  <Typography sx={{ fontWeight: 600, color: 'rgba(76, 78, 100, 0.87)' }}>
                    {!data?.paymentType ? '-' : data?.paymentType}
                  </Typography>
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' variant='contained' onClick={toggle}>
                Close
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [
    data?.brand,
    data?.menuId,
    data?.menuName,
    data?.orderDate,
    data?.orderId,
    data?.outlet,
    data?.paymentType,
    data?.quantity,
    data?.status,
    data?.total,
    data?.transactionType,
    openModal,
    toggle
  ])

  return renderMain
}

export default ModalAddBrand
