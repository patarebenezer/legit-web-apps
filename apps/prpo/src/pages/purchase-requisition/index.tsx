import type { GetStaticProps, NextPage } from 'next/types'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'

import PRModule from '@modules/purchase-requisition'
import PageHeader from '@core/components/page-header'
// import Head from 'next/head'

const MainComponent: NextPage = () => {
  return (
    <>
      {/* <Head>
        <title>PR Head - Externalize PR/PO</title>
      </Head> */}
      <Grid container spacing={6}>
        <PageHeader title={<Typography variant='h5'>Page Purchase Requisition</Typography>} subtitle={''} />
        <Grid item xs={12}>
          <PRModule />
        </Grid>
      </Grid>
    </>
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
