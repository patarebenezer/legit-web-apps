import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PurchaseRequestDetailModule from '@modules/wms-purchase-request/detail'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  purchaseRequestId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { purchaseRequestId } = props
  return (
    <>
      <PurchaseRequestDetailModule purchaseRequestId={purchaseRequestId} />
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
      purchaseRequestId: query.purchaseRequestId
    }
  }
}
