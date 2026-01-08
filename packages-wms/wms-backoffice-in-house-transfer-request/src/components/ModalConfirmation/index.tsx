/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

type IProps = {
  open: boolean
  onClose: () => void
  onSubmit?: () => void
  isLoadingSubmit: boolean
  isDisabled: boolean
  type: string
}

const ModalConfirmation: React.FC<IProps> = props => {
  const { open, onClose, onSubmit, isLoadingSubmit, isDisabled, type } = props

  /* Vars */
  const isDraft = type === 'draft'

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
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
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>
          {isDraft
            ? 'Your changes will be saved as a draft. Do you want to proceed?'
            : `Are you sure want to Submit this data?`}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          {isDraft ? 'Discard Changes' : 'Cancel'}
        </Button>
        <LoadingButton loading={isLoadingSubmit} variant='contained' onClick={onSubmit} disabled={isDisabled}>
          {isDraft ? 'Save As Draft' : 'Submit'}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default ModalConfirmation
