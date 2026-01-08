import React, { FC, useMemo } from 'react'
import { CoreEditPosUserRolePage } from '@backoffice/posuserrolev2'

type IProps = {
  posUserRoleId: string
}

const MainDetail: FC<IProps> = props => {
  const { posUserRoleId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditPosUserRolePage posUserRoleId={posUserRoleId} />
  }, [posUserRoleId])
  return RenderMain
}

export default MainDetail
