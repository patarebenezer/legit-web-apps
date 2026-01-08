import React, { FC, useMemo } from 'react'
import { CoreJournalDetail } from '@odoo/journal'

const MainDetail: FC = () => {
  const RenderMain = useMemo(() => {
    return <CoreJournalDetail />
  }, [])
  return <>{RenderMain}</>
}

export default MainDetail
