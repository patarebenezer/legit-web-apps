import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalDeleteOpen: boolean
  toggleModalDelete?: () => void
  handleDeleteData: () => void
}

export function ModalDelete(props: IProps) {
  const { isModalDeleteOpen, toggleModalDelete, handleDeleteData } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={isModalDeleteOpen}
          onClose={toggleModalDelete}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <DialogTitle>
            <Typography variant='h6'>Delete Ticket</Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              Are you sure want to delete ticket?
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' onClick={toggleModalDelete}>
                Cancel
              </Button>
              <Button size='large' color='primary' variant='contained' onClick={handleDeleteData}>
                Yes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [isModalDeleteOpen, toggleModalDelete, handleDeleteData])

  return renderMain
}

export default ModalDelete
