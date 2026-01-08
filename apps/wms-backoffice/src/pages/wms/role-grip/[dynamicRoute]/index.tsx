import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import AddGripUserRoleModule from '@modules/wms-grip-user-role/Add'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  dynamicRoute: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { dynamicRoute } = props

  return (
    <>
      <AddGripUserRoleModule dynamicRoute={dynamicRoute} />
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
      dynamicRoute: query.dynamicRoute
    }
  }
}
