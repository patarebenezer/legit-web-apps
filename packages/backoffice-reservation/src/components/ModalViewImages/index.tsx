import React, { useMemo } from 'react'
import { Dialog, DialogContent, DialogTitle, IconButton, Paper } from '@mui/material'
import { Close } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  linkImages: any
}

export function ModalViewImages(props: IProps) {
  const { openModal, toggle, linkImages } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          PaperComponent={Paper}
          PaperProps={{
            sx: {
              backgroundColor: 'transparent',
              backdropFilter: 'blur(10px)',
              boxShadow: 'none',
              overflow: 'hidden'
            }
          }}
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <DialogTitle
            sx={{
              backgroundColor: 'transparent',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          >
            <IconButton aria-label='close' onClick={toggle}>
              <Close />
            </IconButton>
          </DialogTitle>
          {linkImages !== null && (
            <DialogContent
              sx={{
                backgroundColor: 'transparent',
                backdropFilter: 'blur(10px)'
              }}
            >
              <img width='100%' height='100%' src={linkImages} />
            </DialogContent>
          )}
        </Dialog>
      </>
    )
  }, [openModal, toggle, linkImages])

  return renderMain
}

export default ModalViewImages
