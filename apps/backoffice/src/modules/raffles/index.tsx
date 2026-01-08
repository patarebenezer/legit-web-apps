import React, { useMemo } from 'react'
import { CoreRafflesPage } from '@backoffice/raffles'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRafflesPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
