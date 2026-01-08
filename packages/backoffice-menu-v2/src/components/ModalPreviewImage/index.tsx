import React, { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data?: string
}

export function ModalPreviewImage(props: IProps) {
  const { openModal, toggle, data } = props

  const PreviewImage = useMemo(() => {
    if (data) {
      return <img src={data} alt='Preview Image' width='500' />
    }
  }, [data])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Preview Image
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ padding: 4 }}>
            <Box display='flex' justifyContent='center' alignItems='center'>
              {PreviewImage}
            </Box>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Back
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [PreviewImage, openModal, toggle])

  return renderMain
}

export default ModalPreviewImage
