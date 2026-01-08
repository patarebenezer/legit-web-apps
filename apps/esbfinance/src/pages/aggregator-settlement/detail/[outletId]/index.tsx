import type { NextComponentType, NextPageContext } from 'next/types'
import OutletsDetailModule from '@modules/aggregatorsettlement/Detail/index'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

type IProps = {
  outletID: number
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page Detail Aggregator Settlement</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <OutletsDetailModule />
      </Grid>
    </Grid>
  )
}

export default MainComponent
