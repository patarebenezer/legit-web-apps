/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Typography, Breadcrumbs, Stack } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { HomePageChartCard, MarketingGeneratedForecastTableSection } from 'src/components'

const breadcrumbs = [
  <Link key='1' href='/' passHref>
    <Typography component='a' sx={{ cursor: 'pointer', textDecoration: 'none' }}>
      Home
    </Typography>
  </Link>,
  <Typography key='2' fontWeight='600'>
    Demand Planner
  </Typography>
]

const MarketingHomePage: React.FC = () => {
  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Demand Planner' />
        </Card>
        <HomePageChartCard />
        <Card>
          <CardHeader title='REQUEST NEW FORECAST' titleTypographyProps={{ color: '#64748B' }} />
          <CardContent>
            <MarketingGeneratedForecastTableSection />
          </CardContent>
        </Card>
      </Stack>
    )
  }, [])

  return RenderMain
}

export default MarketingHomePage
