import React, { useMemo } from 'react'
import { CoreMemorialJournal } from '@odoo/journal'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreMemorialJournal />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
