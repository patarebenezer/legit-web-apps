import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DetailARCharactersModule from '@modules/ar-characters/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  arId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <DetailARCharactersModule arId={props.arId} status={props.status} />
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
      arId: query.arId,
      status: query.status
    }
  }
}
