import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetallArActivityModule from '@modules/ar-activity/Detail'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  activityId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetallArActivityModule activityId={props.activityId} />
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
      activityId: query.activityId
    }
  }
}
