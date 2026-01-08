import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailCustomerGroupModule from '@modules/customer-group/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  groupID: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailCustomerGroupModule groupID={props.groupID} status={props.status} />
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
      groupID: query.groupId,
      status: query.status
    }
  }
}
