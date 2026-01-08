/** React Imports */
import React, { useMemo } from 'react'

/** MUI Imports */
import {
  Dialog,
  DialogTitle,
  IconButton,
  DialogActions,
  Stack,
  SxProps,
  DialogContent,
  Grid,
  Box,
  Typography
} from '@mui/material'
import { Close } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imoprts */
import { useFormContext } from 'react-hook-form'

/** Custom Imports */
import { ReturnList } from 'src/components'

/** Type Imports */
import type { IForm, IListReason, ITypeProductList, TListExpDate } from 'src/types'

interface IProps {
  openModal: boolean
  toggle: () => void
  onClickOk: (_data: IForm) => void
  selectedProduct: ITypeProductList | null
  indexSelected: number
  availableOptions: IListReason[]
  poNumber: string
  availableOptExpDate: TListExpDate[]
  isMaintain: boolean
}

export function ModalReturn(props: IProps) {
  const {
    openModal,
    toggle,
    onClickOk,
    selectedProduct,
    indexSelected,
    availableOptions,
    poNumber,
    availableOptExpDate,
    isMaintain
  } = props

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sx: SxProps = {
    '& .MuiDialog-container': {
      justifyContent: 'flex-end'
    }
  }

  /** Stores */
  const { handleSubmit } = useFormContext()

  const renderMain = useMemo(() => {
    return (
      <Stack>
        <Dialog
          open={openModal}
          onClose={() => {
            toggle()
          }}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
          maxWidth='md'
          sx={sx}
        >
          <DialogTitle sx={{ m: 2, p: 2 }}>
            {'Return Item'}
            {toggle ? (
              <IconButton
                aria-label='close'
                onClick={toggle}
                sx={{
                  position: 'absolute',
                  right: 8,
                  top: 8,
                  color: theme => theme.palette.grey[500]
                }}
              >
                <Close />
              </IconButton>
            ) : null}

            <Grid container columnSpacing={2} rowSpacing={4} sx={{ my: 7 }}>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Po Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{poNumber || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>UOM</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Code</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProduct?.productCode || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display='flex' gap={2}>
                  <Box minWidth='140px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Qty Receive</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProduct?.actualQtyReceived || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={8}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Item Name</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{selectedProduct?.productName || '-'}</Typography>
                </Box>
              </Grid>
            </Grid>
          </DialogTitle>
          <DialogContent sx={{ backgroundColor: '#F2F3F4' }}>
            <Box sx={{ borderRadius: '10px', p: 2, mx: 3, backgroundColor: '#F2F3F4' }}>
              <ReturnList
                options={availableOptions ?? []}
                indexSelected={indexSelected}
                availableOptExpDate={availableOptExpDate}
                isHasExp={selectedProduct?.isHasExpiredDate || false}
                isMaintainExp={isMaintain || false}
                selectedProduct={selectedProduct}
              />
            </Box>
          </DialogContent>
          <DialogActions
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              mt: 5
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                width: '100%',
                gap: 3,
                mt: 7
              }}
            >
              <LoadingButton
                fullWidth
                size='large'
                color='primary'
                variant='contained'
                onClick={handleSubmit(data => onClickOk(data as IForm))}
              >
                Update
              </LoadingButton>
            </Box>
          </DialogActions>
        </Dialog>
      </Stack>
    )
  }, [
    openModal,
    sx,
    toggle,
    handleSubmit,
    poNumber,
    selectedProduct,
    availableOptions,
    indexSelected,
    availableOptExpDate,
    isMaintain,
    onClickOk
  ])

  return renderMain
}

export default ModalReturn
