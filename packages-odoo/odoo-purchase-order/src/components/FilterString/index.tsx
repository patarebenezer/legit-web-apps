import React, { useMemo, useState, useCallback } from 'react'
import { Box, InputAdornment, FormControl, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import { Close } from '@mui/icons-material'
import {
  IListColumnPOHead,
  IListColumnPODetail,
  IListColumnPOReturHead,
  IListColumnPOClose,
  IListColumnPOReturDetail
} from 'src/types'

interface IProps {
  column:
    | MRT_Column<IListColumnPOHead>
    | MRT_Column<IListColumnPODetail>
    | MRT_Column<IListColumnPOReturHead>
    | MRT_Column<IListColumnPOClose>
    | MRT_Column<IListColumnPOReturDetail>
  placeholder: string
  value?: string
}

export function ColumnFilterString(props: IProps) {
  const { column, placeholder, value } = props

  const [columnFilterString, setFilterString] = useState<string | undefined>(value)

  const validationColor = useCallback(() => {
    return columnFilterString ? true : false
  }, [columnFilterString])

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline' }}>
        <FormControl variant='standard' fullWidth>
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
