/* React Imports */
import React, { useState, useEffect } from 'react'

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
  InputAdornment
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'
import { Webcam } from 'src/components'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { numericFormatter } from 'react-number-format'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useGetDetailMiscOut, useGetImageUrl } from 'src/hooks'

interface IProps {
  miscOutId: string
}

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, decimalSeparator: '.', thousandSeparator: ',' })

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-out'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Misc Issue
    </Typography>
  </Link>,
  <Link passHref href='/wms/misc-out'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Misc Out
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Misc Out Detail
  </Typography>
]

const MiscOutDetailPage: React.FC<IProps> = props => {
  const { miscOutId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [imageSrcs, setImageSrcs] = useState<string[]>([])

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()

  /* Queries */
  const dataDetailMiscOut = useGetDetailMiscOut({ miscOutId })
  const { data: detailMiscOut } = dataDetailMiscOut

  /* Mutations */
  const { mutateAsync: getImageUrl } = useGetImageUrl()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (detailMiscOut) {
      ;(async () => {
        try {
          const responses = await Promise.all(
            detailMiscOut.data.miscOutDocumentList.map(async document => {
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
  }, [getImageUrl, detailMiscOut])

  /* Variables */
  const isMaintainExpiredDate = detailMiscOut?.data.masterWarehouse.isMaintainExpiredDate

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title='Misc Out Detail'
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
                <Typography>{detailMiscOut?.data.mistOutNumber || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Created Date</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>
                  {detailMiscOut?.data.createdDate ? dayjs(detailMiscOut.data.createdDate).format('DD MMM YYYY') : '-'}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box display='flex' gap={2}>
                <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between' alignItems='center'>
                  <Typography color='#4C4E64AD'>Warehouse</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{detailMiscOut?.data.masterWarehouse.masterWarehouseName ?? '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <Typography>Misc Out Data</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label='Item Code' value={detailMiscOut?.data.itemCode || ''} disabled fullWidth />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label='Item Name' value={detailMiscOut?.data.itemName || ''} disabled fullWidth />
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid container>
                <Grid item xs>
                  <TextField
                    disabled
                    fullWidth
                    label='Misc Out Qty'
                    value={detailMiscOut?.data.qty == null ? '' : format(detailMiscOut.data.qty)}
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
                    value={detailMiscOut?.data.uOM || ''}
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
                value={detailMiscOut?.data.price == null ? '' : format(detailMiscOut.data.price)}
                InputProps={
                  detailMiscOut?.data.price == null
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
                    detailMiscOut?.data.expiredDate ? dayjs(detailMiscOut.data.expiredDate).format('DD MMM YYYY') : ''
                  }
                />
              </Grid>
            ) : null}
            <Grid item xs={12} md>
              <TextField
                label='Reason'
                value={detailMiscOut?.data.reason ? startCase(detailMiscOut.data.reason.toLowerCase()) : ''}
                disabled
                fullWidth
              />
            </Grid>
            <Grid item xs={12}>
              <TextField disabled multiline fullWidth rows={4} label='Notes' value={detailMiscOut?.data.notes ?? ''} />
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
        </CardActions>
      </Card>
    </Stack>
  )
}

export default MiscOutDetailPage
