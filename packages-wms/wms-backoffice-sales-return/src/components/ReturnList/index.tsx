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

const ReturnList: React.FC<IProps> = props => {
  const { options, disablEdButtonRemove, detailProductApi, onSelectOption, onUnselectOption } = props

  /* Hooks */
  const { reset } = useFormContext()
  const { fields, remove, append } = useFieldArray({ name: 'returnList' })

  /* Functions */
  const onAddReturnItems = useCallback(() => {
    append({ reason: null, qty: null, isDoneSubmit: false })
  }, [append])

  const onRemove = useCallback(
    (index: number) => {
      if (fields.length === 1) {
        return reset(formValues => ({
          ...formValues,
          returnList: [{ reason: null, qty: null, isDoneSubmit: false }]
        }))
      }
      remove(index)
    },
    [fields.length, remove, reset]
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
          onSelectOption={onSelectOption}
          onUnselectOption={onUnselectOption}
          options={options}
          parentIndex={index}
          removeParent={onRemove}
          disablEdButtonRemove={disablEdButtonRemove}
          detailProductApi={detailProductApi}
        />
      ))}
    </>
  )
}

export default ReturnList
