import React, { useMemo } from 'react'
import { CoreMembershipTierPage } from '@backoffice/mastermembership'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreMembershipTierPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
