import React, { useMemo } from 'react'
import { CoreReedemItemPage } from '@backoffice/reedemitem'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreReedemItemPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
