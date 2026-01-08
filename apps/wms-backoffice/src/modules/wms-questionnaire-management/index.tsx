import React, { useMemo } from 'react'
import { CoreQuestionnaireManagementPage } from '@wms-backoffice/questionnaire-management'

const MainComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreQuestionnaireManagementPage />
  }, [])

  return RenderMain
}

export default MainComponent
