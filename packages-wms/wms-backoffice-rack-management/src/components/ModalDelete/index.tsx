import React, { useMemo } from 'react'
import { Dialog, DialogActions, Button, Box, Avatar, DialogContent, Typography } from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: () => void
  title: string
}

export function ModalDelete(props: IProps) {
  const { openModal, toggle, title, onClickOk } = props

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
            <Typography variant='h6'>{title}</Typography>
            <Typography>{`Are you sure want to delete`}</Typography>
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Button size='large' fullWidth variant='contained' onClick={toggle}>
              Cancel
            </Button>
            <LoadingButton size='large' fullWidth color='error' variant='outlined' onClick={onClickOk}>
              Yes
            </LoadingButton>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, title, onClickOk])

  return renderMain
}

export default ModalDelete
