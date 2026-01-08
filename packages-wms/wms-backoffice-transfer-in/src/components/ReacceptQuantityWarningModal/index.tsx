/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Typography, Button } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { formatNumber } from 'src/utils'

interface IProps {
  qty: number
  open: boolean
  onClose: () => void
  onConfirmButtonClick: () => void
}

const ReacceptQuantityWarningModal: React.FC<IProps> = props => {
  const { qty, open, onClose, onConfirmButtonClick } = props

  const RenderMain = useMemo(
    () => (
      <Dialog fullWidth open={open} onClose={onClose} disableRestoreFocus>
        <DialogTitle align='center' variant='h4'>
          Warning
        </DialogTitle>
        <DialogContent sx={{ textAlign: 'center' }}>
          <WarningAmberOutlined color='error' sx={{ fontSize: 60 }} />
        </DialogContent>
        <DialogContent sx={{ textAlign: 'center' }}>
          <Typography>{`Please receive all items (${formatNumber(qty)} items left)`}</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button variant='contained' sx={{ width: 100 }} onClick={onConfirmButtonClick}>
            Ok
          </Button>
        </DialogActions>
      </Dialog>
    ),
    [open, onClose, onConfirmButtonClick, qty]
  )

  return RenderMain
}

export default ReacceptQuantityWarningModal
