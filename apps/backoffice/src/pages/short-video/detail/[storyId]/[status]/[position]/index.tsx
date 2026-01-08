import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import ShortVideoDetailModule from '@modules/short-video/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  storyId: string
  status: string
  position: number
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <ShortVideoDetailModule storyId={props.storyId} status={props.status} position={props.position} />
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
      storyId: query.storyId,
      status: query.status,
      position: query.position
    }
  }
}
