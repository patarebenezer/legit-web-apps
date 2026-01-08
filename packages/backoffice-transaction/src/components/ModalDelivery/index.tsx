import React, { useEffect, useMemo } from 'react'
import {
  Dialog,
  DialogActions,
  DialogContent,
  Grid,
  TextField,
  Button,
  Typography,
  DialogTitle,
  Box,
  Link
} from '@mui/material'
import MaterialReactTable from 'material-react-table'
import columns from './column'
import { useGetTracking } from 'src/hook'
import { isEmpty } from 'lodash'

interface IProps {
  openModal: boolean
  toggle?: () => void
  cart: any
}

export function ModalDelivery(props: IProps) {
  const { openModal, toggle, cart } = props
  const { data: dataGetTracking } = useGetTracking({ cartId: cart })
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

  const styleLink = {
    '& .MuiInputBase-input': {
      WebkitTextFillColor: '#5A5FE0',
      cursor: 'pointer'
    }
  }

  useEffect(() => {
    if (openModal && !isEmpty(dataGetTracking?.data) && dataGetTracking?.data !== undefined) {
      return
    }
  }, [
    openModal,
    dataGetTracking?.data?.deliveryTo,
    dataGetTracking?.data?.status,
    dataGetTracking?.data?.deliveryFrom,
    dataGetTracking?.data?.driverName,
    dataGetTracking?.data?.driverPhone,
    dataGetTracking?.data?.trackingUrl
  ])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Delivery
            </Typography>
          </DialogTitle>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    disabled
                    sx={style}
                    label='Nama Driver'
                    fullWidth
                    value={dataGetTracking?.data?.driverName ? dataGetTracking?.data?.driverName : '-'}
                    id='outlined-search'
                    className='form-control'
                    color='error'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    id='outlined-search'
                    label='No HP Driver'
                    disabled
                    sx={style}
                    value={dataGetTracking?.data?.driverPhone ? dataGetTracking?.data?.driverPhone : '-'}
                    fullWidth
                    color='error'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  {dataGetTracking?.data?.trackingUrl ? (
                    <Link rel='noopener noreferrer' href={dataGetTracking?.data?.trackingUrl} target='_blank'>
                      <TextField
                        size='small'
                        className='form-control'
                        id='outlined-search'
                        label='Live Tracking URL'
                        sx={styleLink}
                        value={dataGetTracking?.data?.trackingUrl ? dataGetTracking?.data?.trackingUrl : '-'}
                        fullWidth
                        color='error'
                        InputProps={{
                          readOnly: true
                        }}
                        InputLabelProps={{ shrink: true }}
                      />
                    </Link>
                  ) : (
                    <TextField
                      size='small'
                      className='form-control'
                      id='outlined-search'
                      label='Live Tracking URL'
                      disabled
                      sx={style}
                      value={dataGetTracking?.data?.trackingUrl ? dataGetTracking?.data?.trackingUrl : '-'}
                      fullWidth
                      color='error'
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    id='outlined-search'
                    label='Pickup Location'
                    disabled
                    sx={style}
                    value={dataGetTracking?.data?.deliveryFrom ? dataGetTracking?.data?.deliveryFrom : '-'}
                    fullWidth
                    color='error'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    id='outlined-search'
                    label='Delivery Destination'
                    disabled
                    sx={style}
                    value={dataGetTracking?.data?.deliveryTo ? dataGetTracking?.data?.deliveryTo : '-'}
                    fullWidth
                    color='error'
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <MaterialReactTable
                    columns={columns()}
                    data={dataGetTracking?.data?.status || []}
                    enableStickyHeader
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
                    initialState={{
                      showColumnFilters: false,
                      density: 'compact'
                    }}
                    enablePagination={false}
                    enableSorting={false}
                    enableTopToolbar={false}
                    muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                    positionToolbarAlertBanner='bottom'
                  />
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
    dataGetTracking?.data?.deliveryTo,
    dataGetTracking?.data?.status,
    dataGetTracking?.data?.deliveryFrom,
    dataGetTracking?.data?.driverName,
    dataGetTracking?.data?.driverPhone,
    dataGetTracking?.data?.trackingUrl,
    openModal,
    toggle
  ])

  return renderMain
}

export default ModalDelivery
