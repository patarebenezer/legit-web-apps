import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import WidgetDetailModule from '@modules/widget/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  widgetId: number
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { widgetId } = props
  return (
    <>
      <WidgetDetailModule widgetId={widgetId} />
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
      widgetId: query.id
    }
  }
}
