import React, { FC, useMemo } from 'react'
import { CoreEditNotificationPage } from '@backoffice/notification'

type IProps = {
  notificationId: string
}

const MainDetail: FC<IProps> = props => {
  const { notificationId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditNotificationPage notificationId={notificationId} />
      </>
    )
  }, [notificationId])
  return RenderMain
}

export default MainDetail
