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
  rightBtn: string
  variantBtn: 'outlined' | 'contained'
  variantBtnRight: 'outlined' | 'contained'
}

const ModalSubmit: React.FC<IProps> = props => {
  const { open, onClose, onYes, title, variantBtn, rightBtn, variantBtnRight } = props

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle textAlign='center'>
        <WarningAmberOutlined sx={{ width: '50px', height: '50px' }} color='warning' />
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>{title}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant={variantBtn} onClick={onClose}>
          Cancel
        </Button>
        <LoadingButton variant={variantBtnRight} onClick={onYes}>
          {rightBtn}
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default ModalSubmit
