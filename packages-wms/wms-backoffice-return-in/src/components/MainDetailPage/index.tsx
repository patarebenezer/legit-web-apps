/* React Imports */
import React, { useContext, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  Stack,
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
  Tooltip
} from '@mui/material'

/* Icon Imports */
import { ContentPasteGoOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { formatNumber } from 'src/utils'
import { LoadingButton } from '@mui/lab'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { useGetDetailReturnIn, useGetProductListReturnIn, useReturnInContext } from 'src/hooks'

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
  const { transferReturnId, setSelectedProduct, setReturnInDetail } = useReturnInContext()

  /* Queries */
  const dataDetailReturnIn = useGetDetailReturnIn({ transferReturnId })
  const { data: detailReturnIn, isSuccess: isDetailReturnInFetchingSuccess } = dataDetailReturnIn

  const dataProductListReturnIn = useGetProductListReturnIn({ transferReturnId })
  const { data: productListReturnIn } = dataProductListReturnIn

  /* Effects */
  useEffect(() => {
    if (isDetailReturnInFetchingSuccess) {
      setReturnInDetail(detailReturnIn)
    }
  }, [setReturnInDetail, isDetailReturnInFetchingSuccess, detailReturnIn])

  /* Variables */
  const isOriginMaintainExpiredDate = !!detailReturnIn?.data.originMasterWarehouse.isMaintainExpiredDate
  const isDestinationMaintainExpiredDate = !!detailReturnIn?.data.destinationMasterWarehouse.isMaintainExpiredDate
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  return (
    <Card>
      <CardHeader
        title='Return In Detail'
        sx={{
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid',
          borderBottomColor: 'divider',
          mb: 5
        }}
      />
      <CardContent>
        <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Return Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailReturnIn?.data.transferReturnCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Origin</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailReturnIn?.data.originMasterWarehouse?.masterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>TO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailReturnIn?.data.transferOutCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Delivery Date</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                {detailReturnIn?.data.deliveryDate
                  ? dayjs(detailReturnIn.data.deliveryDate).format('DD MMM YYYY')
                  : '-'}
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box display='flex' gap={2}>
              <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Destination</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{detailReturnIn?.data.destinationMasterWarehouse?.masterWarehouseName || '-'}</Typography>
            </Box>
          </Grid>
        </Grid>
        <Grid item xs={12} marginTop={4}>
          <Typography variant='h6' mb={3}>
            Order Details
          </Typography>
          {productListReturnIn ? (
            <TableContainer component={Paper}>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell align='center'>No</StyledTableCell>
                    <StyledTableCell align='center'>Action</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 150 }}>Item Code</StyledTableCell>
                    <StyledTableCell sx={{ minWidth: 200 }}>Item Name</StyledTableCell>
                    {isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate ? (
                      <StyledTableCell sx={{ minWidth: 150 }}>Expired Date</StyledTableCell>
                    ) : null}
                    <StyledTableCell>UOM</StyledTableCell>
                    <StyledTableCell align='center'>Return Qty</StyledTableCell>
                    <StyledTableCell align='center'>Receive Qty</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productListReturnIn.data.map((product, index) => (
                    <TableRow>
                      <TableCell align='center'>{index + 1}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                          {canManage ? (
                            product.transferReturnInventoryId ? (
                              <Tooltip title='Details'>
                                <IconButton onClick={() => setSelectedProduct(product)}>
                                  <RemoveRedEyeOutlined />
                                </IconButton>
                              </Tooltip>
                            ) : (
                              <>
                                <Tooltip title='Process'>
                                  <IconButton onClick={() => setSelectedProduct(product)}>
                                    <ContentPasteGoOutlined />
                                  </IconButton>
                                </Tooltip>
                              </>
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
                      <TableCell>{product.productCode || '-'}</TableCell>
                      <TableCell>{product.productName || '-'}</TableCell>
                      {isOriginMaintainExpiredDate && isDestinationMaintainExpiredDate ? (
                        <TableCell>
                          {product.expiredDate && product.expiredDate !== '-'
                            ? dayjs(product.expiredDate).format('DD MMM YYYY')
                            : '-'}
                        </TableCell>
                      ) : null}
                      <TableCell>{product.unitOfMeasure || '-'}</TableCell>
                      <TableCell align='center'>
                        {product.qtyReturn == null ? '-' : formatNumber(product.qtyReturn)}
                      </TableCell>
                      <TableCell align='center'>
                        {product.qtyReceived == null ? '-' : formatNumber(product.qtyReceived)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : null}
        </Grid>
        <Stack direction='row' justifyContent='flex-end' spacing={3} sx={{ mt: 5 }}>
          <LoadingButton
            size='large'
            variant='outlined'
            loading={isNavigatingBack}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            Cancel
          </LoadingButton>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default MainDetailPage
