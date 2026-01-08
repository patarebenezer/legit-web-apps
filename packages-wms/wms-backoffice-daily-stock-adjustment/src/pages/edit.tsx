/* React Imports */
import React, { useEffect } from 'react'

/* Third Party Imports */
import StockAdjustmentContextProvider from 'src/context/StockAdjustment'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { EditPageWrapper } from 'src/components'
import { CoreMultiEcosystemActions } from '@wms-backoffice/multi-ecosystem'

/* Types Import */
interface IProps {
  inventoryAdjustmentId: string
}

const EditPage: React.FC<IProps> = props => {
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
      <EditPageWrapper inventoryAdjustmentId={inventoryAdjustmentId} />
    </StockAdjustmentContextProvider>
  )
}

export default EditPage
