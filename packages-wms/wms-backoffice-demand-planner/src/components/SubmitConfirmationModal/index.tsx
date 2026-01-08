/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogActions, DialogContent, DialogTitle, Typography, Button } from '@mui/material'

/* Icon Imports */
import { WarningAmber } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const SubmitConfirmationModal: React.FC<IProps> = props => {
  const { description, onConfirmButtonClick, ...rest } = props

  return (
    <Dialog fullWidth {...rest}>
      <DialogTitle align='center'>Confirmation</DialogTitle>
      <DialogContent sx={{ textAlign: 'center' }}>
        <WarningAmber color='warning' sx={{ fontSize: 50 }} />
      </DialogContent>
      <DialogContent>
        <Typography align='center'>{description}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' color='secondary' onClick={e => rest.onClose?.(e, 'backdropClick')}>
          No
        </Button>
        <Button variant='contained' onClick={() => onConfirmButtonClick?.()}>
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default SubmitConfirmationModal
