import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ManualTriggerModule from '@modules/ar-activity/ManualTrigger'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  activityId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <ManualTriggerModule activityId={props.activityId} />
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
