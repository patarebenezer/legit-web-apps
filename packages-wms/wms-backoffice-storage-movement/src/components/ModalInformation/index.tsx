import React, { useMemo } from 'react'
import { Dialog, DialogActions, Button, Box, Avatar, DialogContent, Typography } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle: () => void
}

export function ModalInformation(props: IProps) {
  const { openModal, toggle } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth maxWidth='xs'>
          <Box sx={{ mx: 'auto', mt: 3 }}>
            <Avatar sx={{ bgcolor: '#FFF5C6', width: 56, height: 56 }}>
              <WarningAmberOutlined color='warning' />
            </Avatar>
          </Box>
          <DialogContent sx={{ textAlign: 'center' }}>
            <Typography variant='h6'>Invalid Code</Typography>
            <Typography>{`Please make sure code that you scan is correct! `}</Typography>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Button size='large' fullWidth variant='outlined' onClick={toggle}>
              Try Again
            </Button>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle])

  return renderMain
}

export default ModalInformation
