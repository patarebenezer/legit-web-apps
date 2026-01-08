import React, { FC, useMemo } from 'react'
import { CoreAddReasonPage } from '@wms-backoffice/reason'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddReasonPage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
