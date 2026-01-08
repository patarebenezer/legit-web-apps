import React, { useMemo } from 'react'
import { CoreDetailReasonPage } from '@wms-backoffice/reason'

type IProps = {
  masterReasonId: string
}

const MainDetail: React.FC<IProps> = props => {
  const { masterReasonId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailReasonPage masterReasonId={masterReasonId} />
      </>
    )
  }, [masterReasonId])

  return RenderMain
}

export default MainDetail
