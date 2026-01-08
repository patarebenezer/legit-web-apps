import type { GetServerSideProps, NextComponentType } from 'next/types'
import SitesAddModule from '@modules/wms-sites/Add/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

const MainComponent: NextComponentType = () => {
  return (
    <>
      <SitesAddModule />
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
      ...(await serverSideTranslations(locale, ['common']))
    }
  }
}
