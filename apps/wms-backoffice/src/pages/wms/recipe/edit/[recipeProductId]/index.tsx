import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import RecipeUpdateModule from '@modules/wms-recipe/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  recipeProductId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { recipeProductId } = props
  return (
    <>
      <RecipeUpdateModule recipeProductId={recipeProductId} />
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
      recipeProductId: query.recipeProductId
    }
  }
}
