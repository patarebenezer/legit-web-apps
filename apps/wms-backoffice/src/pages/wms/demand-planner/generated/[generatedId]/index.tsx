import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DemandPlannerGeneratedForecastHistoryDetailModule from '@modules/wms-demand-planner/GeneratedForecastHistoryDetail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

interface IProps {
  generatedId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { generatedId } = props

  return (
    <>
      <DemandPlannerGeneratedForecastHistoryDetailModule generatedId={generatedId} />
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
      generatedId: query.generatedId
    }
  }
}
