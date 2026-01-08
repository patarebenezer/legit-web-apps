import React, { useMemo } from 'react'
import { Dialog, DialogTitle, DialogActions, Button, Box, DialogContent, DialogContentText } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  deleteData: () => void
}

export function ModalDeleteTask(props: IProps) {
  const { openModal, toggle, deleteData } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle>Are You Sure To Delete Task ?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              This task will disappear from the PWA view of QR Staff Pintar who were assigned it.
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
              <Button size='large' color='error' variant='contained' onClick={deleteData}>
                Delete
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, deleteData])

  return renderMain
}

export default ModalDeleteTask
