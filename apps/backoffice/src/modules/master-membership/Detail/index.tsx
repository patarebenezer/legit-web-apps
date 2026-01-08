import React, { FC, useMemo } from 'react'
import { CoreEditMembershipTierPage } from '@backoffice/mastermembership'
import { Card } from '@mui/material'

type IProps = {
  tierID: string
}

const MainDetail: FC<IProps> = props => {
  const { tierID } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CoreEditMembershipTierPage id={tierID} />
        </Card>
      </>
    )
  }, [tierID])
  return RenderMain
}

export default MainDetail
