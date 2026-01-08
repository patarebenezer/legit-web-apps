/** React Imports */
import React, { useState, useCallback, useRef, useMemo } from 'react'

/** Mui Imports */
import { styled } from '@mui/material/styles'
import { ArrowForwardIos, PrintOutlined } from '@mui/icons-material'
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion'
import MuiAccordionSummary, { AccordionSummaryProps } from '@mui/material/AccordionSummary'
import MuiAccordionDetails from '@mui/material/AccordionDetails'
import { Typography, Grid, Box } from '@mui/material'
import { LoadingButton } from '@mui/lab'

/** Third Party Imports */
import MaterialReactTable from 'material-react-table'
import dayjs from 'dayjs'
import { useReactToPrint } from 'react-to-print'

/** Custom Imports */
import columns from './columns'
import { ImagePreviewDialog, KoliToPrint } from 'src/components'
import { useGetDataPrint } from 'src/hooks'
import { debounce } from 'lodash'

/** Types Imports */
import { IFormattedAccordion, TDataPrint } from 'src/types'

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
  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, .05)' : 'rgba(255, 255, 255, 0.03)',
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
  data: IFormattedAccordion
}

const AccordionInformation = (props: IProps) => {
  /** Params */
  const { data } = props

  /** States */
  const [isPreviewImageDialogOpen, setIsPreviewImageDialogOpen] = useState(false)
  const [selectedImageSrc, setSelectedImageSrc] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)
  const [dataPrintSticker, setDataPrintSticker] = useState<TDataPrint | null>(null)
  const paletComponentRef = useRef(null)

  /** Mutations */
  const { mutateAsync: mutationPrint } = useGetDataPrint()

  /** Functions */
  const debouncedFn = useMemo(() => debounce(fn => fn(), 100), [])

  const handlePaletPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => paletComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  const onPrint = useCallback(() => {
    const payload = {
      salesOrderReturnInventoryId: data.salesOrderReturnInventoryId || ''
    }
    mutationPrint(
      { ...payload },
      {
        onSuccess(data) {
          const resData: TDataPrint = data.data.data
          setDataPrintSticker(resData)
          if (data) {
            debouncedFn(() => {
              handlePaletPrint()
            })
          }
        }
      }
    )
  }, [data.salesOrderReturnInventoryId, debouncedFn, handlePaletPrint, mutationPrint])

  return (
    <React.Fragment>
      <Accordion expanded={isExpanded} onChange={(_, newValue) => setIsExpanded(newValue)}>
        <AccordionSummary aria-controls='panel1d-content' id='panel1d-header'>
          <Grid item xs={12} md={4} ml={5}>
            <Box display='flex' gap={2}>
              <Box width='250px' display='flex' gap={2} justifyContent='space-between'>
                <Typography color='#4C4E64AD'>{dayjs(data.date).format('DD MMMM YYYY - H:mm')}</Typography>
              </Box>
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
            <Grid container spacing={6} mb={3}>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box width='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Qty Basket</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{data.qtyBasket || '-'}</Typography>
                </Box>
              </Grid>
            </Grid>
            <MaterialReactTable
              columns={columns(setSelectedImageSrc, setIsPreviewImageDialogOpen)}
              data={data?.salesOrderReturnInventoryReturnList ?? []}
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
            <Grid item xs={12} md={12} mt={3}>
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                onClick={onPrint}
                startIcon={<PrintOutlined />}
              >
                Print QR CODE
              </LoadingButton>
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
      <KoliToPrint ref={paletComponentRef} data={dataPrintSticker} />
    </React.Fragment>
  )
}

export default AccordionInformation
