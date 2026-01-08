/* React Imports */
import React, { useCallback } from 'react'

/** MUI Imports */
import { Button, Box, Typography } from '@mui/material'
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import { useFieldArray, useFormContext } from 'react-hook-form'
import { ReturnForm } from 'src/components'

/* Type Imports */
import type { IProps } from './types'
import { IReturnListForm } from 'src/types'

const ReturnList: React.FC<IProps> = props => {
  const { options, indexSelected, availableOptExpDate, isHasExp, isMaintainExp, selectedProduct } = props

  /* Hooks */
  const { control, watch } = useFormContext()
  const { fields, remove, append, replace } = useFieldArray({
    name: `productList.${indexSelected}.returnList`,
    control
  })

  /* Functions */
  const onAddReturnItems = useCallback(() => {
    append({
      reason: null,
      qty: null,
      isDoneSubmit: false,
      expDate:
        isHasExp && isMaintainExp
          ? null
          : {
              goodsReceivePurchaseOrderProductId: selectedProduct?.goodsReceivePurchaseOrderProductId,
              expiredDate: selectedProduct?.expiredDate,
              qtyAvailable: selectedProduct?.qtyReturned
            },
      isUpdated:
        watch(`productList.${indexSelected}.returnList`).filter((el: IReturnListForm) => el.isDoneSubmit).length > 0
          ? true
          : false
    })
  }, [
    append,
    indexSelected,
    isHasExp,
    isMaintainExp,
    selectedProduct?.expiredDate,
    selectedProduct?.goodsReceivePurchaseOrderProductId,
    selectedProduct?.qtyReturned,
    watch
  ])

  const onRemove = useCallback(
    (index: number) => {
      if (fields.length === 1) {
        return replace({ reason: null, qty: null, isDoneSubmit: false })
      }
      remove(index)
    },
    [fields.length, remove, replace]
  )

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 5 }}>
        <Typography variant='h6' my={3}>
          Return Items
        </Typography>
        <Button
          variant='outlined'
          size='small'
          startIcon={<Add />}
          sx={{ backgroundColor: 'white', mt: 3 }}
          color='secondary'
          onClick={onAddReturnItems}
        >
          Add More Return Items
        </Button>
      </Box>
      {fields.map((field, index) => (
        <ReturnForm
          key={field.id}
          options={options}
          parentIndex={index}
          removeParent={onRemove}
          indexSelected={indexSelected}
          dataFields={fields}
          availableOptExpDate={availableOptExpDate}
          isHasExp={isHasExp}
          isMaintainExp={isMaintainExp}
        />
      ))}
    </>
  )
}

export default ReturnList
