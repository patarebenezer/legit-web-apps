import type { GetStaticProps, NextPage } from 'next/types'
import SalesOrderReportStockModule from '@modules/wms-sales-order-report'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

const MainComponent: NextPage = () => {
  return (
    <>
      <SalesOrderReportStockModule />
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
