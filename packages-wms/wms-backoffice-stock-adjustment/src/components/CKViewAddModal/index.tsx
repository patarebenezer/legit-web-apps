/* React Imports */
import React, { useState, useCallback } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  TextField,
  InputAdornment,
  Tooltip,
  IconButton,
  Button
} from '@mui/material'

/* Icon Imports */
import { QrCodeScanner, SearchOutlined } from '@mui/icons-material'
import CircularProgress from '@mui/material/CircularProgress'

/* Third Party Imports */
import { QrReader } from 'src/components'
import { Controller, useForm } from 'react-hook-form'
import { useStockAdjustmentContext, useGetProductInventory, usePostSubmitProductInventory } from 'src/hooks'
import { useAppDispatch, useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

/* Type Imports */
import type { IMainMenuDialogProps, IProps, IScanDialogProps, IResInventories } from './types'
import { IParamsPostAddProductInventory, IListSite, ITypeInventoriesDetail } from 'src/types'

const MainMenuDialog: React.FC<IMainMenuDialogProps> = props => {
  const { open, onClose, setSelectedMenu } = props
  const { toggleIsAddItem } = useStockAdjustmentContext()

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle textAlign='center'>Add Item By</DialogTitle>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={toggleIsAddItem}>
          Enter Manual
        </Button>
        <Button variant='outlined' startIcon={<QrCodeScanner />} onClick={() => setSelectedMenu('scan')}>
          Scan QR Code
        </Button>
      </DialogActions>
    </Dialog>
  )
}

const ScanDialog: React.FC<IScanDialogProps> = props => {
  const { open, onClose, setSelectedMenu, inventoryAdjustmentId, masterWarehouseId } = props

  /* Hooks */
  const dispatch = useAppDispatch()
  const selectedSite: IListSite | null = useAppSelector(store => store.multiEcosystem.selectedSite)
  const { setIsOpenModalConfirmation, setInventorySame, setSelectedProduct } = useStockAdjustmentContext()

  /* Mutations */
  const { mutate: mutationProductInventory, isLoading: isInventoryLoading } = useGetProductInventory({
    sites: selectedSite?.sitesCode || '',
    masterWarehouseId: masterWarehouseId
  })
  const { mutate: mutationAddProductInventory } = usePostSubmitProductInventory({
    inventoryAdjustmentId
  })

  /* Hooks */
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<{ uniqueCode: string }>({
    defaultValues: {
      uniqueCode: ''
    }
  })

  /* Functions */
  const onAddProductInventories = useCallback(
    (params: IParamsPostAddProductInventory) => {
      const payload = {
        ...params
      }

      mutationAddProductInventory(
        { ...payload },
        {
          onSuccess(data) {
            if (data) {
              if (data?.status === 200) {
                setInventorySame(data?.data)
                setIsOpenModalConfirmation(true)
                onClose()
              }
              if (data?.status === 201) {
                const res = data?.data
                const formattedData: ITypeInventoriesDetail = {
                  bucketCode: res.bucketCode,
                  expiredDate: res.expiredDate,
                  inventoryAdjustmentProductInventoryId: res.inventoryAdjustmentProductInventoryId,
                  isWithdraw: res.isWithdraw,
                  locationName: res.locationName,
                  productCode: res.productCode,
                  productId: res.productId,
                  productInventoryId: res.productInventoryId,
                  productName: res.productName,
                  qty: res.qty,
                  storage: res.storage,
                  unitOfMeasureName: res.unitOfMeasureName,
                  warehouseTypeLocation: res.warehouseTypeLocation
                }
                setSelectedProduct(formattedData)
                onClose()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Product Inventory success added'
                  })
                )
              }
            }
          }
        }
      )
    },
    [dispatch, mutationAddProductInventory, onClose, setInventorySame, setIsOpenModalConfirmation, setSelectedProduct]
  )

  const onScanSuccess = async (text: string) => {
    mutationProductInventory(text, {
      onSuccess: (data: IResInventories) => {
        if (data) {
          const res = data?.data?.data
          const payload = {
            productId: res?.productId,
            warehouseTypeId: res?.warehouseTypeId,
            expiredDate: res?.expiredDate,
            qty: res?.qty,
            productInventoryId: res?.productInventoryId
          }
          onAddProductInventories(payload)
        }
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
        onExited: () => setSelectedMenu(null)
      }}
    >
      <DialogTitle textAlign='center'>Add Item By</DialogTitle>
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

const CKViewAddModal: React.FC<IProps> = props => {
  const { open, onClose, onAddProduct, inventoryAdjustmentId, masterWarehouseId } = props

  /* States */
  const [selectedMenu, setSelectedMenu] = useState<'scan' | 'manual' | null>(null)

  if (selectedMenu === 'scan') {
    return (
      <ScanDialog
        inventoryAdjustmentId={inventoryAdjustmentId}
        onAddProduct={onAddProduct}
        open={open}
        onClose={onClose}
        setSelectedMenu={setSelectedMenu}
        masterWarehouseId={masterWarehouseId}
      />
    )
  } else {
    return <MainMenuDialog open={open} onClose={onClose} setSelectedMenu={setSelectedMenu} />
  }
}

export default CKViewAddModal
