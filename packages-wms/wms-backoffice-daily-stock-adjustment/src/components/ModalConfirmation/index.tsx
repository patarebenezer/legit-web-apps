/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Typography,
  DialogContent,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  tableCellClasses,
  Paper
} from '@mui/material'
import { WarningAmberOutlined } from '@mui/icons-material'

/* Third Party Imports */
import { useStockAdjustmentContext } from 'src/hooks'
import dayjs from 'dayjs'

/* Type Imports */
import type { ITypeInventoriesDetail } from 'src/types'

type IProps = {
  open: boolean
  onClose: () => void
  onYes: (_val: ITypeInventoriesDetail) => void
}

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ModalConfirmation: React.FC<IProps> = props => {
  const { open, onClose, onYes } = props
  const { inventorySame } = useStockAdjustmentContext()

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle textAlign='center'>
        <WarningAmberOutlined sx={{ width: '50px', height: '50px' }} color='warning' />
      </DialogTitle>
      <DialogContent sx={{ mx: 'auto', textAlign: 'center' }}>
        <Typography variant='h6'>Item Ini sudah pernah ditambahkan</Typography>
        <TableContainer component={Paper} sx={{ my: 5 }}>
          <Table aria-label='collapsible table'>
            <TableHead>
              <TableRow>
                <StyledTableCell>Item Name</StyledTableCell>
                <StyledTableCell>Qty</StyledTableCell>
                <StyledTableCell>Basket Number</StyledTableCell>
                <StyledTableCell>Tanggal Penambahan</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
                <TableCell>{inventorySame?.productName}</TableCell>
                <TableCell>{inventorySame?.qty}</TableCell>
                <TableCell>{inventorySame?.bucketCode ? inventorySame.bucketCode : '-'}</TableCell>
                <TableCell>{dayjs().format('DD MMM YYYY')}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <Typography variant='h6'>Tambahkan Lagi ? </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='outlined' onClick={onClose}>
          Tidak
        </Button>
        <Button variant='contained' onClick={() => onYes(inventorySame as ITypeInventoriesDetail)}>
          YA
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ModalConfirmation
