import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CoreDetailItemPricingPage from '@modules/wms-item-pricing/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  productId: number
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { productId } = props
  return (
    <>
      <CoreDetailItemPricingPage productId={productId} />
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
      productId: query.productId
    }
  }
}
