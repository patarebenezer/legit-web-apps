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

const DirtyFormModal: React.FC<IProps> = props => {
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
          <Typography>Unsaved data will be lost, are you sure to leave this page ?</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button variant='outlined' color='secondary' sx={{ width: 100 }} onClick={onClose}>
            Cancel
          </Button>
          <Button variant='contained' sx={{ width: 100 }} onClick={onConfirmButtonClick}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick]
  )

  return RenderMain
}

export default DirtyFormModal
