import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import JobResultProcessModule from '@modules/wms-job-result/Process/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  jobScalingId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { jobScalingId } = props
  return (
    <>
      <JobResultProcessModule jobScalingId={jobScalingId} />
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
      jobScalingId: query.jobScalingId
    }
  }
}
