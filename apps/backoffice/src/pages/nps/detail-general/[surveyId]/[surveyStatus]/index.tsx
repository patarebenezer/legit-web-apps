import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailGeneralSurveyModule from '@modules/nps/DetailGeneral/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  surveyId: string
  surveyStatus: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailGeneralSurveyModule surveyId={props.surveyId} surveyStatus={props.surveyStatus} />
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
      surveyId: query.surveyId,
      surveyStatus: query.surveyStatus
    }
  }
}
