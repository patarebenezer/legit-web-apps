import React, { FC, useMemo } from 'react'
import { CoreGoodReceiveReturnPageAdd } from '@wms-backoffice/gr-return'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreGoodReceiveReturnPageAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return <>{RenderMain}</>
}

export default MainComponent
