import React, { useMemo } from 'react'

import { CoreDetailAggregatorSettlementPage } from '@esbfinance/aggregatorsettlement'

const MainDetail = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailAggregatorSettlementPage />
      </>
    )
  }, [])
  return RenderMain
}

export default MainDetail
