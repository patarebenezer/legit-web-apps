import React, { useMemo } from 'react'
import { CorePettyCash } from '@odoo/journal'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CorePettyCash />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
