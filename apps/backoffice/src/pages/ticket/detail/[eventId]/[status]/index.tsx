import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailTicketModule from '@modules/ticket/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  eventId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailTicketModule eventId={props.eventId} status={props.status} />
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
      eventId: query.eventId,
      status: query.status
    }
  }
}
