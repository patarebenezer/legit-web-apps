/* React Imports */
import React, { useEffect } from 'react'

/* Custom Compoenents */
import StockAdjustmentContextProvider from 'src/context/StockAdjustment'
import { AddPageWrapper } from 'src/components'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

/* Types Imports */
type IProps = {
  dynamicRoute: string
}

const AddStockAdjustment: React.FC<IProps> = props => {
  /* Params */
  const { dynamicRoute } = props

  /* Hooks */
  const dispatch = useAppDispatch()

  /* Effects */
  useEffect(() => {
    dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(true))
    return () => dispatch(CoreMultiEcosystemActions.setChangeSiteButtonDisableState(false))
  }, [dispatch])

  return (
    <StockAdjustmentContextProvider>
      <AddPageWrapper dynamicRoute={dynamicRoute} />
    </StockAdjustmentContextProvider>
  )
}

export default AddStockAdjustment
