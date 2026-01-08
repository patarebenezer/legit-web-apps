import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalDeleteOpen: boolean
  toggleModalDelete?: () => void
  handleDeleteData: () => void
  disabled: boolean
}

export function ModalUpdate(props: IProps) {
  const { isModalDeleteOpen, toggleModalDelete, handleDeleteData, disabled } = props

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
            <Typography variant='h6'>Save whatsapp message changes</Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              This will affect the automatic message that is sent when the template is sent
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' disabled={disabled} onClick={toggleModalDelete}>
                Cancel
              </Button>
              <Button size='large' color='primary' disabled={disabled} variant='contained' onClick={handleDeleteData}>
                Save changes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [isModalDeleteOpen, toggleModalDelete, disabled, handleDeleteData])

  return renderMain
}

export default ModalUpdate
