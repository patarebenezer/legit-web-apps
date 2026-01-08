import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  submit?: () => void
}

export function ModalConfirmation(props: IProps) {
  const { openModal, toggle, submit } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle>
            <Typography variant='h6' sx={{ marginBottom: '10px' }}>
              Save department category information changes?
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              Editing this department category information will change how they are connected to other things in this
              platform.
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'flex-end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' onClick={toggle}>
                Check Again
              </Button>
              <Button size='large' color='primary' variant='contained' onClick={submit}>
                Save Changes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, submit])

  return renderMain
}

export default ModalConfirmation
