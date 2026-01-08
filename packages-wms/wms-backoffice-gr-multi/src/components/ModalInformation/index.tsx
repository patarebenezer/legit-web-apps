import React, { useMemo } from 'react'
import { Dialog, DialogActions, Button, Box, Avatar, DialogContent, Typography } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: () => void
  isLoading: boolean
  isWarehouseAccount: boolean
}

export function ModalInformation(props: IProps) {
  const { openModal, toggle, onClickOk, isLoading, isWarehouseAccount } = props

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
            {isWarehouseAccount ? (
              <>
                <Typography variant='h6'>Save And Print</Typography>
                <Typography>{`Item will be saved and printed, item  can't be edited anymore, are you sure want to save and print?`}</Typography>
              </>
            ) : (
              <>
                <Typography variant='h6'>Save</Typography>
                <Typography>{`Item will be saved, item  can't be edited anymore, are you sure want to save?`}</Typography>
              </>
            )}
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Button size='large' fullWidth color='secondary' variant='outlined' onClick={toggle}>
              Cancel
            </Button>
            <LoadingButton
              size='large'
              fullWidth
              color='primary'
              variant='contained'
              loading={isLoading}
              onClick={onClickOk}
            >
              Yes
            </LoadingButton>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, isWarehouseAccount, isLoading, onClickOk])

  return renderMain
}

export default ModalInformation
