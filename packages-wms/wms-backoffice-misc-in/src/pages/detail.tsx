/* React Imports */
import React, { useRef, useState, useEffect } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  Stack,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Button
} from '@mui/material'

/* Icon Imports */
import { NavigateNext, PrintOutlined } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useReactToPrint } from 'react-to-print'
import { numericFormatter } from 'react-number-format'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { BasketComponentToPrint, Webcam } from 'src/components'
import { useGetDetailMiscIn, useGetDetailPrintMiscIn, useGetImageUrl } from 'src/hooks'

interface IProps {
  miscInId: string
}

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, decimalSeparator: '.', thousandSeparator: ',' })

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-in'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Misc Issue
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-in'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Misc In
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Misc In Detail
  </Typography>
]

const MiscInDetailPage: React.FC<IProps> = props => {
  const { miscInId } = props

  /* Refs */
  const basketComponentRef = useRef(null)

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [imageSrcs, setImageSrcs] = useState<string[]>([])

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const handleBasketPrint = useReactToPrint({
    pageStyle: '@page { size: 5cm 5cm }',
    content: () => basketComponentRef.current,
    onAfterPrint: () => window.focus()
  })

  /* Queries */
  const dataDetailMiscIn = useGetDetailMiscIn({ miscInId })
  const { data: detailMiscIn } = dataDetailMiscIn

  /* Variables */
  const persona = detailMiscIn?.data.persona
  const isWarehouse = persona === 'WAREHOUSE'
  const isMaintainExpiredDate = detailMiscIn?.data.masterWarehouse.isMaintainExpiredDate

  const dataDetailPrintMiscIn = useGetDetailPrintMiscIn({ miscInId: isWarehouse ? miscInId : '' })
  const { data: detailPrintMiscIn } = dataDetailPrintMiscIn

  /* Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (detailMiscIn) {
      ;(async () => {
        try {
          const responses = await Promise.all(
            detailMiscIn.data.miscInDocumentList.map(async document => {
              if (document.documentUrl.startsWith('https://')) {
                return document
              }
              const imageResponse = await getImageUrl(document.documentUrl)
              return {
                documentUrl: imageResponse.data.data.link,
                documentType: document.documentType,
                documentThumbnailUrl: imageResponse.data.data.link
              }
            })
          )
          setImageSrcs(responses.map(response => response.documentUrl))
        } catch (error) {
          // nothing
        }
      })()
    }
  }, [getImageUrl, detailMiscIn])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Misc In Detail'
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        />
        <CardContent
          sx={{
            borderBottomWidth: '1px',
            borderBottomStyle: 'solid',
            borderBottomColor: 'divider',
            marginBottom: '20px'
          }}
        >
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 6 }}>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>MI Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailMiscIn?.data.mistInNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailMiscIn?.data.createdDate ? dayjs(detailMiscIn.data.createdDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailMiscIn?.data.masterWarehouse.masterWarehouseName ?? '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <Typography>Misc In Data</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label='Item Code' value={detailMiscIn?.data.itemCode || ''} disabled fullWidth />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label='Item Name' value={detailMiscIn?.data.itemName || ''} disabled fullWidth />
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid container>
                <Grid item xs>
                  <TextField
                    disabled
                    fullWidth
                    label='Misc In Qty'
                    value={detailMiscIn?.data.qty == null ? '' : format(detailMiscIn.data.qty)}
                    InputProps={{
                      sx: {
                        borderTopRightRadius: 0,
                        borderBottomRightRadius: 0
                      }
                    }}
                  />
                </Grid>
                <Grid item xs='auto'>
                  <TextField
                    disabled
                    label='UOM'
                    value={detailMiscIn?.data.uOM || ''}
                    InputProps={{
                      sx: {
                        borderTopLeftRadius: 0,
                        borderBottomLeftRadius: 0
                      }
                    }}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                disabled
                fullWidth
                label='Price Unit'
                value={detailMiscIn?.data.price == null ? '' : format(detailMiscIn.data.price)}
                InputProps={
                  detailMiscIn?.data.price == null
                    ? undefined
                    : {
                        startAdornment: <InputAdornment position='start'>Rp</InputAdornment>
                      }
                }
              />
            </Grid>
            {isMaintainExpiredDate ? (
              <Grid item xs={12} md>
                <TextField
                  disabled
                  fullWidth
                  label='Expired Date'
                  value={
                    detailMiscIn?.data.expiredDate ? dayjs(detailMiscIn.data.expiredDate).format('DD MMM YYYY') : ''
                  }
                />
              </Grid>
            ) : null}
            {isWarehouse ? (
              <Grid item xs={12} md>
                <TextField
                  disabled
                  fullWidth
                  label='Basket Qty'
                  value={detailMiscIn?.data.qtyBasket == null ? '' : format(detailMiscIn.data.qtyBasket)}
                />
              </Grid>
            ) : null}
            <Grid item xs={12} md>
              <TextField
                label='Reason'
                value={detailMiscIn?.data.reason ? startCase(detailMiscIn.data.reason.toLowerCase()) : ''}
                disabled
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <Typography>Upload Photo</Typography>
            </Grid>
            <Grid item xs={12}>
              <Webcam imageSrcs={imageSrcs} onCapture={() => {}} onDelete={() => {}} disabled />
            </Grid>
          </Grid>
        </CardContent>
        <CardActions sx={{ justifyContent: 'flex-end' }}>
          <LoadingButton
            size='large'
            variant='contained'
            loading={isNavigatingBack}
            onClick={() => {
              router.back()
              setIsNavigatingBack(true)
            }}
          >
            Back
          </LoadingButton>
          {isWarehouse ? (
            <Button
              size='large'
              variant='outlined'
              startIcon={<PrintOutlined />}
              disabled={!detailPrintMiscIn}
              onClick={handleBasketPrint}
            >
              Print Basket
            </Button>
          ) : null}
        </CardActions>
        <BasketComponentToPrint
          ref={basketComponentRef}
          data={
            detailMiscIn && detailPrintMiscIn
              ? {
                  ...detailPrintMiscIn.data,
                  mistInNumber: detailMiscIn.data.mistInNumber,
                  qtyBasket: detailMiscIn.data.qtyBasket
                }
              : null
          }
        />
      </Card>
    </Stack>
  )
}

export default MiscInDetailPage
