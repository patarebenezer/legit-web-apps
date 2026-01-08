import React, { FC, useMemo } from 'react'
import { CorePRHeadLinesPage } from '@prpo/purchasereq'

type IProps = {
  requisitionID: string
}

const MainDetail: FC<IProps> = props => {
  const { requisitionID } = props

  const RenderMain = useMemo(() => {
    return <CorePRHeadLinesPage requisitionID={requisitionID} />
  }, [requisitionID])
  return RenderMain
}

export default MainDetail
