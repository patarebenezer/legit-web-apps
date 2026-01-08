/* React Imports */
import React, { useEffect } from 'react'

/* Custom Compoenents */
import StockAdjustmentContextProvider from 'src/context/StockAdjustment'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { ProcessPageWrapper } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

/* Types Imports */
type IProps = {
  inventoryAdjustmentId: string
}

const ProcesstockAdjustment: React.FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <StockAdjustmentContextProvider>
      <ProcessPageWrapper inventoryAdjustmentId={inventoryAdjustmentId} />
    </StockAdjustmentContextProvider>
  )
}

export default ProcesstockAdjustment
