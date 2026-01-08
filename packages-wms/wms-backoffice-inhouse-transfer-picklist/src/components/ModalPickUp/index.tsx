/* React Imports */
import React, { FC } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  TextField,
  Box,
  Button,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses,
  styled,
  CircularProgress,
  InputAdornment,
  Tooltip,
  IconButton,
  DialogActions
} from '@mui/material'
import { SearchOutlined } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'

/* Thrid Party Import */
import { useForm, Controller } from 'react-hook-form'
import get from 'lodash/get'
import dayjs from 'dayjs'
import { NumericFormat } from 'react-number-format'

/* Custom Package Imoprts */
import QrReader from '../QrScanner'

/* Types Imports */
import { IListProduct } from 'src/types'
interface IFormValues {
  qtyPick: number
  uniqueCode: string
}

interface IProps {
  open: boolean
  onClose: () => void
  onInventorySearch: (_uniqueCode: string) => void
  onPickUp: (_qtyPick: number) => void
  onExited: () => void
  selectedRow: IListProduct | null
  inventory: any
  isInventoryFetching: boolean
  isLoading: boolean
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ModalPickUp: FC<IProps> = props => {
  const {
    open,
    onClose,
    onInventorySearch,
    onPickUp,
    onExited,
    selectedRow,
    inventory,
    isInventoryFetching,
    isLoading
  } = props

  const {
    control,
    watch,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormValues>({
    defaultValues: {
      uniqueCode: '',
      qtyPick: 0
    }
  })

  const qtyPick = watch('qtyPick')

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='lg'
      fullWidth
      TransitionProps={{
        onExited: () => {
          reset()
          onExited()
        }
      }}
    >
      <DialogTitle align='center'>Add In House Transfer Picklist</DialogTitle>
      {inventory ? (
        <DialogContent>
          <TableContainer component={Paper} sx={{ mb: 8 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>No</StyledTableCell>
                  <StyledTableCell>Item Code</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '200px ' }}>Item Name</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '200px' }}>Expired Date</StyledTableCell>
                  <StyledTableCell>Stock</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell>{inventory.productCode}</TableCell>
                  <TableCell>
                    {inventory.masterProductName} - {inventory.unitOfMeasure}
                  </TableCell>
                  <TableCell>{dayjs(inventory.expiredDate).format('DD MMM YYYY')}</TableCell>
                  <TableCell>{inventory.qty}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <StyledTableCell>No</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '200px' }}>Item Code</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '200px' }}>Item Name</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '100px' }}>Req Qty</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '150px' }}>Picked Qty</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '150px' }}>Qty Available</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '150px' }}>Pick Qty</StyledTableCell>
                  <StyledTableCell sx={{ minWidth: '100px' }}>UOM</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell sx={{ maxWidth: '75px' }}>{inventory.productCode}</TableCell>
                  <TableCell>{inventory.masterProductName}</TableCell>
                  <TableCell>{selectedRow?.qtyRequest || '0'}</TableCell>
                  <TableCell>{selectedRow?.qtyPicked || '0'}</TableCell>
                  <TableCell>{selectedRow?.qtyAvailable || '0'}</TableCell>
                  <TableCell sx={{ maxWidth: '50px' }}>
                    <Controller
                      control={control}
                      name='qtyPick'
                      rules={{ required: true, min: 1, max: selectedRow?.qtyAvailable }}
                      defaultValue={0}
                      render={({ field: { onChange, value, ...rest } }) => (
                        <NumericFormat
                          {...rest}
                          onValueChange={({ floatValue }) => onChange(floatValue)}
                          value={value}
                          size='small'
                          customInput={TextField}
                          inputProps={{ min: 1, max: selectedRow?.qtyAvailable }}
                          fullWidth
                          error={Boolean(get(errors, 'qtyPick', null))}
                          helperText={get(errors, 'qtyPick.type') === 'max' ? 'Not more than Quantity Available' : ''}
                        />
                      )}
                    />
                  </TableCell>
                  <TableCell>{inventory.unitOfMeasure}</TableCell>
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
                onClick={handleSubmit((data: IFormValues) => onPickUp(data.qtyPick))}
                loading={isLoading}
                disabled={
                  Number(qtyPick) <= 0 ||
                  Number(qtyPick) > (selectedRow?.qtyAvailable || 0) ||
                  Number(inventory.qty) <= 0
                }
              >
                Pick Up
              </LoadingButton>
            </Box>
          </DialogActions>
        </DialogContent>
      ) : (
        <DialogContent>
          <Typography sx={{ fontWeight: 'bold', mb: 3 }}>Scan or input QR Code</Typography>
          <QrReader
            onDetected={data => {
              if (data) onInventorySearch(data)
            }}
            openModal={open}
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
                error={Boolean(get(errors, 'uniqueCode', null))}
                helperText={get(errors, 'uniqueCode.message', '')}
                onChange={e => onChange(e.target.value.toUpperCase())}
                InputLabelProps={{
                  shrink: true
                }}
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
      )}
    </Dialog>
  )
}

export default ModalPickUp
