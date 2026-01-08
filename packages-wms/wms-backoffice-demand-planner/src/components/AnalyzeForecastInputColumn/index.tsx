/* React Imports */
import React, { useState, useEffect } from 'react'

/* Third Party Imports */
import debounce from 'lodash/debounce'
import { TextField } from '@mui/material'
import { NumericFormat } from 'react-number-format'

/* Type Imports */
import { IProps, InputComponentProps } from './types'
import { useAdjustAnalyzeQuantity } from 'src/hooks'
import { InputAdornment } from '@mui/material'
import { Sync } from '@mui/icons-material'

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

const AnalyzeForecastInputColumn: React.FC<IProps> = props => {
  const { id, itemCode, outletCode, unitOfMeasure, defaultValue, onStartUpdateQuantity, onFinishUpdateQuantity } = props

  /* Mutations */
  const { mutateAsync: adjustAnalyzeQuantity, isLoading: isAdjustingQuantity } = useAdjustAnalyzeQuantity()

  /* Functions */
  const handleInputChange = debounce(async (value: number | '') => {
    if (value === '') {
      return
    }
    try {
      onStartUpdateQuantity?.()
      await adjustAnalyzeQuantity({
        id,
        data: [
          {
            itemCode,
            outletCode,
            unitOfMeasure,
            value
          }
        ]
      })
    } catch (error) {
      // nothing
    } finally {
      onFinishUpdateQuantity?.()
    }
  }, 1000)

  return (
    <InputComponent
      defaultValue={defaultValue}
      onFloatValueChange={value => handleInputChange(value ?? '')}
      loading={isAdjustingQuantity}
    />
  )
}

export default AnalyzeForecastInputColumn
