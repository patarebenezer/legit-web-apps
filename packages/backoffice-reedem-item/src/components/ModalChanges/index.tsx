import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  isModalOpen: boolean
  toggle?: () => void
  onSubmit: () => void
  submit: boolean
}

export function ModalChanges(props: IProps) {
  const { isModalOpen, toggle, onSubmit, submit } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={isModalOpen} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle>
            <Typography variant='h6'>Save reward item changes?</Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              This will change the reward item information that have been determined for the selected product name.
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='primary' variant='outlined' disabled={submit} onClick={toggle}>
                Check again
              </Button>
              <Button size='large' color='primary' variant='contained' disabled={submit} onClick={onSubmit}>
                Save Changes
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [isModalOpen, toggle, submit, onSubmit])

  return renderMain
}

export default ModalChanges
