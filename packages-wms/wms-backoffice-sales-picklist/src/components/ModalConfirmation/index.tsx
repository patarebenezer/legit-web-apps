import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle?: () => void
  closed?: () => void
  isLoading: boolean
}

export function ModalConfirmation(props: IProps) {
  const { openModal, toggle, closed, isLoading } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <WarningAmberOutlined sx={{ width: '88px', height: '88px' }} color='warning' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Closed this Data ?
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <LoadingButton loading={isLoading} size='large' color='primary' variant='contained' onClick={closed}>
                OK
              </LoadingButton>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                NO
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, isLoading, closed])

  return renderMain
}

export default ModalConfirmation
