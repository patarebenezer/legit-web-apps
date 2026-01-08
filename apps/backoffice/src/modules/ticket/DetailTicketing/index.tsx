import React, { FC, useMemo } from 'react'
import { CoreEditTicketingPage } from '@backoffice/ticket'

type IProps = {
  ticketId: string
  eventId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { ticketId, eventId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditTicketingPage ticketId={ticketId} eventId={eventId} status={status} />
      </>
    )
  }, [eventId, ticketId, status])
  return RenderMain
}

export default MainDetail
