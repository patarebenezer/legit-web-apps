import type { GetStaticProps, NextPage } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import VerifyOtpModule from '@modules/djournal/otp/pages/index'

const Home: NextPage = () => {
  return <VerifyOtpModule />
}

export default Home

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
