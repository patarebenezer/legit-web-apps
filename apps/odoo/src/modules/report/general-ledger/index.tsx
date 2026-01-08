import React, { useMemo } from 'react'
import { CoreReportGeneralLedger } from '@odoo/report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreReportGeneralLedger />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
