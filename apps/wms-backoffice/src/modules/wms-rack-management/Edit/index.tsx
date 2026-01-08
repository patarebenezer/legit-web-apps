import React, { useMemo } from 'react'
import { CoreRackManagementPageEdit } from '@wms-backoffice/rack-management'

type IProps = {
  masterStorageId: string
}

const MainUpdate: React.FC<IProps> = props => {
  const { masterStorageId } = props

  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreRackManagementPageEdit masterStorageId={masterStorageId} />
      </>
    )
  }, [masterStorageId])
  return RenderMain
}

export default MainUpdate
