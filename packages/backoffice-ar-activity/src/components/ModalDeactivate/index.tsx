import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalDeactivateOpen: boolean
  toggleModalDeactivate?: () => void
  onConfirmDeactivate: () => void
}

export function ModalDeactivate(props: IProps) {
  const { isModalDeactivateOpen, toggleModalDeactivate, onConfirmDeactivate } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={isModalDeactivateOpen}
          onClose={toggleModalDeactivate}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <DialogTitle>
            <Typography variant='h6'>Deactivate Activity</Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              Are You Sure To Deactivate Activity
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' onClick={toggleModalDeactivate}>
                Cancel
              </Button>
              <Button size='large' color='primary' variant='contained' onClick={onConfirmDeactivate}>
                Yes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [isModalDeactivateOpen, toggleModalDeactivate, onConfirmDeactivate])

  return renderMain
}

export default ModalDeactivate
