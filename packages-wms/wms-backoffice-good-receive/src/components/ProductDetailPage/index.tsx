/* React Imports */
import React, { useState, useContext, useRef, useEffect } from 'react'

/* MUI Imports */
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Stack,
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  styled,
  tableCellClasses,
  IconButton,
  Button,
  CircularProgress
} from '@mui/material'

/* Icon Imports */
import { Add, ContentPasteOutlined, Edit, PrintOutlined, RemoveRedEye, Undo } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { useRouter } from 'next/router'
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { useReactToPrint } from 'react-to-print'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'
import { NumericFormat, numericFormatter } from 'react-number-format'
import { BasketComponentToPrint, ImagePreviewDialog } from 'src/components'
import { useGetDetailGoodsReceive, useGetDetailSubmittedForm, useGetImageUrl, useProductContext } from 'src/hooks'

/* Type Imports */
import type { IProductList } from 'src/types'

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',' })

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const ProductDetailPage: React.FC = () => {
  /* Refs */
  const basketComponentRef = useRef(null)

  /* States */
  const [isPreviewImageDialogOpen, setIsPreviewImageDialogOpen] = useState(false)
  const [formattedResponse, setFormattedResponse] = useState<IProductList[]>([])
  const [selectedImageSrc, setSelectedImageSrc] = useState('')
  const [selectedGRPOProductId, setSelectedGRPOProductId] = useState('')

  /* Mutations */
  const dataDetailSubmittedForm = useGetDetailSubmittedForm()
  const {
    data: detailSubmittedForm,
    isLoading: isFetchingFormDetail,
    mutateAsync: getDetailSubmittedForm
  } = dataDetailSubmittedForm

  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Hooks */
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const persona = useAppSelector(state => state?.auth?.userData?.persona)

  const {
    purchaseOrderId,
    purchaseOrderCode,
    purchaseOrderStatus,
    goodsReceiveCode,
    selectedProduct,
    setSelectedProduct,
    setGRPOProductId,
    setGoodsReceiveFormPageMode
  } = useProductContext()

  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Queries */
  const dataDetailSubmittedFormData = useGetDetailGoodsReceive({
    purchaseOrderId,
    masterProductId: selectedProduct?.masterProductId
  })
  const {
    data: detailSubmittedFormData,
    isLoading: isLoadingGetDetailSubmittedFormData,
    isSuccess: isSuccessGetDetailSubmittedFormData
  } = dataDetailSubmittedFormData

  /* Functions */
  const onPrintFormDetail = async (gRPOProductId: string) => {
    setSelectedGRPOProductId(gRPOProductId)
    try {
      await getDetailSubmittedForm(gRPOProductId)
      setTimeout(handleBasketPrint, 500)
    } catch (error) {
      // nothing
    } finally {
      setSelectedGRPOProductId('')
    }
  }

  /* Variables */
  const canManage = Boolean(
    ability?.can('MANAGE', '/' + router.pathname.split('/')[1] + '/' + router.pathname.split('/')[2])
  )

  const isWarehouse = persona === 'WAREHOUSE'
  const isGoodsReceiveClosed = purchaseOrderStatus === 'CLOSED'

  /* Effects */
  useEffect(() => {
    if (isSuccessGetDetailSubmittedFormData) {
      const isContainImage = detailSubmittedFormData.data.products?.some(product => product.documents?.length >= 1)
      if (isContainImage) {
        ;(async () => {
          const responses = await Promise.all(
            detailSubmittedFormData.data.products.map(async product => {
              if (product.documents[0].documentUrl.startsWith('https://')) {
                return {
                  documentThumbnailUrl: product.documents[0].documentThumbnailUrl,
                  documentType: product.documents[0].documentType,
                  documentUrl: product.documents[0].documentUrl
                }
              }
              const imageResponse = await getImageUrl(product.documents[0].documentUrl)
              if (!imageResponse) return Promise.reject('Error Getting Files')
              return {
                documentThumbnailUrl: product.documents[0].documentThumbnailUrl,
                documentType: product.documents[0].documentType,
                documentUrl: imageResponse.data.data.link
              }
            })
          )
          setFormattedResponse(
            detailSubmittedFormData.data.products.map(
              (product, index) =>
                ({
                  ...product,
                  documents: [responses[index]]
                }) as IProductList
            )
          )
        })()
      } else {
        setFormattedResponse(detailSubmittedFormData.data.products)
      }
    }
  }, [getImageUrl, detailSubmittedFormData, isSuccessGetDetailSubmittedFormData])

  return (
    <Card>
      <CardHeader title='Good Receive Detail' />
      <CardContent sx={{ borderBottom: '1px solid #4C4E6438', mb: 5 }}>
        <Grid container columnSpacing={2} rowSpacing={4} marginLeft={2}>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>PO Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{purchaseOrderCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>UOM</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.unitOfMeasure || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>GR Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{goodsReceiveCode || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>PO QTY</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                <NumericFormat
                  value={selectedProduct?.qtyPurchaseOrder ?? 0}
                  thousandSeparator=','
                  decimalScale={2}
                  displayType='text'
                  renderText={formattedValue => <>{formattedValue}</>}
                />
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Item Name</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{selectedProduct?.productName || '-'}</Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Outstanding QTY</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>
                <NumericFormat
                  value={selectedProduct?.qtyOutstanding ?? 0}
                  thousandSeparator=','
                  decimalScale={2}
                  displayType='text'
                  renderText={formattedValue => <>{formattedValue}</>}
                />
              </Typography>
            </Box>
          </Grid>
        </Grid>
        <Typography variant='h6' my={3}>
          Receive List
        </Typography>
        <TableContainer component={Paper} sx={{ mb: 5 }}>
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableCell align='center'>No</StyledTableCell>
                <StyledTableCell align='center' width={400}>
                  Action
                </StyledTableCell>
                <StyledTableCell sx={{ minWidth: 400 }}>Photo</StyledTableCell>
                <StyledTableCell align='center'>Receive</StyledTableCell>
                <StyledTableCell sx={{ minWidth: 200 }}>Expired Date</StyledTableCell>
                {isWarehouse ? <StyledTableCell>Basket QTY</StyledTableCell> : null}
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoadingGetDetailSubmittedFormData ? (
                <TableRow>
                  <TableCell colSpan={isWarehouse ? 6 : 5} align='center'>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : formattedResponse?.length ? (
                formattedResponse.map((response, index) => (
                  <TableRow>
                    <TableCell align='center'>{index + 1}</TableCell>
                    <TableCell align='center'>
                      <Stack direction='row'>
                        <IconButton
                          onClick={() => {
                            setGRPOProductId(response.gRPOProductId as string)
                            setGoodsReceiveFormPageMode('edit')
                          }}
                        >
                          {canManage && !isGoodsReceiveClosed ? (
                            <Edit color='primary' />
                          ) : (
                            <RemoveRedEye color='primary' />
                          )}
                        </IconButton>
                        <IconButton
                          onClick={() => {
                            setGRPOProductId(response.gRPOProductId as string)
                            setGoodsReceiveFormPageMode('return')
                          }}
                        >
                          <Undo color='primary' />
                        </IconButton>
                        {isWarehouse ? (
                          <IconButton
                            onClick={() => onPrintFormDetail(response.gRPOProductId as string)}
                            disabled={isFetchingFormDetail}
                          >
                            {selectedGRPOProductId === response.gRPOProductId ? (
                              <CircularProgress size={24} />
                            ) : (
                              <PrintOutlined color={isFetchingFormDetail ? 'secondary' : 'primary'} />
                            )}
                          </IconButton>
                        ) : null}
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <img
                        src={response.documents?.[0].documentUrl}
                        alt={`photo-${index + 1}`}
                        style={{
                          cursor: response.documents?.[0].documentUrl ? 'pointer' : 'default',
                          width: 50,
                          height: 50,
                          objectFit: 'cover',
                          objectPosition: 'center',
                          borderRadius: response.documents?.[0].documentUrl ? 10 : undefined
                        }}
                        onClick={
                          response.documents?.[0].documentUrl
                            ? () => {
                                setSelectedImageSrc(response.documents?.[0].documentUrl)
                                setIsPreviewImageDialogOpen(true)
                              }
                            : undefined
                        }
                      />
                    </TableCell>
                    <TableCell align='center'>{format(response.qtyReceived ?? '-')}</TableCell>
                    <TableCell>
                      {response.expiredDate ? dayjs(response.expiredDate).format('DD MMM YYYY') : '-'}
                    </TableCell>
                    {isWarehouse ? <TableCell>{format(response.qtyBucket ?? '-')}</TableCell> : null}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>
                    <Stack alignItems='center'>
                      <ContentPasteOutlined />
                      <Typography>No Data</Typography>
                    </Stack>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {canManage && !isGoodsReceiveClosed ? (
          <Button
            size='large'
            variant='outlined'
            startIcon={<Add />}
            disabled={selectedProduct?.qtyOutstanding === 0}
            fullWidth
            onClick={() => setGoodsReceiveFormPageMode('add')}
          >
            Add Receive Data
          </Button>
        ) : null}
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button size='large' variant='outlined' onClick={() => setSelectedProduct(null)}>
          Back
        </Button>
      </CardActions>
      <ImagePreviewDialog
        open={isPreviewImageDialogOpen}
        onClose={() => setIsPreviewImageDialogOpen(false)}
        selectedImageSrc={selectedImageSrc}
        onExited={() => setSelectedImageSrc('')}
      />
      <BasketComponentToPrint ref={basketComponentRef} data={detailSubmittedForm?.data} />
    </Card>
  )
}

export default ProductDetailPage
