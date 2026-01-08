import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import PaymentMethodDetailModule from '@modules/payment-method-v2/pages/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  paymentMethodId: string
}

/**
 * SSR
 * @param props
 * @returns
 */

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { paymentMethodId } = props
  return (
    <>
      <PaymentMethodDetailModule paymentMethodId={paymentMethodId} />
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
      paymentMethodId: query.id
    }
  }
}
