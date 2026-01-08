import React, { useMemo, useState, useCallback } from 'react'
import { Box, FormControl, InputAdornment, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import { Close } from '@mui/icons-material'
import { dataResponseBill, dataResponsePayment } from 'src/types'

interface IProps {
  column: MRT_Column<dataResponsePayment> | MRT_Column<dataResponseBill> | any
  placeholder: string
}

export function ColumnFilterString(props: IProps) {
  const { column, placeholder } = props

  const [columnFilterString, setFilterString] = useState<string>('')

  const validationColor = useCallback(() => {
    return columnFilterString ? true : false
  }, [columnFilterString])

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline', display: 'flex', flexWrap: 'wrap' }}>
        <FormControl fullWidth>
          <TextField
            variant='standard'
            value={columnFilterString !== undefined ? columnFilterString : ''}
            placeholder={placeholder}
            sx={{
              '& .MuiInput-underline:after': {
                borderColor: '#b95b8c'
              }
            }}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <Close
                    onClick={() => {
                      setFilterString('')
                      column.setFilterValue('')
                    }}
                    sx={{
                      color: validationColor() ? '#999CA8' : '#B9BAC4',
                      cursor: validationColor() ? 'pointer' : 'default'
                    }}
                  />
                </InputAdornment>
              )
            }}
            onChange={e => {
              setFilterString(e.target.value)
              column.setFilterValue(e.target.value)
            }}
          />
        </FormControl>
      </Box>
    )
  }, [column, columnFilterString, placeholder, validationColor])

  return renderMain
}

export default ColumnFilterString
