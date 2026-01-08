import React, { useMemo } from 'react'
import { Dialog, DialogTitle, DialogActions, Button, Box, DialogContent, DialogContentText } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  addData: () => void
}

export function ModalAddTask(props: IProps) {
  const { openModal, toggle, addData } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle>Save task changes ?</DialogTitle>
          <DialogContent>
            <DialogContentText>
              The changes will affect all outlets that are associated with this task
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Check Again
              </Button>
              <Button size='large' color='primary' variant='contained' onClick={() => addData()}>
                Submit
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, addData])

  return renderMain
}

export default ModalAddTask
