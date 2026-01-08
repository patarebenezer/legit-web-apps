import type { GetStaticProps, NextPage } from 'next/types'
import MappingBranchModule from '@modules/mappingbranch/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

const MainComponent: NextPage = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Mapping Branch</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <MappingBranchModule />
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
