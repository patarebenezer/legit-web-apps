import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import MenuCategoryDetailModule from '@modules/menu-category-v2/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  menuCategoryId: any
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { menuCategoryId } = props
  return (
    <>
      <MenuCategoryDetailModule menuCategoryId={menuCategoryId} />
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
      menuCategoryId: query.id
    }
  }
}
