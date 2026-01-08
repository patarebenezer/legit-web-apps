import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailNotificationModule from '@modules/notification/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  notificationId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailNotificationModule notificationId={props.notificationId} />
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
      notificationId: query.notificationId
    }
  }
}
