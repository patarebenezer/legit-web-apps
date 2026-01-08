/* React Imports */
import React, { FC, useState } from 'react'

/* Custom Compoenents */
import { CKViewAdd, AddItemQty } from 'src/components'

/* Third Party Imports */
import { useStockAdjustmentContext } from 'src/hooks'
import { FormProvider, useForm } from 'react-hook-form'

/* Types Imports */
import { IFormInput } from 'src/types'

type IProps = {
  dynamicRoute: string
}

const AddPageWrapper: FC<IProps> = props => {
  /* Params */
  const { dynamicRoute } = props

  /* Hooks */
  const { masterWarehouseId, selectedProduct, isAddItem, adjustmentId } = useStockAdjustmentContext()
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
          inventoryAdjustmentId={adjustmentId}
          isMaintainExpDate={isHasExpiredDateState}
          masterWarehouseId={masterWarehouseId}
        />
      ) : (
        <CKViewAdd dynamicRoute={dynamicRoute} onFuncSetExpiredDate={onFuncSetExpiredDate} />
      )}
    </FormProvider>
  )
}

export default AddPageWrapper
