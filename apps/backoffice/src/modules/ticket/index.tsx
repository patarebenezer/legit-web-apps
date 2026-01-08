import React, { useMemo } from 'react'
import { CoreTicketPage } from '@backoffice/ticket'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreTicketPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
