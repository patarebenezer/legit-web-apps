import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DemandPlannerAnalyzeForecastHistoryDetailModule from '@modules/wms-demand-planner/AnalyzeForecastHistoryDetail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

interface IProps {
  analyzedId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { analyzedId } = props

  return (
    <>
      <DemandPlannerAnalyzeForecastHistoryDetailModule analyzedId={analyzedId} />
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
      analyzedId: query.analyzedId
    }
  }
}
