import React, { useMemo, FC } from 'react'
import { CoreEditPartnershipPage } from '@backoffice/partnership'

type IProps = {
  partnershipId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { partnershipId, status } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditPartnershipPage partnershipId={partnershipId} status={status} />
      </>
    )
  }, [partnershipId, status])
  return RenderMain
}

export default MainDetail
