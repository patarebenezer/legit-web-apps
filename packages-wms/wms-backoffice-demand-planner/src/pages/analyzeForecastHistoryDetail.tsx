/* React Imports */
import React, { useMemo } from 'react'

/* Third Party Imports */
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import { DemandPlannerAnalyzeForecastHistoryPage, SupplyChainManagerAnalyzeForecastHistoryPage } from 'src/containers'

interface IProps {
  analyzedId: string
}

const AnalyzeForecastHistoryDetailPage: React.FC<IProps> = props => {
  const { analyzedId } = props

  /* Variables */
  const acls: string[] = useAppSelector(store => store?.auth.userData?.acls) ?? []
  const isManager = acls.includes('WMS_DEMAND_PLANNER_MANAGER_VIEW')

  /* Render Functions */
  const MainContent = useMemo(() => {
    if (isManager) {
      return <SupplyChainManagerAnalyzeForecastHistoryPage analyzedId={analyzedId} />
    } else {
      return <DemandPlannerAnalyzeForecastHistoryPage analyzedId={analyzedId} />
    }
  }, [isManager, analyzedId])

  return MainContent
}

export default AnalyzeForecastHistoryDetailPage
