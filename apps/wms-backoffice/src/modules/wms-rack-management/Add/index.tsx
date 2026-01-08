import React, { FC, useMemo } from 'react'
import { CoreRackManagementPageAdd } from '@wms-backoffice/rack-management'

type IProps = {
  dynamicRoute: string
}

const MainAdd: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRackManagementPageAdd dynamicRoute={dynamicRoute} />
      </>
    )
  }, [dynamicRoute])
  return RenderMain
}

export default MainAdd
