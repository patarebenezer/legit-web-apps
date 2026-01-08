import React, { FC, useMemo } from 'react'
import { NonInventoryItemAddPage } from '@wms-backoffice/non-inventory-item'

const MainComponent: FC = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <NonInventoryItemAddPage />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
