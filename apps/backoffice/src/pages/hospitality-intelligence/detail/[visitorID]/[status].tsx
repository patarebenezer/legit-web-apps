import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import HospitalityDetailModule from '@modules/hospitality-intelligence/detail'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  visitorID: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <HospitalityDetailModule visitorID={props.visitorID} status={props.status} />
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
      visitorID: query.visitorID,
      status: query.status
    }
  }
}
