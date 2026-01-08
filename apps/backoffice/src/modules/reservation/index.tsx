import React, { useMemo } from 'react'
import { CoreReservationPage } from '@backoffice/reservation'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreReservationPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
