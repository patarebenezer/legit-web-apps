import type { GetStaticProps, NextPage } from 'next/types'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import Grid from '@mui/material/Grid'

import ItemVendorMapping from '@modules/analytics/item-vendor-mapping/index'
import PageHeader from '@core/components/page-header'
import { Typography } from '@mui/material'

const MainComponent: NextPage = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page Item Vendor Mapping</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <ItemVendorMapping />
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
