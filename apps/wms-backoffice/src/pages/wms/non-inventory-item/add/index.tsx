import type { GetServerSideProps, NextComponentType } from 'next/types'
import NonInventoryItemAddModule from '@modules/wms-non-inventory-item/Add/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

const MainComponent: NextComponentType = () => {
  return (
    <>
      <NonInventoryItemAddModule />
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
