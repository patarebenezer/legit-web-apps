import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalCreateOpen: boolean
  toggleModalCreate?: () => void
  handleCreateData: () => void
}

export function ModalCreate(props: IProps) {
  const { isModalCreateOpen, toggleModalCreate, handleCreateData } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={isModalCreateOpen}
          onClose={toggleModalCreate}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <DialogTitle>
            <Typography variant='h6'>Create Event</Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              Are you sure you want to create event?
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' onClick={toggleModalCreate}>
                Cancel
              </Button>
              <Button size='large' color='primary' variant='contained' onClick={handleCreateData}>
                Yes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [isModalCreateOpen, toggleModalCreate, handleCreateData])

  return renderMain
}

export default ModalCreate
