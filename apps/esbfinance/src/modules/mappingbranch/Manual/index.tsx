import React, { FC, useMemo } from 'react'
import * as CoreManualMappingSettlement from '@esbfinance/mappingsettlement'

type IProps = {
  outletID: number
}

const MainDetail: FC<IProps> = () => {
  const { CoreManualMappingSettlementPage } = CoreManualMappingSettlement
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreManualMappingSettlementPage />
      </>
    )
  }, [CoreManualMappingSettlementPage])
  return RenderMain
}

export default MainDetail
