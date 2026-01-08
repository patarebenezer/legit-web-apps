/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const SubmitForecastConfirmationModal: React.FC<IProps> = props => {
  const { totalEntries, onConfirmButtonClick, onCancelButtonClick } = props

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
          Confirmation
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>{`You're about to continue with ${totalEntries} promotion data.`}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onCancelButtonClick}>
          {'Cancel'}
        </Button>
        <Button variant='contained' onClick={onConfirmButtonClick}>
          {'Continue'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SubmitForecastConfirmationModal
