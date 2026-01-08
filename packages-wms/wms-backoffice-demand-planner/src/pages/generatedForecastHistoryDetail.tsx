/* React Imports */
import React, { useMemo } from 'react'

/* Third Party Imports */
import { useAppSelector } from 'wms-backoffice/src/hooks/useStore'
import {
  DemandPlannerGeneratedForecastHistoryDetailPage,
  MarketingGeneratedForecastHistoryDetailPage
} from 'src/containers'

interface IProps {
  generatedId: string
}

const GeneratedForecastHistoryDetailPage: React.FC<IProps> = props => {
  const { generatedId } = props

  /* Variables */
  const acls: string[] = useAppSelector(store => store?.auth.userData?.acls) ?? []
  const isMarketing = acls.includes('WMS_DEMAND_PLANNER_MARKETING_VIEW')

  /* Render Functions */
  const MainContent = useMemo(() => {
    if (isMarketing) {
      return <MarketingGeneratedForecastHistoryDetailPage generatedId={generatedId} />
    } else {
      return <DemandPlannerGeneratedForecastHistoryDetailPage generatedId={generatedId} />
    }
  }, [isMarketing, generatedId])

  return MainContent
}

export default GeneratedForecastHistoryDetailPage
