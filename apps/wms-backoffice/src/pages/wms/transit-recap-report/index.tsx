import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import TransitRecapReportModule from '@modules/wms-transit-recap-report'

import type { GetStaticProps, NextPage } from 'next/types'

const MainComponent: NextPage = () => {
  return (
    <>
      <TransitRecapReportModule />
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
