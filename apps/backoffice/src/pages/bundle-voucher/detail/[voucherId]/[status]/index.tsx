import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import VoucherBundleDetailModule from '@modules/voucher-bundle/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  voucherId: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <VoucherBundleDetailModule voucherId={props.voucherId} status={props.status} />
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
      voucherId: query.voucherId,
      status: query.status
    }
  }
}
