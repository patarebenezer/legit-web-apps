import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PopUpPWADetailModule from '@modules/pop-up-pwa/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  id: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <PopUpPWADetailModule id={props.id} status={props.status} />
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
      id: query.id,
      status: query.status
    }
  }
}
