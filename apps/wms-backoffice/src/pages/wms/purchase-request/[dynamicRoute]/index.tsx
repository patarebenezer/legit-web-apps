import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PurchaseRequestAddModule from '@modules/wms-purchase-request/add'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  dynamicRoute: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { dynamicRoute } = props
  return (
    <>
      <PurchaseRequestAddModule dynamicRoute={dynamicRoute} />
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
      dynamicRoute: query.dynamicRoute
    }
  }
}
