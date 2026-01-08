import React, { FC, useMemo } from 'react'
import { CoreAddTicketingPage } from '@backoffice/ticket'

type IProps = {
  eventId: string
}

const MainAdd: FC<IProps> = props => {
  const { eventId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddTicketingPage eventId={eventId} />
      </>
    )
  }, [eventId])
  return RenderMain
}

export default MainAdd
