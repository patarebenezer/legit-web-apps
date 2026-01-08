import type { NextComponentType, NextPageContext, GetServerSideProps } from 'next/types'
import EditGripUser from '@modules/wms-grip-user/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  userId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { userId } = props

  return (
    <>
      <EditGripUser userId={userId} />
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
      userId: query.userId
    }
  }
}
