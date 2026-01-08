import React, { useMemo, useState, useCallback } from 'react'
import { MRT_Column } from 'material-react-table'
import { Box, InputAdornment, FormControl, TextField } from '@mui/material'
import { Close } from '@mui/icons-material'
import {
  IListColumnAccount,
  IListColumnAnalyticAccount,
  IListColumnCompany,
  IListColumnJournal,
  IListColumnPaymentTerms,
  IListColumnProduct,
  IListColumnProductCategory,
  IListColumnTax,
  IListColumnUom,
  IListColumnPartner,
  IListColumnWarehouse
} from 'src/types'

interface IProps {
  column:
    | MRT_Column<IListColumnProduct>
    | MRT_Column<IListColumnProductCategory>
    | MRT_Column<IListColumnTax>
    | MRT_Column<IListColumnCompany>
    | MRT_Column<IListColumnPartner>
    | MRT_Column<IListColumnAnalyticAccount>
    | MRT_Column<IListColumnJournal>
    | MRT_Column<IListColumnAccount>
    | MRT_Column<IListColumnPaymentTerms>
    | MRT_Column<IListColumnUom>
    | MRT_Column<IListColumnWarehouse>
  placeholder: string
}

export function ColumnFilterInteger(props: IProps) {
  const { column, placeholder } = props

  const [columnFilterInteger, setFilterInteger] = useState<number | string>('')

  const validationColor = useCallback(() => {
    return columnFilterInteger ? true : false
  }, [columnFilterInteger])

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline' }}>
        <FormControl fullWidth>
          <TextField
            id={`${column.id}`}
            variant='standard'
            value={columnFilterInteger === '' ? '' : columnFilterInteger}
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
