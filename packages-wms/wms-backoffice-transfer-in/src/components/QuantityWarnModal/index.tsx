/* React Imports */
import React, { useState, useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

interface IProps {
  /** @default false */
  isReaccept?: boolean
  open: boolean
  onClose: () => void
  onConfirmButtonClick: () => void
}

const QuantityWarnModal: React.FC<IProps> = props => {
  const { isReaccept, open, onClose, onConfirmButtonClick } = props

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
          <Typography>{`The total quantity you submit is more than ${
            isReaccept ? 'outstanding' : 'shipped'
          } quantity.`}</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <LoadingButton
            variant='contained'
            sx={{ width: 100 }}
            loading={isClosingModal}
            onClick={() => {
              onConfirmButtonClick()
              setIsClosingModal(true)
            }}
          >
            Close
          </LoadingButton>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick, isClosingModal, isReaccept]
  )

  return RenderMain
}

export default QuantityWarnModal
