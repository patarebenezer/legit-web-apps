import type { GetStaticProps, NextPage } from 'next/types'
import GenerateTemplateModule from '@modules/generatetemplate/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import PageHeader from '@core/components/page-header'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

const MainComponent: NextPage = () => {
  return (
    <Grid container spacing={6}>
      <PageHeader title={<Typography variant='h5'>Page Generate Template</Typography>} subtitle={''} />
      <Grid item xs={12}>
        <GenerateTemplateModule />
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
