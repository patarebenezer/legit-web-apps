import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import SalesOrderDetailModule from '@modules/wms-sales-order/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  salesOrderId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { salesOrderId } = props
  return (
    <>
      <SalesOrderDetailModule salesOrderId={salesOrderId} />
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
      salesOrderId: query.salesOrderId
    }
  }
}
