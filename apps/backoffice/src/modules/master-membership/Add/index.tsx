import React, { useMemo } from 'react'
import { CoreAddMembershipTierPage } from '@backoffice/mastermembership'
import { Card } from '@mui/material'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CoreAddMembershipTierPage />
        </Card>
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
