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

const SubmitConfirmationModal: React.FC<IProps> = props => {
  const {
    open,
    isDraft = false,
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
          Confirmation
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography variant='h6' textAlign='center'>
          {isDraft
            ? 'Your changes will be saved as a draft. Do you want to proceed?'
            : `Are you sure want to Submit this data?`}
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
          {isDraft ? 'Discard Changes' : 'Cancel'}
        </LoadingButton>
        <LoadingButton
          variant='contained'
          loading={isConfirmButtonLoading}
          disabled={isConfirmButtonDisabled}
          onClick={onConfirmButtonClick}
        >
          {isDraft ? 'Save As Draft' : 'Submit'}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default SubmitConfirmationModal
