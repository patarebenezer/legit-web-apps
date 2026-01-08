import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box, DialogContent, Grid } from '@mui/material'
import { startCase, camelCase } from 'lodash'

interface IProps {
  isModalOpen: boolean
  toggle?: () => void
  onSubmit: () => void
  submit: boolean
  detailToken: any
  dataMember: any
  dataTopUp: any
}

const toPascalCase = (str: any) => {
  return startCase(camelCase(str)).replace(/ /g, ' ')
}

const numberSeparator = (number: any) => {
  const formattedNumber = number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return formattedNumber
}

export function ModalConfirmTopUp(props: IProps) {
  const { isModalOpen, toggle, onSubmit, detailToken, dataMember, dataTopUp, submit } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          sx={{
            '& .MuiDialog-container': {
              '& .MuiPaper-root': {
                width: '100%',
                maxWidth: '800px' // Set your width here
              }
            }
          }}
          open={isModalOpen}
          onClose={toggle}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <DialogTitle sx={{ textAlign: 'center', mt: '10px' }}>
            <Typography variant='h4'>Confirmation</Typography>
            <Typography sx={{ mt: '5px' }}>Please check again to make sure the data is correct</Typography>
          </DialogTitle>
          <DialogContent sx={{ mt: '20px', mx: '30px' }}>
            <Grid container>
              <Grid item xs={3}>
                <Typography>Token Name</Typography>
                <Typography sx={{ my: '15px' }}>Member Name</Typography>
                <Typography sx={{ my: '15px' }}>Phone Number</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>{`: ${detailToken?.eventName}`}</Typography>
                <Typography sx={{ my: '15px' }}>{`: ${dataMember?.fullName}`}</Typography>
                <Typography sx={{ my: '15px' }}>{`: ${dataMember?.mobilePhoneNumber}`}</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>Payment Method</Typography>
                <Typography sx={{ my: '15px' }}>Token Amount</Typography>
                <Typography sx={{ my: '15px' }}>Total Payment</Typography>
              </Grid>
              <Grid item xs={3}>
                <Typography>{`: ${
                  dataTopUp?.paymentMethod ? toPascalCase(dataTopUp?.paymentMethod) : '-'
                }`}</Typography>
                <Typography sx={{ my: '15px' }}>
                  : {dataTopUp?.tokenAmount ? numberSeparator(dataTopUp?.tokenAmount) : 0}
                </Typography>
                <Typography sx={{ my: '15px' }}>
                  : Rp.{dataMember?.totalPayment ? numberSeparator(dataMember?.totalPayment) : 0}
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='contained' disabled={submit} onClick={onSubmit}>
                Submit
              </Button>
              <Button size='large' color='primary' variant='outlined' disabled={submit} onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [
    isModalOpen,
    toggle,
    detailToken?.eventName,
    dataMember?.fullName,
    dataMember?.mobilePhoneNumber,
    dataMember?.totalPayment,
    dataTopUp?.paymentMethod,
    dataTopUp?.tokenAmount,
    submit,
    onSubmit
  ])

  return renderMain
}

export default ModalConfirmTopUp
