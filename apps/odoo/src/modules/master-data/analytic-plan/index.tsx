import React, { useMemo } from 'react'
import { CoreMasterDataAnalyticPlan } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataAnalyticPlan />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
