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
import Image from 'next/image'
import type { IProps } from './types'
import dayjs from 'dayjs'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ComponentToPrint: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const {
    custCode,
    custName,
    poNumberCode,
    recipeDetailFormValue,
    salesOrderDate,
    salesOrderQRCode,
    soNumberCode,
    totalPackage,
    username,
    warehouse,
    shippingTrackingNumber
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
              <Typography>SO Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{soNumberCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>ST Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{shippingTrackingNumber || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Cust Code</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{custCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Cust Name</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{custName || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Sales Date</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>
                {salesOrderDate ? dayjs(salesOrderDate).format('DD MMM YYYY') : '-'}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={5}>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>PO Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{poNumberCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Warehouse</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{warehouse || ''}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Total Package</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{totalPackage || ''}</Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={2}>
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
        </Grid>
      </Grid>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell>Item Code</StyledTableCell>
              <StyledTableCell>Item Name</StyledTableCell>
              <StyledTableCell align='center'>Expired Date</StyledTableCell>
              <StyledTableCell align='center'>UOM</StyledTableCell>
              <StyledTableCell align='center'>PICKPACK</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <>
              {recipeDetailFormValue?.map((product: any, index: number) => {
                return (
                  <>
                    <TableRow key={`material-print-${index}`}>
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>
                        {product.expiredDate ? dayjs(product.expiredDate).format('DD MMM YYYY') : '-'}
                      </TableCell>
                      <TableCell align='center'>{product.uOM}</TableCell>
                      <TableCell align='center'>{product.qty}</TableCell>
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
          <Typography>{username || '-'}</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', minWidth: '150px' }}>
            <Typography fontWeight='bold'>Printed Date</Typography>
            <Typography fontWeight='bold'>:</Typography>
          </Box>
          <Typography>{dayjs().format('DD MMM YYYY - HH:mm')}</Typography>
        </Box>
      </Stack>
    </StyledBox>
  )
}

export default forwardRef(ComponentToPrint)
