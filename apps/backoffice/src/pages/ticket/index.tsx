import type { GetStaticProps, NextPage } from 'next/types'
import TicketModule from '@modules/ticket/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

const MainComponent: NextPage = () => {
  return (
    <>
      <TicketModule />
    </>
  )
}

export default MainComponent

export const getStaticProps: GetStaticProps = async context => {
  try {
    const { locale } = context
    if (!locale) {
      throw new Error('Locale not found')
    }

    // Mock data for serverSideTranslations
    const translations = await serverSideTranslations(locale, ['common'])

    return {
      props: {
        ...translations
      }
    }
  } catch (error) {
    // Log error for debugging purposes
    console.error('<<Error in getStaticProps:', error)

    return {
      props: {
        error: 'An error occurred while fetching data'
      }
    }
  }
}
