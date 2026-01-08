/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  TextField,
  InputAdornment,
  Tooltip,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { SearchOutlined } from '@mui/icons-material'
import CircularProgress from '@mui/material/CircularProgress'

/* Third Party Imports */
import { QrReader } from 'src/components'
import { Controller, useForm } from 'react-hook-form'
import { useStockAdjustmentContext, useGetProductInventory } from 'src/hooks'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

/* Type Imports */
import type { ModalScanProps, IResInventories } from './types'
import { IListSite } from 'src/types'

const ModalScan: React.FC<ModalScanProps> = props => {
  const { open, onClose, selectedRow, masterWarehouseId } = props

  /* Hooks */
  const dispatch = useAppDispatch()
  const { setSelectedProduct } = useStockAdjustmentContext()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)

  /* Mutations */
  const { mutate: mutationProductInventory, isLoading: isInventoryLoading } = useGetProductInventory({
    sites: selectedSite?.sitesCode || '',
    masterWarehouseId
  })

  /* Hooks */
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<{ uniqueCode: string }>({
    defaultValues: {
      uniqueCode: ''
    }
  })

  /* Functions */
  const onScanSuccess = async (text: string) => {
    mutationProductInventory(text, {
      onSuccess: (data: IResInventories) => {
        if (data) {
          const res = data?.data?.data
          if (
            res.masterProductName !== selectedRow?.productName ||
            res.productId !== selectedRow.productId ||
            res.location !== selectedRow.bucketCode
          ) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Invalid Scan Spesific Item'
              })
            )
            onClose()
            return
          }
          setSelectedProduct(selectedRow)
          onClose()
        }
      },
      onError(err: any) {
        console.log('err>>response>>submit', err)
      }
    })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='lg'
      fullWidth
      TransitionProps={{
        onExited: () => {
          reset()
        }
      }}
    >
      <DialogTitle textAlign='center'>Scan {selectedRow?.productName}</DialogTitle>
      <DialogContent>
        <Typography sx={{ fontWeight: 'bold' }}>Scan or Input QR-Code</Typography>
        <QrReader
          onDetected={(data: string) => {
            if (data) onScanSuccess(data)
          }}
        />
        <Controller
          control={control}
          name='uniqueCode'
          defaultValue=''
          rules={{ required: 'Unique Code is Required' }}
          render={({ field }) => (
            <TextField
              {...field}
              size='small'
              className='form-control'
              label='Unique Code'
              fullWidth
              placeholder='Enter Unique Code'
              sx={{ mb: 6 }}
              error={Boolean(errors?.uniqueCode)}
              helperText={errors?.uniqueCode?.message || ''}
              InputLabelProps={{
                shrink: true
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position='end'>
                    <Tooltip title='Search Product'>
                      <IconButton
                        onClick={handleSubmit((data: { uniqueCode: string }) => onScanSuccess(data.uniqueCode))}
                      >
                        {isInventoryLoading ? <CircularProgress color='inherit' size={20} /> : <SearchOutlined />}
                      </IconButton>
                    </Tooltip>
                  </InputAdornment>
                )
              }}
            />
          )}
        />
      </DialogContent>
    </Dialog>
  )
}

export default ModalScan
