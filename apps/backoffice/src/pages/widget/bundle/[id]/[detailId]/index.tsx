import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import WidgetBundleModule from '@modules/widget/Bundle/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  widgetId: number
  widgetDetailId: number
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { widgetId, widgetDetailId } = props
  return (
    <>
      <WidgetBundleModule widgetId={widgetId} widgetDetailId={widgetDetailId} />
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
      widgetId: query.id,
      widgetDetailId: query.detailId
    }
  }
}
