/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const ForecastPeriodChangeWarnModal: React.FC<IProps> = props => {
  const { totalInvalidEntries, onConfirmButtonClick, onCancelButtonClick } = props

  return (
    <Dialog fullWidth {...props}>
      <DialogTitle
        textAlign='center'
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: '16px',
          backgroundColor: '#FDB5280D',
          maxWidth: '29ch',
          margin: 'auto',
          my: 4,
          gap: 3
        }}
      >
        <WarningAmberOutlined sx={{ width: '30px', height: '30px' }} color='warning' />
        <Typography sx={{ color: '#fdb528', fontWeight: 600 }} variant='h6'>
          Forecast Period Changes
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>{`Please remember that ${totalInvalidEntries} invalid entries will be permanently deleted as a result.`}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onCancelButtonClick}>
          {'No'}
        </Button>
        <Button variant='contained' onClick={onConfirmButtonClick}>
          {'Yes'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ForecastPeriodChangeWarnModal
