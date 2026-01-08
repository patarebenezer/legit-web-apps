import React, { FC, useMemo } from 'react'
import { CoreEditTicketPage } from '@backoffice/ticket'

type IProps = {
  eventId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { eventId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditTicketPage eventId={eventId} status={status} />
      </>
    )
  }, [eventId, status])
  return RenderMain
}

export default MainDetail
