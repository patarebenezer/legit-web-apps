import React, { FC, useMemo } from 'react'
import { CoreEditCoinsAdjustmentPage } from '@backoffice/coinsadjustment'

type IProps = {
  coinId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { coinId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditCoinsAdjustmentPage coinId={coinId} status={status} />
      </>
    )
  }, [coinId, status])
  return RenderMain
}

export default MainDetail
