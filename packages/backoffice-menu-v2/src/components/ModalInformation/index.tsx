import React, { useMemo } from 'react'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Grid,
  Typography,
  DialogActions,
  Button,
  Box
} from '@mui/material'
import { IResponseDetailMenu } from 'src/types'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data?: IResponseDetailMenu
}

export function ModalInformation(props: IProps) {
  const { openModal, toggle, data } = props

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Information
            </Typography>
            <Typography variant='body2'>Makes sure the data changes are correct</Typography>
          </DialogTitle>
          <Grid container spacing={5}>
            <DialogContent sx={{ padding: 10 }}>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label='Created By'
                    disabled
                    id='outlined-search'
                    className='form-control'
                    defaultValue={data?.product?.createdBy}
                    fullWidth
                    color='primary'
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label='Created At'
                    disabled
                    id='outlined-search'
                    className='form-control'
                    defaultValue={data?.product?.createdAt?.replace('T', ' ').slice(0, 19)}
                    fullWidth
                    color='primary'
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label='Updated By'
                    disabled
                    id='outlined-search'
                    className='form-control'
                    defaultValue={data?.product?.updatedBy || '-'}
                    fullWidth
                    color='primary'
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label='Updated At'
                    disabled
                    id='outlined-search'
                    className='form-control'
                    defaultValue={
                      data?.product?.updatedAt ? data?.product?.updatedAt?.replace('T', ' ').slice(0, 19) : '-'
                    }
                    fullWidth
                    color='primary'
                  />
                </Grid>
              </Grid>
            </DialogContent>
          </Grid>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Back
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, data])

  return renderMain
}

export default ModalInformation
