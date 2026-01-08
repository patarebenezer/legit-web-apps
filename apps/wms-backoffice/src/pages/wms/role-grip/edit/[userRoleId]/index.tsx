import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import EditGripUserRoleModule from '@modules/wms-grip-user-role/Edit'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  userRoleId: string
}
const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  return (
    <>
      <EditGripUserRoleModule userRoleId={props.userRoleId} />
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
      ...(await serverSideTranslations(locale, ['common'])),
      userRoleId: query.userRoleId
    }
  }
}
