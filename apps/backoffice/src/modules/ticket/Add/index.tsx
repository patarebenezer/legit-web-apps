import React, { useMemo } from 'react'
import { CoreAddTicketPage } from '@backoffice/ticket'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddTicketPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
