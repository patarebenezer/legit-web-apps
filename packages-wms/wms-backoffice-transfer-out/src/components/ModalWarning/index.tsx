/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

type IProps = {
  open: boolean
  onClose: () => void
  accountList: Array<string>
}

const ModalWarning: React.FC<IProps> = props => {
  const { open, onClose, accountList } = props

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
          Warning
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='body1'>
          {`This Accounts `}
          <span style={{ fontWeight: 700 }}>{accountList.map(el => `${el}, `)}</span>
          {' is Currently undergoing a process and cannot perform additional actions at the moment.'}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          {'Close'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalWarning
