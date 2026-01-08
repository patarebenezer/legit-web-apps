import type { GetStaticProps, NextPage } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import FormDataModule from '@modules/djournal/form/pages/index'
import { useTranslation } from 'next-i18next'
import { SEO } from '@components/index'

const Home: NextPage = () => {
  const { i18n } = useTranslation('')
  return (
    <>
      <SEO seoTitle='register' seoLang={i18n.language} seoSlug='form-data' seoDesc='register member' />
      <FormDataModule />;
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
