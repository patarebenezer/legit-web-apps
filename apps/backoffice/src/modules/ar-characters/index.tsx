import React, { useMemo } from 'react'
import { CoreARCharactersPage } from '@backoffice/ar-characters'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreARCharactersPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
