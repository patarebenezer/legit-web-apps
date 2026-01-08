/* React Imports */
import React, { FC, useState } from 'react'

/* Custom Compoenents */
import { AddItemQty, EditViewPage } from 'src/components'

/* Third Party Imports */
import { useStockAdjustmentContext } from 'src/hooks'
import { FormProvider, useForm } from 'react-hook-form'

/* Types Imports */
import { IFormEdit } from 'src/types'

type IProps = {
  inventoryAdjustmentId: string
}

const EditPageWrapper: FC<IProps> = props => {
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
  const useFormMethods = useForm<IFormEdit>({
    defaultValues: {
      productListInventories: [],
      warehouse: '',
      date: '',
      remarks: '',
      status: '',
      inventoryAdjustmentNumber: ''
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
        <EditViewPage inventoryAdjustmentId={inventoryAdjustmentId} onFuncSetExpiredDate={onFuncSetExpiredDate} />
      )}
    </FormProvider>
  )
}

export default EditPageWrapper
