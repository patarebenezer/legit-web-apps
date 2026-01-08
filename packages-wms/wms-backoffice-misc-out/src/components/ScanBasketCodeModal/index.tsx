/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  TextField,
  InputAdornment,
  Tooltip,
  CircularProgress,
  IconButton
} from '@mui/material'

/* Icon Imports */
import { SearchOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { QrReader } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useGetInventory } from 'src/hooks'
import { CoreMiscOutActions } from 'src'
import { Controller, useForm } from 'react-hook-form'

/* Type Imports */
import type { IProps, IScanDialogProps } from './types'

const ScanDialog: React.FC<IScanDialogProps> = props => {
  const { open, warehouseId, onClose } = props

  /* States */
  const [isScanSuccess, setIsScanSuccess] = useState(false)

  /* Mutations */
  const { mutateAsync: getInventory, isLoading: isInventoryLoading } = useGetInventory()

  /* Hooks */
  const dispatch = useAppDispatch()
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<{ uniqueCode: string }>({
    defaultValues: {
      uniqueCode: ''
    }
  })

  /* Functions */
  const onScanSuccess = async (text: string) => {
    if (warehouseId) {
      const response = await getInventory({ basketCode: text, warehouseId })
      if (!response) return setIsScanSuccess(false)
      dispatch(CoreMiscOutActions.setScannedData(response.data))
      onClose()
    }
  }

  return (
    <Dialog
      fullWidth
      maxWidth='lg'
      open={open}
      onClose={onClose}
      TransitionProps={{
        onExited: () => reset()
      }}
    >
      <DialogTitle textAlign='center'>Add New Misc Out</DialogTitle>
      <DialogContent>
        <Typography sx={{ fontWeight: 'bold' }}>Scan or Input QR-Code</Typography>
        <QrReader
          onDetected={data => {
            if (data && !isScanSuccess) {
              setIsScanSuccess(true)
              onScanSuccess(data)
            }
          }}
        />
        <Controller
          control={control}
          name='uniqueCode'
          defaultValue=''
          rules={{ required: 'Unique Code is Required' }}
          render={({ field: { onChange, ...rest } }) => (
            <TextField
              {...rest}
              size='small'
              className='form-control'
              label='Unique Code'
              fullWidth
              placeholder='Enter Unique Code'
              sx={{ mb: 6 }}
              error={Boolean(errors?.uniqueCode)}
              helperText={errors?.uniqueCode?.message || ''}
              onChange={e => onChange(e.target.value.toUpperCase())}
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

const ScanBasketCodeModal: React.FC<IProps> = props => {
  const { open, warehouseId, onClose } = props

  return <ScanDialog open={open} warehouseId={warehouseId} onClose={onClose} />
}

export default ScanBasketCodeModal
