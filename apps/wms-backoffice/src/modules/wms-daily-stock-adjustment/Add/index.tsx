import React, { FC, useMemo } from 'react'
import { CoreDailyStockAdjustmentPageAdd } from '@wms-backoffice/daily-stock-adjustment'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDailyStockAdjustmentPageAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainAdd
