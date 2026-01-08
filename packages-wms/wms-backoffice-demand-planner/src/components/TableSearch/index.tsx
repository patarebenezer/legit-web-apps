/* React Imports */
import React, { useState, useEffect } from 'react'

/* MUI Imports */
import { IconButton, InputAdornment, TextField } from '@mui/material'

/* Icon Imports */
import { Close, Search } from '@mui/icons-material'

/* Type Imports */
import type { IProps } from './types'

const TableSearch: React.FC<IProps> = props => {
  const { value: defaultValue, onValueChange, onClear, ...rest } = props

  /* States */
  const [value, setValue] = useState(defaultValue ?? '')

  /* Effects */
  useEffect(() => {
    setValue(defaultValue ?? '')
  }, [defaultValue])

  return (
    <TextField
      fullWidth
      placeholder='Search menu here'
      sx={{ maxWidth: { md: '50%' } }}
      value={value}
      onChange={e => {
        setValue(e.target.value)
        onValueChange?.(e.target.value)
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position='start'>
            <Search />
          </InputAdornment>
        ),
        endAdornment: value ? (
          <IconButton
            onClick={() => {
              setValue('')
              onClear?.()
            }}
          >
            <Close />
          </IconButton>
        ) : undefined
      }}
      {...rest}
    />
  )
}

export default TableSearch
