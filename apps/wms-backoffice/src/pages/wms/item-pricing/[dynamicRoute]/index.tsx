import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CoreAddItemPricingPage from '@modules/wms-item-pricing/Add/index'
import CoreEditingPricingGroup from '@modules/wms-item-pricing/Edit-Pricing-Group/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  dynamicRoute: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { dynamicRoute } = props
  if (dynamicRoute === 'edit-pricing-group') {
    return <CoreEditingPricingGroup dynamicRoute={dynamicRoute} />
  }
  return (
    <>
      <CoreAddItemPricingPage dynamicRoute={dynamicRoute} />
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
