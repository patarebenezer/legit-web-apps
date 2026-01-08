import React, { useCallback, useEffect, useMemo, useState } from 'react'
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
import { get } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useAddGift } from 'src/hook'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onSubmitAddGift: (_val: IPropsGift) => void
}

export function ModalAddGift(props: IProps) {
  const { openModal, toggle, onSubmitAddGift } = props
  const [linkImage, setLinkImage] = useState<any>(null)
  const mutation = useAddGift()
  const dispatch = useAppDispatch()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<IPropsGift>({
    defaultValues: {
      giftName: '',
      totalGift: null,
      imageUrl: null
    }
  })

  useEffect(() => {
    if (openModal) {
      reset({
        giftName: '',
        totalGift: null,
        imageUrl: null
      })
      setLinkImage(null)
    }
  }, [openModal, reset])

  const onSubmit = useCallback(
    (val: IPropsGift) => {
      try {
        mutation.mutate(
          {
            giftName: val?.giftName,
            totalGift: val?.totalGift,
            imageUrl: linkImage?.data?.data?.link ?? null
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                onSubmitAddGift({
                  id: data?.data?.id,
                  giftName: val?.giftName,
                  totalGift: val?.totalGift,
                  imageUrl: linkImage?.data?.data?.link ?? null
                })
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Gift'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [linkImage?.data?.data?.link, onSubmitAddGift, dispatch, mutation]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Gift
            </Typography>
            <Typography variant='body2'>Please fill in data correctly</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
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
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                  </Grid>
                </Grid>
              </DialogContent>
            </Grid>
            <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Box className='demo-space-x'>
                <Button disabled={mutation.isLoading} size='large' type='submit' variant='contained'>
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
  }, [openModal, toggle, handleSubmit, onSubmit, register, errors, linkImage, mutation.isLoading])

  return renderMain
}

export default ModalAddGift
