import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { ForumOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  hideData: () => void
  wording: string
}

export function ModalConfirm(props: IProps) {
  const { openModal, toggle, hideData, wording } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <ForumOutlined sx={{ width: '88px', height: '88px', color: '#666CFF' }} />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              {`Are You Sure To ${wording} Comment`}
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              {`Comment will be able to ${wording}`}
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' variant='contained' onClick={hideData}>
                {`Yes, ${wording}`}
              </Button>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, hideData, wording])

  return renderMain
}

export default ModalConfirm
