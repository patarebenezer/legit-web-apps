/* React Imports */
import React, { useMemo } from 'react'

/* Third Party Imports */
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { DemandPlannerHomePage, MarketingHomePage, SupplyChainManagerHomePage } from 'src/containers'

const MainPage: React.FC = () => {
  /* Variables */
  const acls: string[] = useAppSelector(store => store?.auth.userData?.acls) ?? []
  const isMarketing = acls.includes('WMS_DEMAND_PLANNER_MARKETING_VIEW')
  const isManager = acls.includes('WMS_DEMAND_PLANNER_MANAGER_VIEW')

  /* Render Functions */
  const MainContent = useMemo(() => {
    if (isMarketing) {
      return <MarketingHomePage />
    } else if (isManager) {
      return <SupplyChainManagerHomePage />
    } else {
      return <DemandPlannerHomePage />
    }
  }, [isMarketing, isManager])

  return MainContent
}

export default MainPage
