import React, { useMemo } from 'react'
import { CoreAddDisbursementPage } from '@esbfinance/disbursement'

const AddForm = () => {
  const RenderMain = useMemo(() => {
    return (
      <>
        <CoreAddDisbursementPage />
      </>
    )
  }, [])
  return <>{RenderMain}</>
}

export default AddForm
