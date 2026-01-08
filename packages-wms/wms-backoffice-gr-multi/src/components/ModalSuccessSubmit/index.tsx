import React, { useMemo } from 'react'
import { Dialog, DialogActions, Button, Box, Avatar, DialogContent, Typography } from '@mui/material'
import { CheckCircleOutline } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: () => void
}

export function ModalSuccessSubmit(props: IProps) {
  const { openModal, toggle, onClickOk } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xs'>
          <Box sx={{ mx: 'auto', mt: 3 }}>
            <Avatar sx={{ bgcolor: '#e9f9f4', width: 56, height: 56 }}>
              <CheckCircleOutline color='success' />
            </Avatar>
          </Box>
          <DialogContent sx={{ textAlign: 'center' }}>
            <Typography variant='h6'>Submitted-Success</Typography>
            <Typography>{`Item successfully submitted, Print GR Slip now`}</Typography>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Button size='large' fullWidth color='error' variant='outlined' onClick={toggle}>
              Print Later
            </Button>
            <LoadingButton size='large' fullWidth color='primary' variant='contained' onClick={onClickOk}>
              Yes
            </LoadingButton>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, onClickOk])

  return renderMain
}

export default ModalSuccessSubmit
