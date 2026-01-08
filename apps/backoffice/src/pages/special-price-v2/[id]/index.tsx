import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import SpecialPriceDetailModule from '@modules/special-price-v2/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}> = () => {
  return (
    <>
      <SpecialPriceDetailModule />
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
