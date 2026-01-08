import React, { useMemo } from 'react'
import { CoreDetailUpdateVendorPage } from '@prpo/inboxapproval'

type IProps = {
  requisitionId: string
}

const MainComponent = (props: IProps) => {
  const { requisitionId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailUpdateVendorPage requisitionId={requisitionId} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
