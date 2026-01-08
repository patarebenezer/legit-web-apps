import type { NextComponentType, NextPageContext } from 'next/types'
import RqfGenerateModule from '@modules/rfq/lines'
// import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

const MainComponent: NextComponentType<NextPageContext, {}> = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page RFQ Lines</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <RqfGenerateModule />
      </Grid>
    </Grid>
  )
}

export default MainComponent
