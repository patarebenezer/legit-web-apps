import React, { FC, useMemo } from 'react'
import { CoreAddWarehousePage } from '@wms-backoffice/warehouse'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddWarehousePage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
