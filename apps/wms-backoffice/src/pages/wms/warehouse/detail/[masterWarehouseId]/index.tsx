import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import WarehouseDetailModule from '@modules/wms-warehouse/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  masterWarehouseId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { masterWarehouseId } = props
  return (
    <>
      <WarehouseDetailModule masterWarehouseId={masterWarehouseId} />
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
