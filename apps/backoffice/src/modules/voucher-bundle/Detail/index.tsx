import React, { FC, useMemo } from 'react'
import { CoreEditVoucherBundlePage } from '@backoffice/voucher-bundle'

type IProps = {
  voucherId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { voucherId, status } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreEditVoucherBundlePage voucherId={voucherId} status={status} />
      </>
    )
  }, [voucherId, status])
  return RenderMain
}

export default MainDetail
