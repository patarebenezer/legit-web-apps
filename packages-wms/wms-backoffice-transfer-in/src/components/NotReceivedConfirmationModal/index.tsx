/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

/* Type Imports */
import { IProps } from './types'

const NotReceivedConfirmationModal: React.FC<IProps> = props => {
  const {
    open,
    isConfirmButtonLoading = false,
    isConfirmButtonDisabled = false,
    onConfirmButtonClick,
    onClose,
    onExited
  } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  return (
    <Dialog
      open={open}
      onClose={isConfirmButtonLoading ? () => {} : onClose}
      fullWidth
      TransitionProps={{
        onExited: () => {
          setIsClosingModal(false)
          onExited?.()
        }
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
          maxWidth: '16ch',
          margin: 'auto',
          my: 4,
          gap: 3
        }}
      >
        <WarningAmberOutlined sx={{ width: '30px', height: '30px' }} color='warning' />
        <Typography sx={{ color: '#fdb528', fontWeight: 600 }} variant='h6'>
          {'Confirmation'}
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography variant='h6' textAlign='center'>
          {'Are you sure you want to mark this item as not received ?'}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <LoadingButton
          variant='outlined'
          loading={isClosingModal}
          disabled={isConfirmButtonLoading}
          onClick={() => {
            onClose()
            setIsClosingModal(true)
          }}
        >
          {'No'}
        </LoadingButton>
        <LoadingButton
          variant='contained'
          loading={isConfirmButtonLoading}
          disabled={isConfirmButtonDisabled}
          onClick={onConfirmButtonClick}
        >
          {'Yes'}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default NotReceivedConfirmationModal
