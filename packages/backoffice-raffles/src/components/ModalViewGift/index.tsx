import React, { useMemo, useState, useEffect } from 'react'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { Dropzone } from '../index'
import { useForm } from 'react-hook-form'
import { IPropsGift } from 'src/types'
import { get, isEmpty } from 'lodash'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onDeleteGift: () => void
  giftId: any
}

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  }
}

export function ModalViewGift(props: IProps) {
  const { openModal, toggle, onDeleteGift, giftId } = props
  const [linkImage, setLinkImage] = useState<any>(null)

  const {
    register,
    formState: { errors },
    setValue,
    reset
  } = useForm<IPropsGift>()

  useEffect(() => {
    if (openModal && !isEmpty(giftId?.original)) {
      setValue('giftName', giftId?.original.giftName)
      setValue('id', giftId?.original.id)
      setValue('totalGift', giftId?.original.totalGift)
      setValue('imageUrl', giftId?.original.imageUrl)
      setLinkImage(giftId?.original.imageUrl)
      return
    }
  }, [giftId?.original, openModal, reset, setValue, setLinkImage])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              View Gift
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Gift Name'
                      id='outlined-search'
                      fullWidth
                      sx={style}
                      disabled
                      placeholder='Enter Gift Name'
                      {...register('giftName', {
                        required: 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'giftName.message', '') === '' ? false : true}
                      helperText={get(errors, 'giftName.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Total Gift'
                      id='outlined-search'
                      fullWidth
                      sx={style}
                      disabled
                      placeholder='Enter Total Gift'
                      {...register('totalGift', {
                        required: 'This is required'
                      })}
                      onKeyPress={event => {
                        if (!/[0-9]/.test(event.key)) {
                          event.preventDefault()
                        }
                      }}
                      color='error'
                      error={get(errors, 'totalGift.message', '') === '' ? false : true}
                      helperText={get(errors, 'totalGift.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Image</Typography>
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={true} />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button size='large' onClick={onDeleteGift} variant='contained'>
                  Delete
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
  }, [openModal, toggle, register, errors, linkImage, onDeleteGift])

  return renderMain
}

export default ModalViewGift
