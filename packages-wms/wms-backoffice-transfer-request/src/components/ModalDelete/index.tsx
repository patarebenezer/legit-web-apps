/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogActions, Button, Typography, DialogContent } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

type IProps = {
  open: boolean
  onClose: () => void
  onSubmit?: () => void
  isLoadingSubmit: boolean
}

const ModalDelete: React.FC<IProps> = props => {
  const { open, onClose, onSubmit, isLoadingSubmit } = props

  const renderMain = useMemo(() => {
    return (
      <Dialog open={open} onClose={onClose} fullWidth>
        <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
          <DeleteOutlineOutlined sx={{ width: '60px', height: '60px' }} color='error' />
        </DialogTitle>
        <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
          <Typography variant='h6'>{'Are You Sure Want To Delete This Draft ?'}</Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button variant='outlined' color='secondary' onClick={onClose}>
            {'Cancel'}
          </Button>
          <LoadingButton loading={isLoadingSubmit} variant='contained' color='error' onClick={onSubmit}>
            {'Yes, Delete'}
          </LoadingButton>
        </DialogActions>
      </Dialog>
    )
  }, [isLoadingSubmit, onClose, onSubmit, open])

  return renderMain
}

export default ModalDelete
