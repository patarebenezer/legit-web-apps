import React, { useMemo } from 'react'
import { CoreJournal } from '@odoo/journal'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreJournal />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
