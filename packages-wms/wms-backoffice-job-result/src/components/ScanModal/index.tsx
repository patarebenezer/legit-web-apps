/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Box,
  CircularProgress,
  Typography
} from '@mui/material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useRouter } from 'next/router'
import { QrReader } from 'src/components'
import { useScanJobOrderId } from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'

const ScanModal: React.FC<IProps> = props => {
  const { open, onClose } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const router = useRouter()
  const { mutate, isLoading, isSuccess, isError, reset } = useScanJobOrderId()

  /* Functions */
  const getJobScalingId = (jobOrderId: string) => {
    mutate(jobOrderId, {
      onSuccess: response => router.push(`/wms/job-result/process/${response.jobScalingId}`)
    })
  }

  return (
    <Dialog
      open={open}
      onClose={isLoading || isSuccess ? undefined : onClose}
      maxWidth='lg'
      disableRestoreFocus
      fullWidth
      TransitionProps={{
        onExited: () => setIsClosingModal(false)
      }}
    >
      <DialogTitle align='center'>Scan QR Code</DialogTitle>
      <DialogContent>
        {isError ? (
          <Stack spacing={3} alignItems='center'>
            <Typography>An error occurred while checking data.</Typography>
            <Button variant='contained' onClick={reset}>
              Try Again
            </Button>
          </Stack>
        ) : isLoading || isSuccess ? (
          <Box sx={{ textAlign: 'center' }}>
            <CircularProgress size={80} />
            <Typography>
              {isSuccess ? 'Redirecting you to Job Result Page. Please wait...' : 'Checking data...'}
            </Typography>
          </Box>
        ) : (
          <QrReader
            onDetected={(data: string) => {
              if (data) {
                const splittedUrl = data.split('/')
                if (!splittedUrl) return
                const jobOrderId = splittedUrl[splittedUrl.length - 1]
                getJobScalingId(jobOrderId)
              }
            }}
          />
        )}
      </DialogContent>
      {isLoading || isSuccess ? null : (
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
