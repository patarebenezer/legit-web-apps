/* React Imports */
import React, { useState, useEffect } from 'react'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import { TextField } from '@mui/material'
import { NumericFormat } from 'react-number-format'
import { InputAdornment } from '@mui/material'
import { useAdjustGrandTotal } from 'src/hooks'

/* Icon Imports */
import { Sync } from '@mui/icons-material'

/* Type Imports */
import type { IProps, InputComponentProps } from './types'

const InputComponent: React.FC<InputComponentProps> = props => {
  const { defaultValue, loading = false, onFloatValueChange } = props

  /* States */
  const [value, setValue] = useState(defaultValue ?? '')

  /* Effects */
  useEffect(() => {
    setValue(defaultValue ?? '')
  }, [defaultValue])

  return (
    <NumericFormat
      fullWidth
      disabled={loading}
      size='small'
      value={value}
      InputProps={
        loading
          ? {
              endAdornment: (
                <InputAdornment position='end'>
                  <Sync />
                </InputAdornment>
              )
            }
          : undefined
      }
      decimalScale={2}
      thousandSeparator=','
      allowNegative={false}
      customInput={TextField}
      onValueChange={({ floatValue }) => {
        setValue(floatValue ?? '')
        onFloatValueChange?.(floatValue)
      }}
    />
  )
}

const AnalyzeForecastGrandTotalInputColumn: React.FC<IProps> = props => {
  const { id, itemCode, unitOfMeasure, defaultValue, onStartUpdateQuantity, onFinishUpdateQuantity } = props

  /* States */
  const [value, setValue] = useState(defaultValue ?? '')

  /* Mutations */
  const { mutateAsync: adjustGrandTotal, isLoading: isAdjustingGrandTotal } = useAdjustGrandTotal()

  /* Functions */
  const handleInputChange = debounce(async (value: number | '') => {
    setValue(value)
    if (value === '') {
      return
    }
    try {
      onStartUpdateQuantity?.()
      const response = await adjustGrandTotal({
        analyzeId: id,
        data: [
          {
            itemCode,
            unitOfMeasure,
            qty: value
          }
        ]
      })
      setValue(response.data[0].after)
    } catch (error) {
      setValue((defaultValue as number) ?? '')
    } finally {
      onFinishUpdateQuantity?.()
    }
  }, 1000)

  /* Effects */
  useEffect(() => {
    setValue(defaultValue ?? '')
  }, [defaultValue])

  return (
    <InputComponent
      defaultValue={value}
      onFloatValueChange={value => handleInputChange(value ?? '')}
      loading={isAdjustingGrandTotal}
    />
  )
}

export default AnalyzeForecastGrandTotalInputColumn
