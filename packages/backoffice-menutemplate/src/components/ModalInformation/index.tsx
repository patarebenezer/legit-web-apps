import React, { useCallback, useMemo } from 'react'
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  Button,
  Box,
  TextField,
  Grid,
  DialogContent,
  DialogContentText
} from '@mui/material'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data?: any
}

export function ModalInformation(props: IProps) {
  const { openModal, toggle, data } = props

  const formattedDate = useCallback((date: any) => {
    let newDate = new Date(date)

    if (newDate) {
      return `${newDate.toLocaleString('default', {
        month: 'numeric',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
      })}`
    } else {
      return '-'
    }
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          aria-labelledby='alert-dialog-title'
          aria-describedby='alert-dialog-description'
        >
          <DialogTitle>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant='h5' component='h6'>
                Information
              </Typography>
              <Typography variant='subtitle1' component='p'>
                Make sure the data changes are correct
              </Typography>
            </Box>
          </DialogTitle>
          <DialogContent>
            <DialogContentText>
              <Grid container spacing={5} mt={2}>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Created by'
                    className='form-control'
                    placeholder='Enter Created by'
                    defaultValue={data?.createdBy ?? '-'}
                    disabled
                    fullWidth
                    color='error'
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Created Date'
                    className='form-control'
                    placeholder='Enter Created Date'
                    defaultValue={data?.createdAt ? formattedDate(new Date(data?.createdAt)) : '-'}
                    disabled
                    fullWidth
                    color='error'
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Edited by'
                    className='form-control'
                    placeholder='Enter Edited by'
                    defaultValue={data?.updatedBy ?? '-'}
                    disabled
                    fullWidth
                    color='error'
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField
                    required
                    size='small'
                    label='Edited Date'
                    className='form-control'
                    placeholder='Enter Edited Date'
                    defaultValue={data?.updatedAt ? formattedDate(new Date(data?.updatedAt)) : '-'}
                    disabled
                    fullWidth
                    color='error'
                  />
                </Grid>
              </Grid>
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button variant='contained' onClick={toggle}>
              Close
            </Button>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle])

  return renderMain
}

export default ModalInformation
