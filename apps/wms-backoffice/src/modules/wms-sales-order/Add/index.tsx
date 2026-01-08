import React, { FC, useMemo } from 'react'
import { CoreSalesOrderAddPage } from '@wms-backoffice/sales-order'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreSalesOrderAddPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
