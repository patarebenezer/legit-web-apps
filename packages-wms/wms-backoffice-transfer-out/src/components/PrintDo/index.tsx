/* React Imports */
import React, { ForwardRefRenderFunction, forwardRef } from 'react'

/* MUI Imports */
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

/* Third Party Imports */
import dayjs from 'dayjs'
import Image from 'next/image'

/* Type Imports */
import type { IProps } from './types'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ComponentToPrintDo: ForwardRefRenderFunction<unknown, IProps> = (props, ref) => {
  const {
    origin,
    destination,
    recipeDetailFormValue,
    deliveryDate,
    qrCodeBase,
    trNumberCode,
    totalPackage,
    username,
    status,
    toNumberCode,
    actualDate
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
              <Typography>TR Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{trNumberCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Origin</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{origin || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Destination</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{destination || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Delivery Date</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>
                {deliveryDate ? dayjs(deliveryDate).format('DD MMM YYYY') : '-'}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={5}>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>TO Number</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{toNumberCode || '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Actual</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{actualDate ? dayjs(deliveryDate).format('DD MMM YYYY') : '-'}</Typography>
            </Grid>
          </Grid>
          <Grid container sx={{ mb: 1 }}>
            <Grid item xs={6}>
              <Typography>Status</Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography fontWeight='bold'>{status || ''}</Typography>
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
              src={`data:image/png;base64, ${qrCodeBase}`}
              alt='not-available-img-qr'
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
                      <TableCell align='center'>{product.unitOfMeasure}</TableCell>
                      <TableCell align='center'>{product.qtyPicked}</TableCell>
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

export default forwardRef(ComponentToPrintDo)
