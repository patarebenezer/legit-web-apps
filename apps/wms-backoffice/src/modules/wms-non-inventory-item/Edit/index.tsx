import React, { FC, useMemo } from 'react'
import { NonInventoryItemEditPage } from '@wms-backoffice/non-inventory-item'

type IProps = {
  niiId: string
}

const MainEdit: FC<IProps> = props => {
  const { niiId } = props

  const RenderMain = useMemo(() => {
    return <NonInventoryItemEditPage niiId={niiId} />
  }, [niiId])
  return RenderMain
}

export default MainEdit
