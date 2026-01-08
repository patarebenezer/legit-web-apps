import React, { useMemo } from 'react'
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Button } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  linkVideo: any
}

export function ModalViewVideo(props: IProps) {
  const { openModal, toggle, linkVideo } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              View Video
            </Typography>
          </DialogTitle>
          {linkVideo !== null && (
            <DialogContent>
              <video width='100%' height='360' src={linkVideo} controls></video>
            </DialogContent>
          )}
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, linkVideo])

  return renderMain
}

export default ModalViewVideo
