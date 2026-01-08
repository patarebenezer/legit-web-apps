import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import RqfVendorSelectionModule from '@modules/rfq/vendorSelection'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

type IProps = {
  rfqID: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { rfqID } = props

  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page RFQ Vendor Selection</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <RqfVendorSelectionModule rfqId={rfqID} />
      </Grid>
    </Grid>
  )
}

export default MainComponent

export const getServerSideProps: GetServerSideProps = async context => {
  const { locale, query } = context
  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
      rfqID: query.rfqId
    }
  }
}
