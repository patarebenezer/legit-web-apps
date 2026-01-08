import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import RequisitionHistoryLinesModule from '@modules/purchase-requisition/History/Lines'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

type IProps = {
  requisitionID: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { requisitionID } = props

  return (
    <Grid container spacing={3} sx={{ pt: 0 }}>
      <PageHeader title={<Typography variant='h5'>Purchase Requisition History Lines</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <RequisitionHistoryLinesModule requisitionID={requisitionID} />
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
      requisitionID: query.requisitionId
    }
  }
}
