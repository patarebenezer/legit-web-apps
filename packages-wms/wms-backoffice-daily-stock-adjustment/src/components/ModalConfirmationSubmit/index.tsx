/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Third Party Imports */

/* Type Imports */

type IProps = {
  open: boolean
  onClose: () => void
  onYes?: () => void
  total: number
  isLoadingSubmit: boolean
  isDisabled: boolean
}

const ModalConfirmationSubmit: React.FC<IProps> = props => {
  const { open, onClose, onYes, total, isLoadingSubmit, isDisabled } = props

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle textAlign='center'>
        <WarningAmberOutlined sx={{ width: '50px', height: '50px' }} color='warning' />
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography fontWeight={600}>{total} Item pada stock adjustment masih kosong</Typography>
        <Typography>Apakah anda yakin untuk melanjutkan</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          Tidak
        </Button>
        <LoadingButton loading={isLoadingSubmit} variant='contained' onClick={onYes} disabled={isDisabled}>
          YA
        </LoadingButton>
      </DialogActions>
    </Dialog>
  )
}

export default ModalConfirmationSubmit
