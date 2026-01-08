/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Grid, Typography, Button } from '@mui/material'

/* Icon Imports */
import { East, WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import { IProps } from './types'

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',' })

const SubmitConfirmationModal: React.FC<IProps> = props => {
  const {
    open,
    isReturnActive,
    defaultQtyReceived,
    currentQtyReceived,
    defaultQtyReturn,
    currentQtyReturn,
    onConfirmButtonClick,
    onClose
  } = props

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle
        textAlign='center'
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '16px',
          backgroundColor: '#FDB5280D',
          maxWidth: '16ch',
          margin: 'auto',
          my: 4,
          gap: 3
        }}
      >
        <WarningAmberOutlined sx={{ width: '30px', height: '30px' }} color='warning' />
        <Typography sx={{ color: '#fdb528', fontWeight: 600 }} variant='h6'>
          Confirmation
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography fontSize='large' textAlign='center'>{`Are you sure to ${
          isReturnActive ? 'cancel ' : ''
        } return item ?`}</Typography>
      </DialogContent>
      <DialogContent>
        <Typography fontSize='large' textAlign='center'>{`Your changes on ${
          isReturnActive ? 'return quantity ' : 'received quantity '
        } will be lost`}</Typography>
      </DialogContent>
      <DialogContent>
        <Grid container spacing={3}>
          <Grid item xs>
            <Typography fontSize='large' textAlign='end'>
              {format(isReturnActive ? currentQtyReturn : currentQtyReceived)}
            </Typography>
          </Grid>
          <Grid item xs='auto'>
            <East />
          </Grid>
          <Grid item xs>
            <Typography fontSize='large' sx={{ flexGrow: 1 }}>
              {format(isReturnActive ? defaultQtyReturn : defaultQtyReceived)}
            </Typography>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          No
        </Button>
        <Button variant='contained' onClick={onConfirmButtonClick}>
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SubmitConfirmationModal
