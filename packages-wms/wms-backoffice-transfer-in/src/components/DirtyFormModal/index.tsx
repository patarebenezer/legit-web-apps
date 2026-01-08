/* React Imports */
import React, { useState, useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

interface IProps {
  open: boolean
  onClose: () => void
  onConfirmButtonClick: () => void
}

const DirtyFormModal: React.FC<IProps> = props => {
  const { open, onClose, onConfirmButtonClick } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  const RenderMain = useMemo(
    () => (
      <Dialog
        open={open}
        onClose={onClose}
        disableRestoreFocus
        fullWidth
        TransitionProps={{ onExited: () => setIsClosingModal(false) }}
      >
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
          <LoadingButton
            variant='outlined'
            color='secondary'
            sx={{ width: 100 }}
            loading={isClosingModal}
            onClick={() => {
              onClose()
              setIsClosingModal(true)
            }}
          >
            Cancel
          </LoadingButton>
          <Button variant='contained' sx={{ width: 100 }} onClick={onConfirmButtonClick}>
            Yes
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick, isClosingModal]
  )

  return RenderMain
}

export default DirtyFormModal
