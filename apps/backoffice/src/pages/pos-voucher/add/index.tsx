import type { GetStaticProps, NextPage } from 'next/types'
import AddPOSVoucherModule from '@modules/pos-voucher/Add/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

const MainComponent: NextPage = () => {
  return (
    <>
      <AddPOSVoucherModule />
    </>
  )
}

export default MainComponent

export const getStaticProps: GetStaticProps = async context => {
  const { locale } = context
  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common']))
    }
  }
}
