import React, { useMemo } from 'react'
import { CoreConvertPoPage } from '@prpo/purchasereq'
type IProps = {
  requisitionId?: string
}

const MainComponent = (props: IProps) => {
  const { requisitionId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreConvertPoPage requisitionId={requisitionId ?? ''} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
