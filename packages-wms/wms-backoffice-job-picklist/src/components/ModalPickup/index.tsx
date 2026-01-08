/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import {
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Paper,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  TableCell,
  TextField,
  Tooltip,
  Typography,
  styled,
  tableCellClasses,
  DialogActions,
  Box,
  Button
} from '@mui/material'

/* Icon Imports */
import { SearchOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { LoadingButton } from '@mui/lab'
import { numericFormatter, NumericFormat } from 'react-number-format'
import { Controller, useForm } from 'react-hook-form'
import { QrReader } from 'src/components'

/* Type Imports */
import type { IProps, IFormValues } from './types'
import type { NumericFormatProps } from 'react-number-format'

const format = (value: number, configs?: NumericFormatProps) => {
  return numericFormatter(value.toString(), {
    decimalScale: 5,
    thousandSeparator: ',',
    ...(configs ? { configs } : {})
  })
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ModalPickup: React.FC<IProps> = props => {
  const {
    open,
    onClose,
    onInventorySearch,
    onPickUp,
    onExited,
    selectedRow,
    isPickUpLoading,
    isPickUpSuccess,
    isInventoryFetching,
    inventory
  } = props

  /* Hooks */
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: {
      uniqueCode: '',
      qtyPick: ''
    }
  })

  /* Render Functions */
  const MemoizedQrReader = useMemo(
    () => (
      <QrReader
        onDetected={(data: string) => {
          if (data) onInventorySearch(data)
        }}
      />
    ),
    [onInventorySearch]
  )

  const renderSearchProductSection = () => (
    <DialogContent>
      <Typography sx={{ fontWeight: 'bold' }}>Scan or Input QR-Code</Typography>
      {MemoizedQrReader}
      <Controller
        control={control}
        name='uniqueCode'
        defaultValue=''
        rules={{ required: 'Unique Code is Required' }}
        render={({ field: { onChange, ...rest } }) => (
          <TextField
            {...rest}
            size='small'
            label='Unique Code'
            fullWidth
            placeholder='Enter Unique Code'
            sx={{ mb: 6 }}
            error={Boolean(errors.uniqueCode)}
            helperText={errors.uniqueCode ? errors.uniqueCode.message : ''}
            onChange={e => onChange(e.target.value.toUpperCase())}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Tooltip title='Search Product'>
                    <IconButton onClick={handleSubmit((data: IFormValues) => onInventorySearch(data.uniqueCode))}>
                      {isInventoryFetching ? <CircularProgress color='inherit' size={20} /> : <SearchOutlined />}
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              )
            }}
          />
        )}
      />
    </DialogContent>
  )

  const renderProductFormSection = () => (
    <DialogContent>
      <TableContainer component={Paper} sx={{ mb: 8 }}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell align='center'>No</StyledTableCell>
              <StyledTableCell>Item Code</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '200px ' }}>Item Name</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '200px' }}>Expired Date</StyledTableCell>
              <StyledTableCell>Stock</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell align='center'>1</TableCell>
              <TableCell>{inventory?.productCode || '-'}</TableCell>
              <TableCell>{inventory?.productName || '-'}</TableCell>
              <TableCell>{inventory?.expiredDate ? dayjs(inventory.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
              <TableCell>{inventory?.qty == null ? '-' : format(inventory.qty)}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell align='center'>No</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '200px' }}>Item Code</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '200px' }}>Item Name</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '100px' }}>Available</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '150px' }}>Pick Qty</StyledTableCell>
              <StyledTableCell sx={{ minWidth: '100px' }}>UOM</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell align='center'>1</TableCell>
              <TableCell sx={{ maxWidth: '75px' }}>{inventory?.productCode || '-'}</TableCell>
              <TableCell>{inventory?.masterProductName || '-'}</TableCell>
              <TableCell>{selectedRow?.availableQty ? format(selectedRow.availableQty) : '-'}</TableCell>
              <TableCell sx={{ maxWidth: '50px' }}>
                <Controller
                  control={control}
                  name='qtyPick'
                  rules={{
                    required: 'This is required',
                    validate: val => Number(val) > 0,
                    max: {
                      value: selectedRow?.availableQty ?? 0,
                      message: 'Not more than Quantity Available'
                    }
                  }}
                  defaultValue=''
                  render={({ field: { onChange, ...rest } }) => (
                    <NumericFormat
                      {...rest}
                      customInput={TextField}
                      size='small'
                      fullWidth
                      error={Boolean(errors.qtyPick)}
                      helperText={
                        errors.qtyPick
                          ? errors.qtyPick.type === 'validate'
                            ? 'Must be more than zero'
                            : errors.qtyPick.message
                          : ''
                      }
                      decimalScale={0}
                      thousandSeparator=','
                      allowNegative={false}
                      onValueChange={({ floatValue }) => onChange(floatValue)}
                    />
                  )}
                />
              </TableCell>
              <TableCell>{inventory?.unitOfMeasure}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>
      <DialogActions sx={{ display: 'flex', justifyContent: 'center', alignItem: 'center' }}>
        <Box>
          <Button variant='outlined' onClick={onClose}>
            Cancel
          </Button>
        </Box>
        <Box>
          <LoadingButton
            variant='contained'
            onClick={handleSubmit((data: IFormValues) => onPickUp(data.qtyPick as number))}
            loading={isPickUpLoading}
            disabled={isPickUpSuccess}
          >
            Pick Up
          </LoadingButton>
        </Box>
      </DialogActions>
    </DialogContent>
  )

  return (
    <Dialog
      open={open}
      onClose={isPickUpLoading ? () => {} : onClose}
      maxWidth='lg'
      fullWidth
      disableRestoreFocus
      TransitionProps={{
        onExited: () => {
          reset()
          onExited?.()
        }
      }}
    >
      <DialogTitle align='center'>Add Job Picklist</DialogTitle>
      {inventory ? renderProductFormSection() : renderSearchProductSection()}
    </Dialog>
  )
}

export default ModalPickup
