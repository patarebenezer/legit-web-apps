import React, { FC, useMemo } from 'react'
import { CoreDetailItemsPage } from '@wms-backoffice/items'

type IProps = {
  itemId: string
}

const MainComponent: FC<IProps> = props => {
  const { itemId } = props
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreDetailItemsPage itemId={itemId} />
      </>
    )
  }, [])

  return <>{RenderMain}</>
}

export default MainComponent
