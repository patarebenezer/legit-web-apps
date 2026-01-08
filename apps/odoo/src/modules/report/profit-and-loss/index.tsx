import React, { useMemo } from 'react'
import { CoreReportProfitAndLoss } from '@odoo/report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreReportProfitAndLoss />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
