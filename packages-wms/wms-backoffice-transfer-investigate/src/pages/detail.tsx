/* React Imports */
import React, { useState } from 'react'

/* MUI Imports */
import { Breadcrumbs, Typography, Stack, Card, CardHeader, CardContent, Box, Grid } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import { LoadingButton } from '@mui/lab'
import { useGetDetailView } from 'src/hooks'
import { DataDisplayView } from 'src/components'
import formatSentence from 'src/helpers/formatSentence'

/* NEXT Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'

/* Type Imports */

type IProps = {
  transferInvestigateId: string
}

const DetailPage: React.FC<IProps> = props => {
  /* Params */
  const { transferInvestigateId } = props

  /* Hooks */
  const router = useRouter()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)

  /* Queries */
  const { data: dataDetail } = useGetDetailView({ transferInvestigateId })

  /* Functions */

  /* Render Functions */
  const breadcrumbs = [
    <Link passHref href='/' color='error'>
      <Typography key='1' sx={{ cursor: 'pointer' }}>
        Home
      </Typography>
    </Link>,
    <Link passHref href='/wms/investigate-transfer'>
      <Typography key='2' sx={{ cursor: 'pointer' }}>
        Stock In
      </Typography>
    </Link>,
    <Link passHref href='/wms/investigate-transfer'>
      <Typography key='3' sx={{ cursor: 'pointer' }}>
        Transfer Investigate
      </Typography>
    </Link>,
    <Typography key='4' fontWeight='600'>
      {`Transfer Investigate: ${dataDetail?.transferInvestigateCode || '-'}`}
    </Typography>
  ]

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader title={`Transfer Investigate: ${dataDetail?.transferInvestigateCode || '-'}`} />
        <CardContent>
          <Grid container columnSpacing={2} rowSpacing={4} sx={{ mb: 7 }}>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TV Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataDetail?.transferInvestigateCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TR Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataDetail?.transferRequestCode || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Origin</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataDetail?.origin}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>TO Number</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                {dataDetail?.transferOutCode || '-'}
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Unreceive</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataDetail?.unreceived}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box display='flex' gap={2}>
                <Box minWidth='120px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Destination</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{dataDetail?.destination || '-'}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={8}>
              <Box display='flex' gap={2}>
                <Box minWidth='150px' display='flex' gap={2} justifyContent='space-between'>
                  <Typography color='#4C4E64AD'>Status</Typography>
                  <Typography color='#4C4E64AD'>:</Typography>
                </Box>
                <Typography>{formatSentence(dataDetail?.status || '') || '-'}</Typography>
              </Box>
            </Grid>
          </Grid>
          <Grid item>
            <Typography variant='body1' fontWeight='600' mb={3}>{`Investigate Item`}</Typography>
            {dataDetail?.investigated && dataDetail?.investigated.length > 0 ? (
              <DataDisplayView data={dataDetail?.investigated || []} />
            ) : (
              <Box
                sx={{
                  border: '2px solid rgba(76, 78, 100, 0.22)',
                  borderRadius: '10px',
                  p: 5,
                  mb: 6,
                  textAlign: 'center'
                }}
              >
                <Typography fontStyle='italic'>No Data Available Here</Typography>
              </Box>
            )}
          </Grid>
          <Grid item mt={5}>
            <Typography variant='body1' fontWeight='600' mb={3}>{`Reaccept Item`}</Typography>
            {dataDetail?.reaccepted && dataDetail?.reaccepted.length > 0 ? (
              <DataDisplayView data={dataDetail?.reaccepted || []} />
            ) : (
              <Box
                sx={{
                  border: '2px solid rgba(76, 78, 100, 0.22)',
                  borderRadius: '10px',
                  p: 5,
                  mb: 6,
                  textAlign: 'center'
                }}
              >
                <Typography fontStyle='italic'>No Data Available Here</Typography>
              </Box>
            )}
          </Grid>
          <Grid display='flex' justifyContent='flex-end' gap={3} sx={{ mt: 5 }}>
            <Grid item>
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
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default DetailPage
