import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EditTaskForOutletModule from '@modules/task-for-outlet/edit'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

/**
 * SSR
 * @param props
 * @returns
 */

const EditComponent: NextComponentType<NextPageContext, {}> = () => {
  return <EditTaskForOutletModule />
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
