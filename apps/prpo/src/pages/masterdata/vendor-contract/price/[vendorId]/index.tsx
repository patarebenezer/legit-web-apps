import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import RequisitionLinesModule from '@modules/masterdata/vendor-contract/price/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

type IProps = {
  vendorID: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { vendorID } = props

  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Purchase Order Requisition Lines</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <RequisitionLinesModule vendorID={vendorID} />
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
      vendorID: query.vendorId
    }
  }
}
