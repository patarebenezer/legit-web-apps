import React, { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Button,
  Grid,
  CircularProgress
} from '@mui/material'
import { Check } from '@mui/icons-material'
import { useGetMessage, useGetSendMessage } from 'src/hooks'

interface IProps {
  openModal: boolean
  toggle?: () => void
  data: any
}

export function ModalWhatsapp(props: IProps) {
  const { openModal, toggle, data } = props
  const [typeMessage, setTypeMessage] = useState<string>('')
  const { data: detailMessage, refetch } = useGetMessage({
    reservationId: data?.reservationId,
    customerId: data?.customerId
  })
  const [isFetchingSendMessage, setIsFetchingSendMessage] = useState<boolean>(false)
  const { data: detailSendMessage, isFetching } = useGetSendMessage({
    reservationId: data?.reservationId,
    customerId: data?.customerId,
    messageType: typeMessage
  })

  useEffect(() => {
    if (detailSendMessage?.data?.data) {
      const link = detailSendMessage.data?.data?.link
      if (link) {
        window.open(link, '_blank')
        setIsFetchingSendMessage(false)
        setTypeMessage('')
        refetch()
      }
    }
  }, [detailSendMessage?.data, isFetching, refetch])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Send WhatsApp Message
            </Typography>
            <Typography variant='body1' sx={{ marginTop: '15px' }}>
              Select WhatsApp message template to send
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container marginTop={2} spacing={2}>
              <Grid item xs={12} sm={4} md={4}>
                {detailMessage?.data?.data?.[0]?.isResend ? (
                  <Button
                    sx={{
                      background: 'rgba(114, 225, 40, 0.08)',
                      color: '#72E128',
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      },
                      '&:disabled': {
                        color: '#72E128', // Set font color even when disabled
                        opacity: 0.6, // Optionally reduce opacity for disabled state
                        cursor: 'not-allowed' // Optionally change cursor on disabled state
                      }
                    }}
                  >
                    Confirmation Sent
                    <Check
                      sx={{
                        fontSize: '24px',
                        color: '#72E128',
                        marginLeft: '8px'
                      }}
                    />
                  </Button>
                ) : (
                  <Button
                    sx={{
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      }
                    }}
                    color='primary'
                    variant='contained'
                    disabled={isFetchingSendMessage || detailMessage?.data?.data?.[0]?.isDisabled}
                    onClick={() => {
                      if (!isFetchingSendMessage || !detailMessage?.data?.data?.[0]?.isDisabled) {
                        setTypeMessage(detailMessage?.data?.data?.[0]?.messageType)
                        setIsFetchingSendMessage(true)
                      }
                    }}
                  >
                    Send confirmation
                    {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
                  </Button>
                )}
              </Grid>
              <Grid item xs={12} sm={4} md={4}>
                {detailMessage?.data?.data?.[1]?.isResend ? (
                  <Button
                    sx={{
                      background: 'rgba(114, 225, 40, 0.08)',
                      color: '#72E128',
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      },
                      '&:disabled': {
                        color: '#72E128', // Set font color even when disabled
                        opacity: 0.6, // Optionally reduce opacity for disabled state
                        cursor: 'not-allowed' // Optionally change cursor on disabled state
                      }
                    }}
                  >
                    Reminder Sent
                    <Check
                      sx={{
                        fontSize: '24px',
                        color: '#72E128',
                        marginLeft: '8px'
                      }}
                    />
                  </Button>
                ) : (
                  <Button
                    sx={{
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      }
                    }}
                    color='primary'
                    variant='contained'
                    onClick={() => {
                      if (!isFetchingSendMessage || detailMessage?.data?.data?.[1]?.isDisabled) {
                        setTypeMessage(detailMessage?.data?.data?.[1]?.messageType)
                        setIsFetchingSendMessage(true)
                      }
                    }}
                    disabled={detailMessage?.data?.data?.[1]?.isDisabled}
                  >
                    Send reminder
                    {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
                  </Button>
                )}
              </Grid>
              <Grid item xs={12} sm={4} md={4}>
                {detailMessage?.data?.data?.[2]?.isResend ? (
                  <Button
                    sx={{
                      background: 'rgba(114, 225, 40, 0.08)',
                      color: '#72E128',
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      },
                      '&:disabled': {
                        color: '#72E128', // Set font color even when disabled
                        opacity: 0.6, // Optionally reduce opacity for disabled state
                        cursor: 'not-allowed' // Optionally change cursor on disabled state
                      }
                    }}
                  >
                    Thankyou message Sent
                    <Check
                      sx={{
                        fontSize: '24px',
                        color: '#72E128',
                        marginLeft: '8px'
                      }}
                    />
                  </Button>
                ) : (
                  <Button
                    sx={{
                      width: '100%',
                      height: '100%',
                      fontSize: '14px', // Default font size
                      '@media (max-width: 1024px) and (max-height: 768px)': {
                        fontSize: '10px' // Adjusted font size for 1024x768
                      }
                    }}
                    color='primary'
                    disabled={detailMessage?.data?.data?.[2]?.isDisabled}
                    variant='contained'
                    onClick={() => {
                      if (!isFetchingSendMessage || detailMessage?.data?.data?.[2]?.isDisabled) {
                        setTypeMessage(detailMessage?.data?.data?.[2]?.messageType)
                        setIsFetchingSendMessage(true)
                      }
                    }}
                  >
                    send Thank you Message
                    {isFetchingSendMessage && <CircularProgress size={20} sx={{ color: '#FFF', ml: 3 }} />}
                  </Button>
                )}
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [detailMessage?.data?.data, isFetchingSendMessage, openModal, toggle])

  return renderMain
}

export default ModalWhatsapp
