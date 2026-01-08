/* React Imports */
import React, { FC, useState } from 'react'

/* Custom Compoenents */
import { ProcessStockAdjustment, AddItemQty } from 'src/components'

/* Third Party Imports */
import { useStockAdjustmentContext } from 'src/hooks'
import { FormProvider, useForm } from 'react-hook-form'

/* Types Imports */
import { IFormInput } from 'src/types'

type IProps = {
  inventoryAdjustmentId: string
}

const ProcessPageWrapper: FC<IProps> = props => {
  /* Params */
  const { inventoryAdjustmentId } = props

  /* Hooks */
  const { masterWarehouseId, selectedProduct, isAddItem } = useStockAdjustmentContext()
  const [isHasExpiredDateState, setIsHasExpiredDateState] = useState<boolean>(false)

  /** Functions */
  const onFuncSetExpiredDate = (state: boolean) => {
    setIsHasExpiredDateState(state)
  }

  /* Stores */
  const useFormMethods = useForm<IFormInput>({
    defaultValues: {
      productListInventories: []
    }
  })

  return (
    <FormProvider {...useFormMethods}>
      {selectedProduct || isAddItem ? (
        <AddItemQty
          inventoryAdjustmentId={inventoryAdjustmentId}
          isMaintainExpDate={isHasExpiredDateState}
          masterWarehouseId={masterWarehouseId}
        />
      ) : (
        <ProcessStockAdjustment
          inventoryAdjustmentId={inventoryAdjustmentId}
          onFuncSetExpiredDate={onFuncSetExpiredDate}
        />
      )}
    </FormProvider>
  )
}

export default ProcessPageWrapper
