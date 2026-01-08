/** React Imports */
import React, { useState, useCallback, useRef, useMemo } from 'react'

/** Mui Imports */
import { styled } from '@mui/material/styles'
import { ArrowForwardIos, PrintOutlined } from '@mui/icons-material'
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion'
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary'
import MuiAccordionDetails from '@mui/material/AccordionDetails'
import { Typography, Grid, Box, Divider } from '@mui/material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imports */
import MaterialReactTable from 'material-react-table'
import dayjs from 'dayjs'
import { useReactToPrint } from 'react-to-print'
import debounce from 'lodash/debounce'

/** Custom Imports */
import columns from './columns'
import { ImagePreviewDialog, ComponentGrSlipPrint, KoliToPrint } from 'src/components'
import { useGetGrSlip, useMutationPrintKoli } from 'src/hooks'

/** Types Imports */
import { IDetailSubmitted, IListProductSubmitted, TApiPrintKolipResponse } from 'src/types'

const Accordion = styled((props: AccordionProps) => <MuiAccordion disableGutters elevation={0} square {...props} />)(
  ({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    '&:not(:last-child)': {
      borderBottom: 0
    },
    '&:before': {
      display: 'none'
    }
  })
)

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary expandIcon={<ArrowForwardIos sx={{ fontSize: '0.9rem' }} />} {...props} />
))(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, .05)' : 'rgba(0, 0, 0, .03)',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)'
  },
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1)
  }
}))

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: '1px solid rgba(0, 0, 0, .125)'
}))

interface IProps {
  persona?: string
  data: IDetailSubmitted
}

const AccordionInformation = (props: IProps) => {
  /** Params */
  const { data, persona } = props

  /** Hooks */
  const componentRef = useRef(null)
  const printGrSlip = useRef<HTMLButtonElement>(null)
  const paletComponentRef = useRef(null)

  /** States */
  const [isPreviewImageDialogOpen, setIsPreviewImageDialogOpen] = useState(false)
  const [selectedImageSrc, setSelectedImageSrc] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<IListProductSubmitted | null>(null)
  const [dataPrintSticker, setDataPrintSticker] = useState<TApiPrintKolipResponse>()

  /** Queries */
  const dataPrintGrSlip = useGetGrSlip({ goodsReceivePurchaseOrderId: data.goodsReceivePurchaseOrderId })
  const { data: printResGrSlip } = dataPrintGrSlip

  /** Mutations */
  const { mutateAsync: mutationPrintKoli } = useMutationPrintKoli()

  /** Vars */
  const isWarehouseAccount = persona === 'WAREHOUSE'

  /** Functions */
  const debouncedFn = useMemo(() => debounce(fn => fn(), 100), [])

  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const onPrint = useCallback(
    (product: IListProductSubmitted) => {
      setSelectedProduct(product)
      mutationPrintKoli(
        { goodsReceivePurchaseOrderProductId: product.goodsReceivePurchaseOrderProductId },
        {
          onSuccess(data) {
            const resData: TApiPrintKolipResponse = data.data
            setDataPrintSticker(resData)
            if (data) {
              debouncedFn(() => {
                handlePaletPrint()
              })
            }
          }
        }
      )
    },
    [debouncedFn, handlePaletPrint, mutationPrintKoli]
  )

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onAfterPrint: () => window.focus()
  })

  return (
    <React.Fragment>
      <Accordion expanded={isExpanded} onChange={(_, newValue) => setIsExpanded(newValue)}>
        <AccordionSummary aria-controls='panel1d-content' id='panel1d-header'>
          <Grid item xs={12} md={4} ml={5}>
            <Box display='flex' gap={2}>
              <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>Gr Number</Typography>
                <Typography color='#4C4E64AD'>:</Typography>
              </Box>
              <Typography>{data.goodsReceiveCode || '-'}</Typography>
            </Box>
          </Grid>
        </AccordionSummary>
        <AccordionDetails>
          <Box
            sx={{
              border: '2px solid rgba(76, 78, 100, 0.22)',
              borderRadius: '10px',
              p: 5,
              my: 6
            }}
          >
            <Grid container spacing={6}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Receive Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dayjs(data.receivedDate).format('DD MMM YYYY') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Delivery Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dayjs(data.deliveryDate).format('DD MMM YYYY') || '-'}</Typography>
                </Box>
              </Grid>
            </Grid>
            <Divider />
            <Typography variant='h6' my={5}>
              Receive List
            </Typography>
            <MaterialReactTable
              columns={columns(onPrint, setSelectedImageSrc, setIsPreviewImageDialogOpen)}
              data={data?.products ?? []}
              initialState={{
                columnVisibility: {
                  action: isWarehouseAccount,
                  qtyBucket: isWarehouseAccount,
                  expiredDate: data?.isMaintainExpiredDate
                }
              }}
              rowNumberMode='static'
              manualFiltering
              enablePagination={false}
              enableTopToolbar={false}
              enableSorting={false}
              enableColumnActions={false}
              enableBottomToolbar={false}
              manualSorting
              enableStickyHeader
              enableStickyFooter
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF',
                  cursor: 'pointer'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
            <Grid item xs={12} md={5}>
              <Box display='flex' sx={{ justifyContent: 'flex-end' }} mt={3}>
                <LoadingButton
                  variant='contained'
                  ref={printGrSlip}
                  onClick={handlePrint}
                  startIcon={<PrintOutlined />}
                >
                  Print GR SLIP
                </LoadingButton>
              </Box>
            </Grid>
          </Box>
        </AccordionDetails>
      </Accordion>
      <ImagePreviewDialog
        open={isPreviewImageDialogOpen}
        onClose={() => setIsPreviewImageDialogOpen(false)}
        selectedImageSrc={selectedImageSrc}
        onExited={() => setSelectedImageSrc('')}
      />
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
      <KoliToPrint
        ref={paletComponentRef}
        data={selectedProduct}
        bucketCode={dataPrintSticker?.data.bucketCode || '-'}
        grDate={dataPrintSticker?.data.grDate || ''}
        expiredDate={dataPrintSticker?.data.expiredDate || ''}
        goodsReceiveCode={dataPrintSticker?.data.goodsReceiveCode || '-'}
        qrCode={dataPrintSticker?.data.qrCode || '-'}
        purchaseOrderCode={dataPrintSticker?.data.purchaseOrderCode || '-'}
      />
    </React.Fragment>
  )
}

export default AccordionInformation
