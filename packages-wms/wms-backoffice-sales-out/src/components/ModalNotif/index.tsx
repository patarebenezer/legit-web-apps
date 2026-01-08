import React, { useMemo } from 'react'
import { Dialog, DialogTitle, Typography, DialogActions, Button, Box } from '@mui/material'
import { useFormContext } from 'react-hook-form'
import { IProductListDetail } from 'src/types'
import { WarningAmberOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

interface IProps {
  openModal: boolean
  toggle?: () => void
  onClickOk?: () => void
  isLoading: boolean
}

export function ModalNotif(props: IProps) {
  const { openModal, toggle, onClickOk, isLoading } = props

  const { watch } = useFormContext()

  const [productListNotif] = watch(['productListNotif'])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <WarningAmberOutlined sx={{ width: '50px', height: '50px' }} color='warning' />
            <Typography sx={{ marginTop: '27px', fontWeight: 600, marginBottom: 5 }}>
              Anda Memiliki Item Yang Belum Memenuhi Permintaan!
            </Typography>
            {productListNotif?.map((el: IProductListDetail) => (
              <Typography variant='body1' sx={{ marginTop: '2px' }}>
                <span style={{ fontWeight: 600 }}>{el.productName}</span> masih dibawah jumlah permintaan
              </Typography>
            ))}
            <Typography variant='body1' sx={{ marginTop: 5 }}>
              Yakin melanjutkan transaksi
            </Typography>
          </DialogTitle>
          <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
            <Box className='demo-space-x'>
              <Button size='large' color='secondary' variant='outlined' onClick={toggle}>
                Cancel
              </Button>
              <LoadingButton loading={isLoading} size='large' color='primary' variant='contained' onClick={onClickOk}>
                Yes
              </LoadingButton>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, productListNotif, isLoading, onClickOk])

  return renderMain
}

export default ModalNotif
