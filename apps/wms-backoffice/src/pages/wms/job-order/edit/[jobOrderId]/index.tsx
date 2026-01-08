import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import JobOrderUpdateModule from '@modules/wms-job-order/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  jobOrderId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { jobOrderId } = props
  return (
    <>
      <JobOrderUpdateModule jobOrderId={jobOrderId} />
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
