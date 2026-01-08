import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ProductsDetailModule from '@modules/purchase-order/return/detail'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}> = () => {
  return (
    <>
      <ProductsDetailModule />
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
      productId: query.id
    }
  }
}
