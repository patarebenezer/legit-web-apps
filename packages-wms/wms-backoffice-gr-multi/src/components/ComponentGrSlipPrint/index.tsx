import React, { ForwardRefRenderFunction, forwardRef } from 'react'
import {
  Box,
  Stack,
  Grid,
  Typography,
  styled,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  tableCellClasses
} from '@mui/material'
// import Image from 'next/image'
import type { IProps } from './types'
import dayjs from 'dayjs'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ComponentGrSlipPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const {
    goodsReceiveCode,
    originMasterWarehouseName,
    printBy,
    printDate,
    products,
    purchaseOrderCode,
    purchaseOrderStatus,
    supplierName,
    transactionDate,
    version
  } = props

  const StyledBox = styled(Box)({
    display: 'none',
    '@media print': {
      display: 'block',
      padding: '1.5rem'
    }
  })

  return (
    <StyledBox ref={ref}>
      <Grid container spacing={2} sx={{ mb: 5 }}>
        <Grid item xs={5}>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>PO Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{purchaseOrderCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>GR Code</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{goodsReceiveCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Supplier Name</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{supplierName || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Transaction Date</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>
                {transactionDate ? dayjs(transactionDate).format('DD MMM YYYY') : '-'}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={5}>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Version</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{version || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Warehouse</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{originMasterWarehouseName || ''}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>PO Status</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{purchaseOrderStatus || ''}</Typography>
            </Grid>
          </Grid>
        </Grid>
        {/* <Grid item xs={2}>
          <Box sx={{ px: 5, mb: 5, textAlign: 'center' }}>
            <Image
              src={`data:image/png;base64, ${salesOrderQRCode}`}
              alt='job_order_qr_code'
              layout='responsive'
              width={100}
              height={100}
              priority
            />
          </Box>
          <Typography align='center' fontWeight='bold'>
            QR Code
          </Typography>
        </Grid> */}
      </Grid>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell>Item Code</StyledTableCell>
              <StyledTableCell>Item Name</StyledTableCell>
              <StyledTableCell align='center'>UOM</StyledTableCell>
              <StyledTableCell align='center'>PO QTY</StyledTableCell>
              <StyledTableCell align='center'>RECEIVE QTY</StyledTableCell>
              <StyledTableCell align='center'>RETURN QTY</StyledTableCell>
              <StyledTableCell align='center'>Actual Receive Qty</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <>
              {products?.map((product, index) => {
                return (
                  <>
                    <TableRow key={`material-print-${index}`}>
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>{product.unitOfMeasure}</TableCell>
                      <TableCell align='center'>{product.qtyPurchaseOrder}</TableCell>
                      <TableCell align='center'>{product.qtyReceived}</TableCell>
                      <TableCell align='center'>{product.qtyReturn}</TableCell>
                      <TableCell align='center'>
                        {product.qtyActual ? product.qtyActual : product.qtyReceived - product.qtyReturn}
                      </TableCell>
                    </TableRow>
                  </>
                )
              })}
            </>
          </TableBody>
        </Table>
      </TableContainer>
      <Stack spacing={2} sx={{ mt: 5 }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', minWidth: '150px' }}>
            <Typography fontWeight='bold'>Printed By</Typography>
            <Typography fontWeight='bold'>:</Typography>
          </Box>
          <Typography>{printBy || '-'}</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', minWidth: '150px' }}>
            <Typography fontWeight='bold'>Printed Date</Typography>
            <Typography fontWeight='bold'>:</Typography>
          </Box>
          <Typography>{dayjs(printDate).format('DD MMM YYYY - HH:mm')}</Typography>
        </Box>
      </Stack>
    </StyledBox>
  )
}

export default forwardRef(ComponentGrSlipPrint)
