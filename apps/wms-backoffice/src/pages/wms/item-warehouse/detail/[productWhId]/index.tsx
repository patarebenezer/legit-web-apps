import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CoreDetailItemWarehousePage from '@modules/wms-item-warehouse/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  productWhId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { productWhId } = props
  return (
    <>
      <CoreDetailItemWarehousePage productWhId={productWhId} />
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
      productWhId: query.productWhId
    }
  }
}
