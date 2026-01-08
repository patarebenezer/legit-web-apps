/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

type IProps = {
  open: boolean
  onClose: () => void
  totalUnpickedItem: number
  onConfirmButtonClick: () => void
}

const QuantityWarningModal: React.FC<IProps> = props => {
  const { open, onClose, totalUnpickedItem, onConfirmButtonClick } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  return (
    <Dialog
      fullWidth
      open={open}
      onClose={onClose}
      TransitionProps={{
        onExited: () => setIsClosingModal(false)
      }}
    >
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
          {'Warning'}
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='body1'>
          {`You have ${totalUnpickedItem} items that has not been picked. Are you sure to proceed ?`}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          {'Close'}
        </Button>
        <Button
          variant='contained'
          onClick={
            isClosingModal
              ? undefined
              : () => {
                  setIsClosingModal(true)
                  onConfirmButtonClick()
                  onClose()
                }
          }
        >
          {'Proceed'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default QuantityWarningModal
