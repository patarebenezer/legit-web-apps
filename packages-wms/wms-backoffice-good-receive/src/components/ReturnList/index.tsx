/* React Imports */
import React, { useState, useEffect, useCallback } from 'react'

/* MUI Imports */
import { CardContent, CardActions, Button } from '@mui/material'

/* Icon Imports */
import { Add } from '@mui/icons-material'

/* Third Party Imports */
import { useFormContext, useFieldArray } from 'react-hook-form'
import { ReturnForm } from 'src/components'

/* Type Imports */
import type { IProps } from './types'
import type { IPropsReturnGoodsReceiveFormInput } from 'src/types'

const ReturnList: React.FC<IProps> = props => {
  const { disabled = false, canManage, options, initialSelectedOptions } = props

  /* States */
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  /* Hooks */
  const { control } = useFormContext<IPropsReturnGoodsReceiveFormInput>()
  const { fields, append, remove } = useFieldArray({ control, name: 'returnList' })

  /* Functions */
  const onSelectOption = (value: string) => setSelectedOptions(prev => [...prev, value])
  const onUnselectOption = useCallback((value?: string) => {
    value && setSelectedOptions(prev => prev.filter(option => option !== value))
  }, [])

  /* useEffect */
  useEffect(() => {
    initialSelectedOptions?.length && setSelectedOptions([...initialSelectedOptions])
  }, [initialSelectedOptions])

  /* Variables */
  const availableOptions = options.filter(option => !selectedOptions.includes(option.name))

  return (
    <>
      <CardContent>
        {fields.map((field, index) => (
          <ReturnForm
            key={field.id}
            field={field}
            canManage={canManage}
            onSelectOption={onSelectOption}
            onUnselectOption={onUnselectOption}
            options={availableOptions}
            parentIndex={index}
            removeParent={remove}
            disabled={disabled}
            initialSelectedOptions={initialSelectedOptions}
          />
        ))}
      </CardContent>
      {canManage ? (
        <CardActions>
          <Button
            fullWidth
            variant='outlined'
            color='secondary'
            startIcon={<Add />}
            disabled={!canManage || disabled || fields?.length === options?.length}
            onClick={() => append({ reason: null, qtyReturn: '' })}
          >
            Add More Return Category
          </Button>
        </CardActions>
      ) : null}
    </>
  )
}

export default ReturnList
