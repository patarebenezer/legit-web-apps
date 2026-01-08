import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import SalesOrderOutEditModule from '@modules/wms-sales-out/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  salesOrderOutId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { salesOrderOutId } = props
  return (
    <>
      <SalesOrderOutEditModule salesOrderOutId={salesOrderOutId} />
    </>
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
      salesOrderOutId: query.salesOrderOutId
    }
  }
}
