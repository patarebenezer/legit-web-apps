import React, { useMemo } from 'react'
import { CoreMasterDataAnalyticAccount } from '@odoo/masterdata'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMasterDataAnalyticAccount />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
