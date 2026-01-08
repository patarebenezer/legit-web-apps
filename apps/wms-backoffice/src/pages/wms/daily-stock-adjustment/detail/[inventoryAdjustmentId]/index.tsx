import type { GetServerSideProps, NextComponentType, NextPageContext } from 'next/types'
import DailyStockAdjustmentDetailModule from '@modules/wms-daily-stock-adjustment/Detail/index'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'

type IProps = {
  inventoryAdjustmentId: string
}

const MainComponent: NextComponentType<NextPageContext, {}, IProps> = props => {
  const { inventoryAdjustmentId } = props
  return (
    <>
      <DailyStockAdjustmentDetailModule inventoryAdjustmentId={inventoryAdjustmentId} />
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
      inventoryAdjustmentId: query.inventoryAdjustmentId
    }
  }
}
