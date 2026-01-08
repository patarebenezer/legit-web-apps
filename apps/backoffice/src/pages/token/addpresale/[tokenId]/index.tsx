import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import AddPresaleTickTokenetModule from '@modules/token/AddPresale/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  tokenId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <AddPresaleTickTokenetModule tokenId={props.tokenId} />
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
      tokenId: query.tokenId
    }
  }
}
