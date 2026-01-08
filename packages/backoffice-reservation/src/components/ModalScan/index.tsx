import React, { useMemo, useCallback } from 'react'
import { Dialog, DialogContent, DialogTitle, Paper, IconButton } from '@mui/material'
import { QrReader } from 'src/components'
import { Close } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  setGlobalFilter?: any
}

export function ModalScan(props: IProps) {
  const { openModal, toggle, setGlobalFilter } = props

  const onScanSuccess = useCallback(
    async (text: string) => {
      if (text !== null && text !== '' && setGlobalFilter && toggle) {
        setGlobalFilter(text)
        toggle()
      }
    },
    [setGlobalFilter, toggle]
  )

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
          maxWidth='xl'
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
          <DialogContent
            sx={{
              backgroundColor: 'transparent',
              backdropFilter: 'blur(10px)'
            }}
          >
            <QrReader
              onDetected={(data: string | undefined) => {
                if (data) {
                  onScanSuccess(data)
                }
              }}
            />
          </DialogContent>
        </Dialog>
      </>
    )
  }, [onScanSuccess, openModal, toggle])

  return renderMain
}

export default ModalScan
