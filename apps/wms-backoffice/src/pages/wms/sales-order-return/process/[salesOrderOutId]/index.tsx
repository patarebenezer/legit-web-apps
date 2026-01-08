import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import SalesOrderProcessModule from '@modules/wms-sales-return/Process/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  salesOrderOutId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { salesOrderOutId } = props
  return (
    <>
      <SalesOrderProcessModule salesOrderOutId={salesOrderOutId} />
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
