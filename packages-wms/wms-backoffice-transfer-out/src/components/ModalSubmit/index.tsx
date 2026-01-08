/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Type Imports */

type IProps = {
  open: boolean
  onClose: () => void
  onYes: () => void
  title: string
  labelMain: string
}

const ModalSubmit: React.FC<IProps> = props => {
  const { open, onClose, onYes, title, labelMain } = props

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle textAlign='center'>
        <WarningAmberOutlined sx={{ width: '50px', height: '50px' }} color='warning' />
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>{title}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' fullWidth onClick={onClose}>
          Cancel
        </Button>
        <LoadingButton variant='contained' fullWidth onClick={onYes}>
          {labelMain}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default ModalSubmit
