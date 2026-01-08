/* React Imports */
import React, { useMemo } from 'react'

/* MUI Imports */
import { Box, Grid, Typography } from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { CustomChip } from 'src/components'
import { getPeriod, getWeeks } from 'src/utils'

/* Type Imports */
import type { IProps } from './types'

const PeriodBar: React.FC<IProps> = props => {
  const { forecastDate } = props

  /* Variables */
  const { firstDateOfPeriod, totalWeeksInPeriod } = useMemo(() => {
    return getPeriod(forecastDate)
  }, [forecastDate])

  const weeks = useMemo(() => {
    return getWeeks({
      date: forecastDate,
      firstDateOfPeriod,
      totalWeeksInPeriod
    })
  }, [forecastDate, firstDateOfPeriod, totalWeeksInPeriod])

  return (
    <Box sx={{ backgroundColor: '#F7F7F9', padding: '12px 24px' }}>
      <Grid container spacing={2}>
        <Grid item xs='auto'>
          <Typography>
            {forecastDate ? (
              <>
                Forecast periode <b>{dayjs(firstDateOfPeriod).format('MMMM YYYY')}</b>:
              </>
            ) : (
              <>
                Current periode <b>{dayjs(firstDateOfPeriod).format('MMMM YYYY')}</b>:
              </>
            )}
          </Typography>
        </Grid>
        {weeks.map(week => (
          <Grid item xs='auto'>
            <CustomChip size='small' label={week.name} disabled={week.isPassed} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default PeriodBar
