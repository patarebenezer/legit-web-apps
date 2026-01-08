import React, { FC, useMemo } from 'react'
import { CoreEditPosUserPage } from '@backoffice/posuserv2'

type IProps = {
  posUserId: string
}

const MainDetail: FC<IProps> = props => {
  const { posUserId } = props

  const RenderMain = useMemo(() => {
    return <CoreEditPosUserPage posUserId={posUserId} />
  }, [posUserId])
  return RenderMain
}

export default MainDetail
