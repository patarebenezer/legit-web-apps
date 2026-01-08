import React, { FC, useMemo } from 'react'
import { CoreQuestionnaireManagementAddPage } from '@wms-backoffice/questionnaire-management'

type IProps = {
  dynamicRoute: string
}

const MainComponent: FC<IProps> = props => {
  const { dynamicRoute } = props
  const RenderMain = useMemo(() => {
    return <CoreQuestionnaireManagementAddPage dynamicRoute={dynamicRoute} />
  }, [dynamicRoute])

  return RenderMain
}

export default MainComponent
