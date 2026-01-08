import React, { useMemo, useState, useCallback } from 'react'
import { MRT_Column } from 'material-react-table'
import { Box, InputAdornment, FormControl, TextField } from '@mui/material'
import { Close } from '@mui/icons-material'
import { IListColumnSODetail, IListColumnSOHeader, IListColumnSoReturDetail } from 'src/types'

interface IProps {
  column: MRT_Column<IListColumnSODetail> | MRT_Column<IListColumnSOHeader> | MRT_Column<IListColumnSoReturDetail>
  placeholder: string
  value?: number | string
}

export function ColumnFilterInteger(props: IProps) {
  const { column, placeholder, value } = props

  const [columnFilterInteger, setFilterInteger] = useState<number | string | undefined>(value)

  const validationColor = useCallback(() => {
    return columnFilterInteger ? true : false
  }, [columnFilterInteger])

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline' }}>
        <FormControl fullWidth>
          <TextField
            variant='standard'
            value={columnFilterInteger !== '' && columnFilterInteger !== undefined ? columnFilterInteger : ''}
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
                      setFilterInteger('')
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
              if (/[0-9]/.test(e.target.value) || e.target.value === '') {
                setFilterInteger(e.target.value)
                column.setFilterValue(e.target.value)
              }
            }}
          />
        </FormControl>
      </Box>
    )
  }, [column, columnFilterInteger, placeholder, validationColor])

  return renderMain
}

export default ColumnFilterInteger
