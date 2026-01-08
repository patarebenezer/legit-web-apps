import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  leavePage?: () => void
}

export function ModalKeepEditing(props: IProps) {
  const { openModal, toggle, leavePage } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <WarningAmberOutlined sx={{ width: '88px', height: '88px' }} color='warning' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Cancel Editing Data?
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              You will lose any changes you&#39;ve made
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='contained' onClick={toggle}>
                Keep Editing
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={leavePage}>
                Yes, Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, leavePage])

  return renderMain
}

export default ModalKeepEditing
