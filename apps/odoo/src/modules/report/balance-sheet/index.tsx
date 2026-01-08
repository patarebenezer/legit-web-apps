import React, { useMemo } from 'react'
import { CoreReportBalanceSheet } from '@odoo/report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreReportBalanceSheet />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
