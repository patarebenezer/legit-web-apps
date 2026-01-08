import React, { useMemo, useEffect, useCallback, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  Typography,
  DialogActions,
  Button,
  Box,
  CardContent,
  Grid,
  TextField,
  InputAdornment,
  IconButton,
  debounce,
  Paper,
  DialogContent
} from '@mui/material'
import { QrCode2 } from '@mui/icons-material'
import * as Utils from '@backoffice/utils'
import { size } from 'lodash'
import { useExportFileCheckIn, useGetDetailEvent, useGetListTableCheckIn, useScanQR } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IListMember } from 'src/types'

interface IProps {
  isModalScanOpen: boolean
  toggleModalScan?: () => void
  handleScanData: () => void
  eventId: string
}

export function ModalScan(props: IProps) {
  const { isModalScanOpen, toggleModalScan, handleScanData, eventId } = props
  const MutationScanQR = useScanQR({ eventId })
  const dispatch = useAppDispatch()
  const [isExecuteQr, setIsExecuteQR] = useState<boolean>(false)
  const [qrString, setQrString] = useState<string>('')
  const [dataMember, setDataMember] = useState<IListMember>({
    memberName: '-',
    memberCode: '-',
    totalTicket: '-'
  })

  const debouncedOnScanQR = useCallback((qrString: string) => {
    if (size(qrString) > 200) {
      debouncedResults(() => {
        setIsExecuteQR(true)
      })
    } else {
      debouncedResults(() => {
        setIsExecuteQR(false)
      })
      setDataMember({
        memberName: '-',
        memberCode: '-',
        totalTicket: '-'
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  useEffect(() => {
    if (isExecuteQr) {
      MutationScanQR.mutate(
        { qrString },
        {
          onSuccess({ data }) {
            setDataMember((prev: any) => ({
              ...prev,
              memberName: data?.data?.memberName,
              memberCode: data?.data?.memberCode,
              totalTicket: data?.data?.totalTicket
            }))
            setQrString('')
            setIsExecuteQR(false)
            if (data?.data?.isCheckIn === true) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Check-in Successfully'
                })
              )
            } else if (data?.data?.isCheckIn === false) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'warning',
                  msg: 'Check-out Successfully'
                })
              )
            }
          },
          onError(err: any) {
            console.log('error check-in:', err)
          }
        }
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, isExecuteQr])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={isModalScanOpen}
          onClose={handleScanData}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          maxWidth='xl'
        >
          <DialogTitle>
            <Typography variant='h6'>Scan QR</Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={5} sx={{ mt: 3 }}>
              <Grid item xs={12} sm={9}>
                <TextField
                  size='small'
                  label='Ticket QR Code'
                  placeholder='Enter Ticket QR Code'
                  fullWidth
                  onChange={e => {
                    debouncedOnScanQR(e?.target?.value)
                    setQrString(e?.target?.value)
                  }}
                  value={qrString}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end' style={{ pointerEvents: 'none' }}>
                        <IconButton>
                          <QrCode2 />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  color='error'
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <Button
                    onClick={() => {
                      setQrString('')
                      debouncedOnScanQR('')
                      setDataMember({
                        memberName: '-',
                        memberCode: '-',
                        totalTicket: '-'
                      })
                      setIsExecuteQR(false)
                    }}
                    sx={{ color: 'rgba(102, 108, 255, 1)' }}
                    size='medium'
                    color='secondary'
                    variant='outlined'
                  >
                    Refresh
                  </Button>
                </Box>
              </Grid>

              <Grid item xs={6}>
                <Box sx={{ backgroundColor: '#F7F7F9', display: 'flex', gap: '45px', p: '15px' }}>
                  <Box>
                    <Typography>Member Code:</Typography>
                    <Typography>{dataMember?.memberCode ?? '-'}</Typography>
                  </Box>

                  <Box>
                    <Typography>Member Name:</Typography>
                    <Typography>{dataMember?.memberName}</Typography>
                  </Box>

                  <Box>
                    <Typography>Qty</Typography>
                    <Typography>{Utils.Commons.numberSeparator(dataMember?.totalTicket)}</Typography>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'end', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button
                size='large'
                color='primary'
                variant='outlined'
                onClick={() => {
                  setQrString('')
                  debouncedOnScanQR('')
                  setDataMember({
                    memberName: '-',
                    memberCode: '-',
                    totalTicket: '-'
                  })
                  setIsExecuteQR(false)
                  handleScanData()
                }}
              >
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [
    isModalScanOpen,
    toggleModalScan,
    handleScanData,
    dataMember?.memberCode,
    dataMember?.memberName,
    dataMember?.totalTicket,
    debouncedOnScanQR,
    qrString
  ])

  return renderMain
}

export default ModalScan
