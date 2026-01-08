import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitDelete: () => void
}

export function ModalDeleteCustomer(props: IProps) {
  const { openModal, toggle, onSubmitDelete } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <DeleteOutlineOutlined sx={{ width: '88px', height: '88px' }} color='error' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Are You Sure To Delete Customer in Customer Group
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              You will be not able to restore Customer in Customer Group
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='error' variant='contained' onClick={onSubmitDelete}>
                Yes, Delete
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, onSubmitDelete])

  return renderMain
}

export default ModalDeleteCustomer
