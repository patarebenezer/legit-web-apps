import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { RotateLeftOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  restoreData: () => void
}

export function ModalRestore(props: IProps) {
  const { openModal, toggle, restoreData } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <RotateLeftOutlined sx={{ width: '88px', height: '88px' }} color='warning' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Restore Data
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              Are you sure you want to restore data?
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='error' variant='contained' onClick={restoreData}>
                Yes, Restore
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, restoreData])

  return renderMain
}

export default ModalRestore
