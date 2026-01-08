import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import QuestionnaireManagementUpdateModule from '@modules/wms-questionnaire-management/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  questionnaireId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { questionnaireId } = props
  return <QuestionnaireManagementUpdateModule questionnaireId={questionnaireId} />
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
      questionnaireId: query.questionnaireId
    }
  }
}
