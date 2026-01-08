import React, { useMemo } from 'react'
import { CoreUpdateReasonPage } from '@wms-backoffice/reason'

type IProps = {
  masterReasonId: string
}

const MainUpdate: React.FC<IProps> = props => {
  const { masterReasonId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreUpdateReasonPage masterReasonId={masterReasonId} />
      </>
    )
  }, [masterReasonId])
  return RenderMain
}

export default MainUpdate
