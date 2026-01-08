import type { GetStaticProps, NextPage } from 'next'
import OnboardingModule from '@modules/onBoarding/pages'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { useTranslation } from 'next-i18next'
import { SEO } from '@components/index'

const Home: NextPage = () => {
  const { i18n } = useTranslation('')
  return (
    <>
      <SEO seoTitle='smartfren program membership' seoLang={i18n.language} seoSlug='/' seoDesc='register member' />
      <OnboardingModule />
    </>
  )
}

export default Home

// export const getServerSideProps: GetServerSideProps = async (context) => {
//   const { locale, defaultLocale } = context;
//   if (!locale) {
//     throw new Error('locale not found');
//   }
//   return {
//     props: {
//       ...(await serverSideTranslations(locale ?? defaultLocale, ['common'])),
//     },
//   };
// };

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
