import React, { FC, useMemo } from 'react'
import { CoreEditPosNotificationPage } from '@backoffice/posnotification'

type IProps = {
  id: any
}

const MainDetail: FC<IProps> = props => {
  const { id } = props

  const RenderMain = useMemo(() => {
    return <CoreEditPosNotificationPage id={id} />
  }, [id])
  return RenderMain
}

export default MainDetail
