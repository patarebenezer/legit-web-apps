import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import CustomerDetailModule from '@modules/wms-customer/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  customerId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { customerId } = props
  return (
    <>
      <CustomerDetailModule customerId={customerId} />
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
      customerId: query.customerId
    }
  }
}
