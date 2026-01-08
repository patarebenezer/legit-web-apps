import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import VariantCategoryModule from '@modules/variant-category-v2/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  variantCategoryId: number
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { variantCategoryId } = props
  return (
    <>
      <VariantCategoryModule variantCategoryId={variantCategoryId} />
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
      variantCategoryId: query.id
    }
  }
}
