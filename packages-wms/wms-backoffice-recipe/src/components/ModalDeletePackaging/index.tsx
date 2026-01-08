/* React Import */
import React, { useState, useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, Typography, DialogActions, Box } from '@mui/material'

/* Icon Imports */
import { DeleteOutlineOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

/* Type Imports */
import { ITypesDelete } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  deleteData: () => void
  selectedProduct: ITypesDelete
}

const ModalDeletePackaging: React.FC<IProps> = props => {
  const { openModal, toggle, deleteData, selectedProduct } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Render Functions */
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          TransitionProps={{ onExited: () => setIsClosingModal(false) }}
        >
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <DeleteOutlineOutlined sx={{ width: '88px', height: '88px' }} color='error' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Delete Packaging
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '2px' }}>
              Are you sure want to delete packaging <span style={{ fontWeight: 'bold' }}>{selectedProduct?.uom}</span>
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <LoadingButton
                size='large'
                color='secondary'
                variant='outlined'
                loading={isClosingModal}
                onClick={() => {
                  toggle?.()
                  setIsClosingModal(true)
                }}
              >
                Cancel
              </LoadingButton>
              <LoadingButton
                size='large'
                variant='contained'
                loading={isClosingModal}
                onClick={() => {
                  deleteData()
                  toggle?.()
                  setIsClosingModal(true)
                }}
              >
                Yes
              </LoadingButton>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, selectedProduct?.uom, deleteData, isClosingModal])

  return renderMain
}

export default ModalDeletePackaging
