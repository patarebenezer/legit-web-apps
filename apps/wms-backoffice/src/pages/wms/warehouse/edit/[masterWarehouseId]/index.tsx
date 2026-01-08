import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import WarehouseUpdateModule from '@modules/wms-warehouse/Edit/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  masterWarehouseId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { masterWarehouseId } = props
  return (
    <>
      <WarehouseUpdateModule masterWarehouseId={masterWarehouseId} />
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
      masterWarehouseId: query.masterWarehouseId
    }
  }
}
