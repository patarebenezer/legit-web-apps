import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CoinsAdjustmentDetailModule from '@modules/coins-adjustment/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  coinId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <CoinsAdjustmentDetailModule coinId={props.coinId} status={props.status} />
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
      coinId: query.coinId,
      status: query.status
    }
  }
}
