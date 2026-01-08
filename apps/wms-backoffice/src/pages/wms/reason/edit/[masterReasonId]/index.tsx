import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ReasonUpdateModule from '@modules/wms-reason/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  masterReasonId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { masterReasonId } = props

  return (
    <>
      <ReasonUpdateModule masterReasonId={masterReasonId} />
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
      masterReasonId: query.masterReasonId
    }
  }
}
