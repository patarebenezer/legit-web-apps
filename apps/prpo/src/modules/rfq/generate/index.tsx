import React, { useMemo } from 'react'
import { CoreRfqGeneratePage } from '@prpo/rfq'

type IProps = {
  requisitionId?: string
}

const MainComponent = (props: IProps) => {
  const { requisitionId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRfqGeneratePage requisitionId={requisitionId ?? ''} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
