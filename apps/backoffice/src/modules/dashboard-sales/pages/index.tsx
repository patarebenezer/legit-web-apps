import React, { useMemo } from 'react'
import { CoreDashboardSalesPage } from '@backoffice/dashboard-sales'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreDashboardSalesPage />
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
