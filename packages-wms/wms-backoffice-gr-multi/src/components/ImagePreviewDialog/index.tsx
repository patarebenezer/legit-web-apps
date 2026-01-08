/* React Imports */
import React from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Box, Button } from '@mui/material'

/* Type Imports */
import type { IProps } from './types'

const ImagePreviewDialog: React.FC<IProps> = props => {
  const { open, selectedImageSrc, onClose, onExited } = props

  return (
    <Dialog open={open} onClose={onClose} TransitionProps={{ onExited: () => onExited?.() }}>
      <DialogTitle align='center'>Photo</DialogTitle>
      <DialogContent>
        <Box sx={{ position: 'relative', width: 300, height: 400 }}>
          <img src={selectedImageSrc} alt='preview_image' style={{ objectFit: 'cover', width: '100%' }} />
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='contained' sx={{ width: 100 }} onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ImagePreviewDialog
