import type { GetStaticProps, NextPage } from 'next/types'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

import POReportModule from '@modules/purchase-order/report'
import PageHeader from '@core/components/page-header'

const MainComponent: NextPage = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page PO Report</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <POReportModule />
      </Grid>
    </Grid>
  )
}

export default MainComponent

export const getStaticProps: GetStaticProps = async context => {
  const { locale } = context
  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common']))
    }
  }
}
