/* React Imports */
import React, { useEffect } from 'react'

/* MUI Imports */
import { Breadcrumbs, Card, CardContent, CardHeader, Stack, Typography } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import Image from 'next/image'
import { numericFormatter } from 'react-number-format'
import { useGetPercentageProcess } from 'src/hooks'
import { BorderLinearProgress, CustomChip } from 'src/components'

/* Type Imports */
import type { IProps } from './types'

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 0, thousandSeparator: ',' })

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Home
    </Typography>
  </Link>,
  <Link key='2' href='/wms/demand-planner' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Demand Planner
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='600'>
    Generate New Forecast
  </Typography>
]

const LoadingSection: React.FC<IProps> = props => {
  const { data, generatedId, refetch } = props

  /* Variables */
  const status = data?.data.status
  const isInQueue = !!(data?.data.taskStatus === 'QUEUED')
  const message = isInQueue
    ? 'Your transaction is currently in line for processing, Please wait..'
    : 'Forecasting in Progress..'

  /* Queries */
  const getPercentageProces = useGetPercentageProcess({ id: generatedId, isInQueue })
  const { data: resPercentage } = getPercentageProces

  /* Effects */
  useEffect(() => {
    if ((resPercentage?.percentage || 0) >= 100) {
      refetch()
    }
  }, [refetch, resPercentage?.percentage])

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardHeader
          title={`Forecast ID: ${data?.data.forecastCode || '-'}`}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
          action={status ? <CustomChip size='small' label={status} /> : undefined}
        />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 15 }}>
          <Stack spacing={2} alignItems='center'>
            <Image
              src={isInQueue ? '/images/pages/wms/queue.svg' : '/images/pages/wms/innovation-pana.svg'}
              alt={isInQueue ? 'forecasting_in_queue_image' : 'forecasting_in_progress_image'}
              width={250}
              height={250}
            />
            <Stack direction='row' minWidth={400} justifyContent='space-between'>
              <Typography color={isInQueue ? undefined : 'primary'} sx={{ fontWeight: isInQueue ? 500 : undefined }}>
                {message}
              </Typography>
              {isInQueue ? null : <Typography color='primary'>{format(resPercentage?.percentage ?? 0)}%</Typography>}
            </Stack>
            {isInQueue ? null : (
              <BorderLinearProgress variant='determinate' value={resPercentage?.percentage ?? 0} sx={{ width: 400 }} />
            )}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}

export default LoadingSection
