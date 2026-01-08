import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailTicketing from '@modules/ticket/DetailTicketing/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  ticketId: string
  eventId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailTicketing ticketId={props.ticketId} eventId={props.eventId} status={props.status} />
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
      ticketId: query.ticketId,
      eventId: query.eventId,
      status: query.status
    }
  }
}
