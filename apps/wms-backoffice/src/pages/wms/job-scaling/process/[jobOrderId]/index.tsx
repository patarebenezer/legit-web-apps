import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import JobScalingProcessModule from '@modules/wms-job-scaling/Process/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  jobOrderId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { jobOrderId } = props
  return (
    <>
      <JobScalingProcessModule jobOrderId={jobOrderId} />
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
      jobOrderId: query.jobOrderId
    }
  }
}
