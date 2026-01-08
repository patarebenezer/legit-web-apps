/* React Imports */
import React, { useState, useMemo } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, Typography, DialogActions, Box } from '@mui/material'

/* Icon Imports */
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle?: () => void
  closed?: () => void
  isConfirmButtonLoading: boolean
}

const ModalConfirmation: React.FC<IProps> = props => {
  const { openModal, toggle, closed, isConfirmButtonLoading } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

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
            <WarningAmberOutlined sx={{ width: '88px', height: '88px' }} color='warning' />
            <Typography variant='h4' sx={{ marginTop: '27px' }}>
              Close this Data ?
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <LoadingButton
                size='large'
                color='primary'
                variant='contained'
                loading={isConfirmButtonLoading}
                onClick={closed}
              >
                OK
              </LoadingButton>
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
                NO
              </LoadingButton>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [toggle, openModal, closed, isConfirmButtonLoading, isClosingModal])

  return renderMain
}

export default ModalConfirmation
