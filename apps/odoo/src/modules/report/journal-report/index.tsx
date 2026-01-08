import React, { useMemo } from 'react'
import { CoreJournalReport } from '@odoo/report'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreJournalReport />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
