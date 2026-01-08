import React, { FC, useMemo } from 'react'
import { CoreStockAdjustmentPageAdd } from '@wms-backoffice/stock-adjustment'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreStockAdjustmentPageAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainAdd
