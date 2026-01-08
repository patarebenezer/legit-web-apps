import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
}

export function ModalConflictTime(props: IProps) {
  const { openModal, toggle } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <WarningAmberOutlined sx={{ width: '88px', height: '88px' }} color='warning' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Conflicting Time!
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              Please resolve the conflicting time!
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='contained' onClick={toggle}>
                Okay
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal])

  return renderMain
}

export default ModalConflictTime
