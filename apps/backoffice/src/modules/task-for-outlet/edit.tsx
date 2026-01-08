import React, { useMemo } from 'react'
import { CoreEditTaskForOutletPage } from '@backoffice/task-for-outlet'

const EditComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreEditTaskForOutletPage />
  }, [])
  return RenderMain
}

export default EditComponent
