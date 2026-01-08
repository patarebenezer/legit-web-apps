import React, { FC, useMemo } from 'react'
import { CoreCheckInTicketPage } from '@backoffice/ticket'

type IProps = {
  eventId: string
}

const MainDetail: FC<IProps> = props => {
  const { eventId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreCheckInTicketPage eventId={eventId} />
      </>
    )
  }, [eventId])
  return RenderMain
}

export default MainDetail
