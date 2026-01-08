import React, { FC, useMemo } from 'react'
import { NonInventoryItemDetailPage } from '@wms-backoffice/non-inventory-item'

type IProps = {
  niiId: string
}

const MainEdit: FC<IProps> = props => {
  const { niiId } = props

  const RenderMain = useMemo(() => {
    return <NonInventoryItemDetailPage niiId={niiId} />
  }, [niiId])
  return RenderMain
}

export default MainEdit
