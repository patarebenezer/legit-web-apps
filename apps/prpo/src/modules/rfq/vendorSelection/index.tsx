import React, { useMemo } from 'react'
import { CoreRfqVendorSelectionPage } from '@prpo/rfq'

type IProps = {
  rfqId: string
}

const MainComponent = (props: IProps) => {
  const { rfqId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRfqVendorSelectionPage rfqId={rfqId} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
