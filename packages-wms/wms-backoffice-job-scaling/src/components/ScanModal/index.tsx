/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Box, CircularProgress, Typography } from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useRouter } from 'next/router'
import { QrReader } from 'src/components'

/* Type Imports */
import type { IProps } from './types'

const ScanModal: React.FC<IProps> = props => {
  const { open, onClose } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)
  const [isScanSuccess, setIsScanSuccess] = useState(false)

  /* Hooks */
  const router = useRouter()

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='lg'
      disableRestoreFocus
      fullWidth
      TransitionProps={{
        onExited: () => {
          setIsClosingModal(false)
          setIsScanSuccess(false)
        }
      }}
    >
      <DialogTitle align='center'>Scan QR Code</DialogTitle>
      <DialogContent>
        {isScanSuccess ? (
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={80} />
            <Typography>{'Redirecting you to Job Scaling Page. Please wait...'}</Typography>
          </Box>
        ) : (
          <QrReader
            onDetected={(data: string) => {
              if (data) {
                const parsedData = data.split('/')
                const uuid = parsedData[parsedData.length - 1]
                setIsScanSuccess(true)
                router.push(`/wms/job-scaling/process/${uuid}`)
              }
            }}
          />
        )}
      </DialogContent>
      {isScanSuccess ? null : (
        <DialogActions sx={{ justifyContent: 'center' }}>
          <LoadingButton
            variant='outlined'
            loading={isClosingModal}
            onClick={() => {
              onClose()
              setIsClosingModal(true)
            }}
          >
            Cancel
          </LoadingButton>
        </DialogActions>
      )}
    </Dialog>
  )
}

export default ScanModal
