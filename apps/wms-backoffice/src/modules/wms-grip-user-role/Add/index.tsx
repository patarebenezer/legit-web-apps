import React, { useMemo } from 'react'
import { CoreAddGripUserRolePage } from '@wms-backoffice/grip-user-role'

type IProps = {
  dynamicRoute: string
}

const MainComponent: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddGripUserRolePage dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])

  return RenderMain
}

export default MainComponent
