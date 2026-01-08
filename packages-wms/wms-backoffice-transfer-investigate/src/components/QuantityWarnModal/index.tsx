/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

interface IProps {
  open: boolean
  onClose: () => void
  index: string[]
}

const QuantityWarnModal: React.FC<IProps> = props => {
  const { open, onClose, index } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  return (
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
        <WarningAmberOutlined color='warning' sx={{ fontSize: 60 }} />
      </DialogContent>
      <DialogContent sx={{ textAlign: 'center' }}>
        {index.map(el =>
          el !== '' ? (
            <Typography>
              <span style={{ fontWeight: 700 }}>{el}</span>
              {` quantity your submit is more than Unreceived quantity.`}
            </Typography>
          ) : null
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <LoadingButton
          variant='contained'
          sx={{ width: 100 }}
          loading={isClosingModal}
          onClick={() => {
            onClose()
            setIsClosingModal(true)
          }}
        >
          Close
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default QuantityWarnModal
