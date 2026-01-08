/* React Imports */
import React, { useMemo, useState } from 'react'

/* MUI Imports */
import { Card, CardHeader, CardContent, Box, Tabs, Tab, Button, Typography, Breadcrumbs, Stack } from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { GeneratedForecastTableSection, AnalyzedForecastTableSection, HomePageChartCard } from 'src/components'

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

const DemandPlannerHomePage: React.FC = () => {
  /* States */
  const [activeHistoryTabIndex, setActiveHistoryTabIndex] = useState(0)

  /* Render Functions */
  const RenderMain = useMemo(() => {
    return (
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader
            title='Demand Planner'
            action={
              <Stack direction='row' spacing={3}>
                <Link href='/wms/demand-planner/generate-forecast' passHref>
                  <Button variant='contained'>Create New Generate Forecast</Button>
                </Link>
                <Link href='/wms/demand-planner/analyze-forecast' passHref>
                  <Button variant='outlined'>Analyze Forecast</Button>
                </Link>
              </Stack>
            }
          />
        </Card>
        <HomePageChartCard />
        <Card>
          <CardHeader title='FORECAST HISTORY' titleTypographyProps={{ color: '#64748B' }} sx={{ paddingBottom: 0 }} />
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={activeHistoryTabIndex} onChange={(_, newValue) => setActiveHistoryTabIndex(newValue)}>
              <Tab label='Generated' id='history-1' sx={{ px: 6, py: 7 }} />
              <Tab label='Analyzed' id='history-2' sx={{ px: 6, py: 7 }} />
            </Tabs>
          </Box>
          <CardContent>
            {activeHistoryTabIndex === 0 ? <GeneratedForecastTableSection /> : <AnalyzedForecastTableSection />}
          </CardContent>
        </Card>
      </Stack>
    )
  }, [activeHistoryTabIndex])

  return RenderMain
}

export default DemandPlannerHomePage
