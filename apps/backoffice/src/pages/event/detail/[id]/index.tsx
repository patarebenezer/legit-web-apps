import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EventDetailModule from '@modules/event/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  ID: string
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { ID } = props
  return (
    <>
      <EventDetailModule ID={ID} />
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
      ID: query.id
    }
  }
}
