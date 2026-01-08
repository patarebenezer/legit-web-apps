import React, { FC, useMemo } from 'react'
import { CoreSalesOrderReturnAddPage } from '@wms-backoffice/sales-return'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderReturnAddPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
