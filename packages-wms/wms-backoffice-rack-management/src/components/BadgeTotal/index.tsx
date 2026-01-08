/* React Imports */
import React from 'react'

/* MUI Imports */
import { Typography, Grid, Box } from '@mui/material'

/** Third Party Imports */
import { numericFormatter } from 'react-number-format'

type TProps = {
  totalStorage: number
  totalLevel: number
  totalCapacity: number
}

const BadgeTotal: React.FC<TProps> = props => {
  /** Params */

  const { totalCapacity, totalLevel, totalStorage } = props

  /** Vars */
  const format = (value: number) =>
    value === 0 ? '-' : numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

  return (
    <Box sx={{ background: '#F7F7F9', borderRadius: 1, padding: 4 }}>
      <Grid container columnSpacing={6}>
        <Grid item>
          <Typography>Total Storage: </Typography>
        </Grid>
        <Grid item>
          <Typography fontWeight='700'>{`${format(totalStorage)}`}</Typography>
        </Grid>
        <Grid item>
          <Typography>Total Level: </Typography>
        </Grid>
        <Grid item>
          <Typography fontWeight='700'>{`${format(totalLevel)}`}</Typography>
        </Grid>
        <Grid item>
          <Typography>Total Capacity: </Typography>
        </Grid>
        <Grid item>
          <Typography fontWeight='700'>{totalCapacity === 0 ? '-' : `${format(totalLevel)}`}</Typography>
        </Grid>
      </Grid>
    </Box>
  )
}

export default BadgeTotal
