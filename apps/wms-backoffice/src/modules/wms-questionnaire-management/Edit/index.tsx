import React, { FC, useMemo } from 'react'
import { CoreUpdateQuestionnaireManagementPage } from '@wms-backoffice/questionnaire-management'

type IProps = {
  questionnaireId: string
}

const MainUpdate: FC<IProps> = props => {
  const { questionnaireId } = props

  const RenderMain = useMemo(() => {
    return <CoreUpdateQuestionnaireManagementPage questionnaireId={questionnaireId} />
  }, [questionnaireId])

  return RenderMain
}

export default MainUpdate
