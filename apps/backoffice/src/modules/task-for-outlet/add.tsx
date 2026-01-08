import React, { useMemo } from 'react'
import { CoreAddTaskForOutletPage } from '@backoffice/task-for-outlet'

const AddComponent = () => {
  const RenderMain = useMemo(() => {
    return <CoreAddTaskForOutletPage />
  }, [])
  return RenderMain
}

export default AddComponent
