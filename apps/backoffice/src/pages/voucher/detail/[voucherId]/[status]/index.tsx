import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import VoucherDetailModule from '@modules/voucher/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  voucherID: string
  status: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <VoucherDetailModule voucherID={props.voucherID} status={props.status} />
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
      voucherID: query.voucherId,
      status: query.status
    }
  }
}
