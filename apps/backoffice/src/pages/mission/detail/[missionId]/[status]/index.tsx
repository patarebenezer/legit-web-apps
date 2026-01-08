import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import MissionDetailModule from '@modules/mission/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  missionID: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <MissionDetailModule missionID={props.missionID} status={props.status} />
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
      missionID: query.missionId,
      status: query.status
    }
  }
}
