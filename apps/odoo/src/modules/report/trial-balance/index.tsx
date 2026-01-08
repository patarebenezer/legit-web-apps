import React, { useMemo } from 'react'
import { CoreReportTrialBalance } from '@odoo/report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreReportTrialBalance />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
