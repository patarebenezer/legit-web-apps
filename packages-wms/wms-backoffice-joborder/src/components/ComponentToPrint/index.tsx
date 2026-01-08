/* React Imports */
import React, { Component } from 'react'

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
import Image from 'next/image'
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'
import { formatSentence } from 'src/utils'

/* Type Imports */
import type { NumericFormatProps } from 'react-number-format'
import type { IProps } from './types'

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 5, thousandSeparator: ',', ...(configs ? configs : {}) })

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

class ComponentToPrint extends Component<IProps> {
  render = () => {
    const {
      isPrintable,
      ref,
      username,
      warehouse,
      jobOrderCode,
      jobOrderQRCode,
      jobOrderDate,
      recipeDetailFormValue,
      packagingDetail,
      item,
      uom,
      dedicatedLocation,
      qtyUomBase,
      baseUom,
      qtyUomConversion,
      uomConversion,
      resultQty,
      additionalInfo,
      status
    } = this.props

    const StyledBox = styled(Box)({
      display: 'none',
      '@media print': {
        display: isPrintable ? 'block' : 'none',
        padding: '1.5rem'
      }
    })

    return (
      <StyledBox ref={ref}>
        <Grid container spacing={2} sx={{ mb: 5 }}>
          <Grid item xs={5}>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>JO Number</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{jobOrderCode || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>JO Date</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>
                  {jobOrderDate ? dayjs(jobOrderDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Item Code</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{item?.productCode || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Item Name</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{item?.productName || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>UOM</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{uom?.unitOfMeasureName || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Warehouse</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{warehouse || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Dedicated Loc</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{dedicatedLocation?.warehouseTypeName || '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Additional Note</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{additionalInfo || '-'}</Typography>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={5}>
            <Grid container sx={{ mb: 1, display: 'flex', alignItems: 'center' }}>
              <Grid item xs={6}>
                <Typography>Expected Qty</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{`${qtyUomBase == null ? '-' : format(qtyUomBase as number)} ${
                  baseUom || ''
                }`}</Typography>
                <Typography fontWeight='bold'>OR</Typography>
                <Typography fontWeight='bold'>{`${
                  qtyUomConversion == null ? '-' : format(qtyUomConversion as number)
                } ${uomConversion || ''}`}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Result</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>
                  {resultQty ? `${resultQty || '-'} ${uomConversion || ''}` : '-'}
                </Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Status</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{status ? formatSentence(status) : '-'}</Typography>
              </Grid>
            </Grid>
            <Grid container sx={{ mb: 1 }}>
              <Grid item xs={6}>
                <Typography>Yield</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography fontWeight='bold'>{`${item?.yield ?? '-'} ${baseUom || ''}`}</Typography>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={2}>
            <Box sx={{ px: 5, mb: 5, textAlign: 'center' }}>
              <Image
                src={`data:image/png;base64, ${jobOrderQRCode}`}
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
                <StyledTableCell>Material</StyledTableCell>
                <StyledTableCell>Material Description</StyledTableCell>
                <StyledTableCell align='center'>Req Qty</StyledTableCell>
                <StyledTableCell align='center'>Actual Qty</StyledTableCell>
                <StyledTableCell align='center'>UOM</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <>
                {recipeDetailFormValue?.map((product: any, index: number) => (
                  <>
                    <TableRow key={`material-print-${index}`}>
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
                      <TableCell align='center'></TableCell>
                      <TableCell align='center'>{product.uOM}</TableCell>
                    </TableRow>
                    {product.substitute.map((item: any, index: number) => (
                      <TableRow key={`substitute-${index}`}>
                        <TableCell>{`${index + 1}. ${item.productCode}`}</TableCell>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell align='center'>{format(item.reqQty as number)}</TableCell>
                        <TableCell align='center'></TableCell>
                        <TableCell align='center'>{item.uOM}</TableCell>
                      </TableRow>
                    ))}
                  </>
                ))}
                {packagingDetail.map((product: any, index: number) => (
                  <>
                    <TableRow key={`material-${index}`}>
                      <TableCell>{product.productCode}</TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell align='center'>{format(product.reqQty as number)}</TableCell>
                      <TableCell align='center'></TableCell>
                      <TableCell align='center'>{product.uOM}</TableCell>
                    </TableRow>
                    {product.substitute.map((item: any, index: number) => (
                      <TableRow key={`substitute-${index}`}>
                        <TableCell>{`${index + 1}. ${item.productCode}`}</TableCell>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell align='center'>{format(item.reqQty as number)}</TableCell>
                        <TableCell align='center'></TableCell>
                        <TableCell align='center'>{item.uOM}</TableCell>
                      </TableRow>
                    ))}
                  </>
                ))}
              </>
            </TableBody>
          </Table>
        </TableContainer>
        <Typography sx={{ mt: 5 }}>Extra</Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableCell>Material</StyledTableCell>
                <StyledTableCell>Material Description</StyledTableCell>
                <StyledTableCell align='center'>Request Qty</StyledTableCell>
                <StyledTableCell align='center'>Actual Qty</StyledTableCell>
                <StyledTableCell align='center'>UOM</StyledTableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from(new Array(5)).map(() => (
                <TableRow>
                  <TableCell colSpan={5}>&nbsp;</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Stack spacing={2} sx={{ mt: 2 }}>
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
}

export default ComponentToPrint
