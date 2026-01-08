import React, { FC, useMemo } from 'react'
// import { CorePRHeadLinesPage } from '@prpo/purchasereq'

type IProps = {
  vendorID: string
}

const MainDetail: FC<IProps> = props => {
  const { vendorID } = props

  const RenderMain = useMemo(() => {
    // return <CorePRHeadLinesPage vendorID={vendorID} />
    return <div></div>
  }, [vendorID])
  return RenderMain
}

export default MainDetail
