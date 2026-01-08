import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EditStaffPintarModule from '@modules/staff-pintar/edit'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

/**
 * SSR
 * @param props
 * @returns
 */

const EditComponent: NextComponentType<NextPageContext, {}> = () => {
  return <EditStaffPintarModule />
}

export default EditComponent

export const getServerSideProps: GetServerSideProps = async context => {
  const { locale, query } = context
  if (!locale) {
    throw new Error('locale not found')
  }
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
      campaign: query.id
    }
  }
}
