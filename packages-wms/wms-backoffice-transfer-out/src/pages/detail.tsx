/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import { LoadingButton } from '@mui/lab'
import { Card, CardHeader, CardContent, Grid, Box, Typography, Breadcrumbs, Stack, Chip } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import dayjs from 'dayjs'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { formatSentence } from 'src/utils'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'
import { useGetDetailTransferOut } from 'src/hooks'
import { TableOutlet, TableWarehouse } from 'src/components'

/* Type Imports */
import type { IDataDetail } from 'src/types'

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/transfer-out' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Stock Out</Typography>
  </Link>,
  <Link key='3' href='/wms/transfer-out' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Transfer Out</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail Transfer Out
  </Typography>
]

type IProps = {
  transferOutId: string
}

const DetailTransferOut: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Hooks */
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { watch, setValue } = useForm<IDataDetail>()

  /* Queries */
  const dataDetailTransferOut = useGetDetailTransferOut({ transferOutId })
  const { data: detailTransferOut, isSuccess: isGetDetailTransferOutSuccess } = dataDetailTransferOut

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  useEffect(() => {
    if (isGetDetailTransferOutSuccess) {
      const res = detailTransferOut?.data?.data
      setValue('originMasterWarehouse', res.originMasterWarehouse)
      setValue('destinationMasterWarehouse', res.destinationMasterWarehouse)
      setValue('transferRequestStatus', res.transferRequestStatus)
      setValue('deliveryDate', res.deliveryDate)
      setValue('transferRequestCode', res.transferRequestCode)
      setValue('pickListDate', res.pickListDate)
      setValue('notes', res.notes)
      setValue('actualDate', res.actualDate)
      setValue('transferOutCode', res.transferOutCode)
    }
  }, [detailTransferOut, isGetDetailTransferOutSuccess, setValue])

  if (!isGetDetailTransferOutSuccess) return null

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title='Detail Transfer Out' />
        <CardContent>
          <Box>
            <Grid container columnSpacing={2} rowSpacing={4} sx={{ ml: 2, mb: 4 }}>
              <Grid item xs={12} md={3}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TR Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{watch('transferRequestCode') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Origin</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{watch('originMasterWarehouse.masterWarehouseName') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>TO Number</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{watch('transferOutCode') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={3}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Delivery Date</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{dayjs(watch('deliveryDate')).format('DD MMM YYYY') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={5}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Destination</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>{watch('destinationMasterWarehouse.masterWarehouseName') || '-'}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Actual</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  <Typography>
                    {watch('actualDate') ? dayjs(watch('actualDate')).format('DD MMM YYYY') : '-'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box display='flex' gap={2}>
                  <Box minWidth='125px' display='flex' gap={2} justifyContent='space-between'>
                    <Typography color='#4C4E64AD'>Status</Typography>
                    <Typography color='#4C4E64AD'>:</Typography>
                  </Box>
                  {watch('transferRequestStatus') ? (
                    <Chip size='small' label={formatSentence(watch('transferRequestStatus'))} color='primary' />
                  ) : (
                    <Typography>-</Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Typography variant='h6' mb={3}>
                Order Details
              </Typography>
              <Grid item>
                {detailTransferOut.data.data.persona === 'WAREHOUSE' ? (
                  <TableWarehouse transferOutId={transferOutId} />
                ) : (
                  <TableOutlet
                    transferRequestId={
                      isGetDetailTransferOutSuccess ? detailTransferOut.data.data.transferRequestId : ''
                    }
                  />
                )}
              </Grid>
            </Grid>
            <Box display='flex' justifyContent='flex-end' columnGap={4} mt={5}>
              <LoadingButton
                variant='outlined'
                loading={isNavigatingBack}
                onClick={() => {
                  router.back()
                  setIsNavigatingBack(true)
                }}
              >
                Back
              </LoadingButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailTransferOut
