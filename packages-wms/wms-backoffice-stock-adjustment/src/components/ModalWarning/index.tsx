/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

type IProps = {
  open: boolean
  onClose: () => void
  messageWarning: string
}

const ModalWarning: React.FC<IProps> = props => {
  const { open, onClose, messageWarning } = props

  const convertSentenceCase = (text: string) => {
    let result = text.toLowerCase().replace(/_/g, ' ').split(' ')
    result = result.map(word => word.charAt(0).toUpperCase() + word.slice(1))
    return result.join(' ')
  }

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
          margin: 'auto',
          my: 4,
          gap: 1
        }}
      >
        <WarningAmberOutlined sx={{ width: '30px', height: '30px' }} color='warning' />
        <Typography sx={{ color: '#fdb528', fontWeight: 600 }} variant='h6'>
          Inventory Adjustment Warning
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>{convertSentenceCase(messageWarning)}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          {'Ok'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalWarning
