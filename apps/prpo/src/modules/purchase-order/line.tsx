import React, { FC, useMemo } from 'react'
import { CorePOLinePage } from '@prpo/purchaseorder'

type IProps = {
  requisitionID: string
}

const MainDetail: FC<IProps> = props => {
  const { requisitionID } = props

  const RenderMain = useMemo(() => {
    return <CorePOLinePage requisitionID={requisitionID} />
  }, [requisitionID])
  return RenderMain
}

export default MainDetail
