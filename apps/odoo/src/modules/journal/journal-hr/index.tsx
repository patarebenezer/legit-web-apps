import React, { useMemo } from 'react'
import { CoreJournalHr } from '@odoo/journal'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreJournalHr />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
