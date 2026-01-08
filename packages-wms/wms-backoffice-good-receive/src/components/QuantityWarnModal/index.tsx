/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

interface IProps {
  open: boolean
  onClose: () => void
  onConfirmButtonClick: () => void
}

const QuantityWarnModal: React.FC<IProps> = props => {
  const { open, onClose, onConfirmButtonClick } = props

  const RenderMain = useMemo(
    () => (
      <Dialog open={open} onClose={onClose} disableRestoreFocus fullWidth>
        <DialogTitle align='center' variant='h4'>
          Warning
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center' }}>
          <WarningAmberOutlined color='error' sx={{ fontSize: 60 }} />
        </DialogContent>
        <DialogContent sx={{ textAlign: 'center' }}>
          <Typography>The total quantity you submit is more than PO quantity.</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button variant='contained' sx={{ width: 100 }} onClick={onConfirmButtonClick}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick]
  )

  return RenderMain
}

export default QuantityWarnModal
