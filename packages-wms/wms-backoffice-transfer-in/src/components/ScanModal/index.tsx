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
import { QrReader } from 'src/components'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useScanDoNumber } from 'src/hooks'

/* Type Imports */
import type { IProps } from './types'
import { IListSite } from 'src/types'

const ScanModal: React.FC<IProps> = props => {
  const { open, onClose } = props

  /* States */
  const [isClosingModal, setIsClosingModal] = useState(false)

  /* Hooks */
  const router = useRouter()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { mutate, isLoading, isSuccess, isError, reset } = useScanDoNumber()

  /* Functions */
  const getTransferOutId = (dONumber: string) => {
    mutate(
      {
        dONumber,
        sites: selectedSite?.sitesCode
      },
      {
        onSuccess: response => router.push(`/wms/transfer-in/edit/${response.data.transferOutId}`)
      }
    )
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
              {isSuccess ? 'Redirecting you to Transfer In Page. Please wait...' : 'Checking data...'}
            </Typography>
          </Box>
        ) : (
          <QrReader
            onDetected={(data: string) => {
              if (data) getTransferOutId(data)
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
