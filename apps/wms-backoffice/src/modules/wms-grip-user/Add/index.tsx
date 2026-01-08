import React, { useMemo } from 'react'
import { CoreAddGripUserPage } from '@wms-backoffice/grip-user'

type IProps = {
  dynamicRoute: string
}

const MainComponent: React.FC<IProps> = props => {
  const { dynamicRoute } = props

  const RenderMain = useMemo(() => <CoreAddGripUserPage dynamicRoute={dynamicRoute} />, [dynamicRoute])

  return RenderMain
}

export default MainComponent
