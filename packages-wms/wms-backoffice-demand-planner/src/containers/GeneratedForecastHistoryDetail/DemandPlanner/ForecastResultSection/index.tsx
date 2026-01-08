/* React Imports */
import React, { useState, useMemo, useCallback } from 'react'

/* MUI Imports */
import {
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  Typography,
  Menu,
  MenuItem
} from '@mui/material'

/* Icon Imports */
import { ChevronRight, NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import { getPeriod, getWeeks } from 'src/utils'
import Link from 'next/link'
import dayjs from 'dayjs'

/** Custom Components */
import { CustomChip, GenerateForecastAllView, GenerateForecastBranchView, PeriodBar } from 'src/components'

/* Type Imports */
import type { IProps } from './types'

const ForecastResultSection: React.FC<IProps> = props => {
  const { data, generatedId, isInActivePeriod, refetch } = props

  /* States */
  const [selectedViewMode, setSelectedViewMode] = useState('all')
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null)
  const [weekFilter, setWeekFilter] = useState({
    name: 'All',
    startWeekDate: '',
    endWeekDate: ''
  })

  /* Functions */
  const handleViewModeClick = useCallback((params: { name: string; startWeekDate: string; endWeekDate: string }) => {
    setWeekFilter(params)
    setAnchorEl(null)
  }, [])

  /** Vars */
  const open = !!anchorEl
  const status = data?.data.status ?? ''
  const isReadyToAnalyzed = status === 'READY_TO_ANALYZED'

  const weekSelection = useMemo(() => {
    if (!data?.data.promotionJson.forecast_date) return []

    const period = getPeriod(data.data.promotionJson.forecast_date)
    const weeks = getWeeks({ date: data.data.promotionJson.forecast_date, ...period })

    const result = weeks.reduce(
      (total, week) => {
        if (week.isPassed) return total

        return [
          ...total,
          {
            name: week.name,
            startWeekDate: week.dates[0],
            endWeekDate: week.dates[week.dates.length - 1]
          }
        ]
      },
      [] as Array<{
        name: string
        startWeekDate: string
        endWeekDate: string
      }>
    )

    return [
      {
        name: 'All',
        startWeekDate: '',
        endWeekDate: ''
      },
      ...result
    ]
  }, [data])

  /** Render Functions */
  const breadcrumbs = useMemo(
    () => [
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
        Forecast ID: {data?.data.forecastCode ?? '-'}
      </Typography>
    ],
    [data?.data.forecastCode]
  )

  return (
    <Stack spacing={5}>
      <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
        {breadcrumbs}
      </Breadcrumbs>
      <Card>
        <CardContent
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: 1,
            borderColor: 'divider'
          }}
        >
          <Typography variant='h6'>
            Forecast ID: {`${data?.data.forecastCode ?? '-'} `}
            <Typography variant='h6' sx={{ display: 'inline', color: 'rgba(76, 78, 100, 0.38)' }}>
              {data?.data.forecastDate ? `(${dayjs(data.data.forecastDate).format('DD MMMM YYYY - HH:mm:ss')})` : null}
            </Typography>
          </Typography>
          <CustomChip size='small' label={status} />
        </CardContent>
        <PeriodBar forecastDate={data?.data.promotionJson.forecast_date} />
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          <Grid container spacing={3} alignItems='center'>
            <Grid item xs='auto'>
              <Typography>View by: </Typography>
            </Grid>
            <Grid item xs>
              <FormControl>
                <RadioGroup
                  row
                  value={selectedViewMode}
                  onChange={(_, value) => {
                    setSelectedViewMode(value)
                  }}
                >
                  <FormControlLabel value='all' control={<Radio />} label='All' />
                  <FormControlLabel value='branch' control={<Radio />} label='Branch' />
                </RadioGroup>
              </FormControl>
            </Grid>
            {isReadyToAnalyzed ? (
              <Grid item xs='auto'>
                <Typography display='inline-block' sx={{ marginRight: 2 }}>
                  Filter By:
                </Typography>
                <Button variant='outlined' endIcon={<ChevronRight />} onClick={e => setAnchorEl(e.currentTarget)}>
                  {weekFilter.name}
                </Button>
                <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
                  {weekSelection.map(week => (
                    <MenuItem onClick={() => handleViewModeClick(week)}>{week.name}</MenuItem>
                  ))}
                </Menu>
              </Grid>
            ) : null}
          </Grid>
        </CardContent>
        <CardContent sx={{ borderBottom: 1, borderColor: 'divider', mb: 5 }}>
          {selectedViewMode === 'all' ? (
            <GenerateForecastAllView
              data={data}
              refetch={refetch}
              generatedId={generatedId}
              startWeekDate={weekFilter.startWeekDate}
              endWeekDate={weekFilter.endWeekDate}
              isInActivePeriod={isInActivePeriod}
            />
          ) : (
            <GenerateForecastBranchView
              data={data}
              refetch={refetch}
              generatedId={generatedId}
              startWeekDate={weekFilter.startWeekDate}
              endWeekDate={weekFilter.endWeekDate}
              isInActivePeriod={isInActivePeriod}
            />
          )}
        </CardContent>
      </Card>
    </Stack>
  )
}

export default ForecastResultSection
