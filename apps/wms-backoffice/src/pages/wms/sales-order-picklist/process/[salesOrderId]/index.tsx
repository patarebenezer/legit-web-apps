import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PicklistProcesModule from '@modules/wms-sales-picklist/Process/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  salesOrderId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { salesOrderId } = props
  return (
    <>
      <PicklistProcesModule salesOrderId={salesOrderId} />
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
