/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

type IProps = {
  open: boolean
  onClose: () => void
}

const ModalDraftLimit: React.FC<IProps> = props => {
  const { open, onClose } = props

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
          maxWidth: '29ch',
          margin: 'auto',
          my: 4,
          gap: 3
        }}
      >
        <WarningAmberOutlined sx={{ width: '30px', height: '30px' }} color='warning' />
        <Typography sx={{ color: '#fdb528', fontWeight: 600 }} variant='h6'>
          Draft Limit Exceeded
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>Sorry, you have reached the maximum allowed drafts</Typography>
        <Typography variant='body1'>You can only have up to 5 drafts in this Inhouse Transfer</Typography>
        <Typography variant='body1'>Please delete or publish some drafts before adding new ones.</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          {'Close'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalDraftLimit
