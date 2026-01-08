import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CoinDetailModule from '@modules/coins-management/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  coinID: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <CoinDetailModule coinID={props.coinID} status={props.status} />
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
      coinID: query.coinId,
      status: query.status
    }
  }
}
