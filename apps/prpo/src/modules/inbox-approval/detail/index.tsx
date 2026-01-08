import React, { useMemo } from 'react'
import { CoreDetailApprovalPage } from '@prpo/inboxapproval'

type IProps = {
  requisitionId: string
}

const MainComponent = (props: IProps) => {
  const { requisitionId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailApprovalPage requisitionId={requisitionId} />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default MainComponent
