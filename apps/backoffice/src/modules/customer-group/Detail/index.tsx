import React, { FC, useMemo } from 'react'
import { CoreEditCustomerGroupPage } from '@backoffice/customergroup'

type IProps = {
  groupID: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { groupID, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditCustomerGroupPage groupID={groupID} status={status} />
      </>
    )
  }, [groupID, status])
  return RenderMain
}

export default MainDetail
