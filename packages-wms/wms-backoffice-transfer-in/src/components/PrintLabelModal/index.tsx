/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button } from '@mui/material'

/* Icon Imports */
import { CheckCircleOutlined } from '@mui/icons-material'

interface IProps {
  open: boolean
  onClose: () => void
  onConfirmButtonClick: () => void
}

const PrintLabelModal: React.FC<IProps> = props => {
  const { open, onClose, onConfirmButtonClick } = props

  const RenderMain = useMemo(
    () => (
      <Dialog open={open} onClose={onClose} disableRestoreFocus fullWidth>
        <DialogTitle align='center' variant='h4'>
          Print Label ?
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center' }}>
          <CheckCircleOutlined color='success' sx={{ fontSize: 60 }} />
        </DialogContent>
        <DialogContent sx={{ textAlign: 'center' }}>
          <Typography>The data is successfuly submitted, do you want to print the label ?</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button variant='outlined' color='secondary' sx={{ width: 180 }} onClick={onClose}>
            Print Later
          </Button>
          <Button variant='contained' sx={{ width: 180 }} onClick={onConfirmButtonClick}>
            Yes, Print Now
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick]
  )

  return RenderMain
}

export default PrintLabelModal
