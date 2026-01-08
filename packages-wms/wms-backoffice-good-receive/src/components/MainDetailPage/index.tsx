/* React Imports */
import React, { useContext, useState, useEffect, useRef } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Box,
  Typography,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  styled,
  tableCellClasses,
  Chip,
  Tooltip,
  CardActions,
  Button
} from '@mui/material'

/* Icon Imports */
import { ContentPasteGoOutlined, EditOutlined, PrintOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'
import { useRouter } from 'next/router'
import { NumericFormat } from 'react-number-format'
import { LoadingButton } from '@mui/lab'
import { useGetDetailGoodsReceive, useProductContext, useGetGrSlip } from 'src/hooks'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useReactToPrint } from 'react-to-print'
import { ComponentGrSlipPrint } from 'src/components'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const MainDetailPage: React.FC = () => {
  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const { purchaseOrderId, setSelectedProduct, setPurchaseOrderCode, setGoodsReceiveCode, setPurchaseOrderStatus } =
    useProductContext()
  const componentRef = useRef(null)
  const printGrSlip = useRef<HTMLButtonElement>(null)

  /* Queries */
  const dataDetailGoodsReceive = useGetDetailGoodsReceive({ purchaseOrderId })
  const { data: detailGoodsReceive, isSuccess: isSuccessGetGoodsReceiveDetail } = dataDetailGoodsReceive

  const dataPrintGrSlip = useGetGrSlip({ purchaseOrderId })
  const { data: printResGrSlip } = dataPrintGrSlip

  /* Effects */
  useEffect(() => {
    if (isSuccessGetGoodsReceiveDetail) {
      setPurchaseOrderCode(detailGoodsReceive.data.purchaseOrderCode || '')
      setGoodsReceiveCode(detailGoodsReceive.data.goodsReceiveCode || '')
      setPurchaseOrderStatus(detailGoodsReceive.data.purchaseOrderStatus)
    }
  }, [
    setPurchaseOrderCode,
    setGoodsReceiveCode,
    setPurchaseOrderStatus,
    detailGoodsReceive,
    isSuccessGetGoodsReceiveDetail
  ])

  /* Variables */
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  const isGoodsReceiveClosed = detailGoodsReceive?.data.purchaseOrderStatus === 'CLOSED'

  /* Funtions */
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  return (
    <Card>
      <CardHeader title='Goods Receive Detail' />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>PO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailGoodsReceive?.data.purchaseOrderCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Destination</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailGoodsReceive?.data.originMasterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Status</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              {detailGoodsReceive ? (
                <Chip
                  size='small'
                  color='primary'
                  label={startCase(detailGoodsReceive.data.purchaseOrderStatus.toLowerCase())}
                />
              ) : (
                <Typography color='#4C4E64AD'>-</Typography>
              )}
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>GR Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailGoodsReceive?.data.goodsReceiveCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Supplier</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailGoodsReceive?.data.supplierName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Delivery Date</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailGoodsReceive ? dayjs(detailGoodsReceive.data.deliveryDate).format('DD MMM YYYY') : '-'}
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Grid item xs={12} marginTop={4}>
          <Typography variant='h6' mb={3}>
            Product List
          </Typography>
          {isSuccessGetGoodsReceiveDetail ? (
            <TableContainer component={Paper}>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell align='center'>Action</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 200 }}>Item Name</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 150 }}>UOM</StyledTableCell>
                    <StyledTableCell align='center'>PO</StyledTableCell>
                    <StyledTableCell align='center' sx={{ minWidth: 200 }}>
                      Quantity Receiving
                    </StyledTableCell>
                    <StyledTableCell align='center'>Outstanding</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {detailGoodsReceive.data.products.map(product => (
                    <TableRow>
                      <TableCell>
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                          {canManage && !isGoodsReceiveClosed ? (
                            product.qtyOutstanding < product.qtyPurchaseOrder ? (
                              <Tooltip title='Details'>
                                <IconButton onClick={() => setSelectedProduct(product)}>
                                  <EditOutlined />
                                </IconButton>
                              </Tooltip>
                            ) : (
                              <Tooltip title='Process'>
                                <IconButton onClick={() => setSelectedProduct(product)}>
                                  <ContentPasteGoOutlined />
                                </IconButton>
                              </Tooltip>
                            )
                          ) : (
                            <Tooltip title='Details'>
                              <IconButton onClick={() => setSelectedProduct(product)}>
                                <RemoveRedEyeOutlined />
                              </IconButton>
                            </Tooltip>
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>{product.productName}</TableCell>
                      <TableCell>{product.unitOfMeasure}</TableCell>
                      <TableCell align='center'>
                        <NumericFormat
                          value={product.qtyPurchaseOrder ?? 0}
                          thousandSeparator=','
                          decimalScale={2}
                          displayType='text'
                          renderText={formattedValue => <>{formattedValue}</>}
                        />
                      </TableCell>
                      <TableCell align='center'>
                        <NumericFormat
                          value={product.qtyReceived ?? 0}
                          thousandSeparator=','
                          decimalScale={2}
                          displayType='text'
                          renderText={formattedValue => <>{formattedValue}</>}
                        />
                      </TableCell>
                      <TableCell align='center'>
                        <NumericFormat
                          value={product.qtyOutstanding ?? 0}
                          thousandSeparator=','
                          decimalScale={2}
                          displayType='text'
                          renderText={formattedValue => <>{formattedValue}</>}
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : null}
        </Grid>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <LoadingButton
          size='large'
          variant='outlined'
          loading={isNavigatingBack}
          onClick={() => {
            router.back()
            setIsNavigatingBack(true)
          }}
        >
          Back
        </LoadingButton>
        <Button size='large' variant='contained' ref={printGrSlip} onClick={handlePrint} startIcon={<PrintOutlined />}>
          Print GR Slip
        </Button>
      </CardActions>
      <ComponentGrSlipPrint
        ref={componentRef}
        goodsReceiveCode={printResGrSlip?.data.goodsReceiveCode || ''}
        originMasterWarehouseName={printResGrSlip?.data.originMasterWarehouseName || ''}
        printBy={printResGrSlip?.data.printBy || ''}
        printDate={printResGrSlip?.data.printDate || ''}
        products={printResGrSlip?.data.products || []}
        purchaseOrderCode={printResGrSlip?.data.purchaseOrderCode || ''}
        purchaseOrderStatus={printResGrSlip?.data.purchaseOrderStatus || ''}
        supplierName={printResGrSlip?.data.supplierName || ''}
        transactionDate={printResGrSlip?.data.transactionDate || ''}
        version={printResGrSlip?.data.version || ''}
        notes={printResGrSlip?.data.notes || ''}
        purchaseOrderId={printResGrSlip?.data.purchaseOrderId || ''}
      />
    </Card>
  )
}

export default MainDetailPage
