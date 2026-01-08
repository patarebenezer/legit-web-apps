import type { GetStaticProps, NextPage } from 'next'
import MainModule from '@modules/djournal/main/pages/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { SEO } from '@components/index'
import { useTranslation } from 'next-i18next'

const Home: NextPage = () => {
  const { i18n } = useTranslation('')
  return (
    <>
      <SEO
        seoTitle='djournal coffee ismaya partner'
        seoLang={i18n.language}
        seoSlug='djournal coffee'
        seoDesc='djournal coffee partnership'
      />
      <MainModule />
    </>
  )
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
