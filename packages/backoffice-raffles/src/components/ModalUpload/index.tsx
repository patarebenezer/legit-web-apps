import React, { useCallback, useEffect, useMemo } from 'react'
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Typography } from '@mui/material'
import { Dropzone } from '../index'
import { useForm } from 'react-hook-form'

interface IFormInput {
  group: string
  brandName: string
  brandLogo: string
  isActive: boolean
}

interface IProps {
  openModal: boolean
  toggle?: () => void
  // setFormData: (_val: IFormInput) => void
  setLinkImage: any
  linkImage: any
}

export function ModalUploadWinnerPhoto(props: IProps) {
  const { openModal, toggle, linkImage, setLinkImage } = props

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      // group: '',
      // brandName: '',
      // brandLogo: '',
      // isActive: true
    }
  })

  useEffect(() => {
    if (openModal) {
      // reset({
      //   group: '',
      //   brandName: '',
      //   brandLogo: '',
      //   isActive: true
      // })
      setLinkImage(null)
    }
  }, [openModal, reset, setLinkImage])

  const onSubmit = useCallback((data: IFormInput) => {
    // setFormData(data)
  }, [])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Upload Winner Photo
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Image</Typography>
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' type='submit' variant='contained'>
                  Submit
                </Button>
                <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                  Cancel
                </Button>
              </Box>
            </DialogActions>
          </form>
        </Dialog>
      </>
    )
  }, [handleSubmit, onSubmit, openModal, toggle, linkImage, setLinkImage])

  return renderMain
}

export default ModalUploadWinnerPhoto
