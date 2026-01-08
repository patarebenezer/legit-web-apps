import React, { useMemo, useState, useCallback } from 'react'
import { Box, FormControl, InputAdornment, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import { Close } from '@mui/icons-material'
import {
  IListColumnAccount,
  IListColumnAnalyticAccount,
  IListColumnAnalyticPlan,
  IListColumnCompany,
  IListColumnJournal,
  IListColumnPartner,
  IListColumnPaymentTerms,
  IListColumnProduct,
  IListColumnProductCategory,
  IListColumnReason,
  IListColumnTax,
  IListColumnUom,
  IListColumnWarehouse
} from 'src/types'

interface IProps {
  column:
    | MRT_Column<IListColumnAccount>
    | MRT_Column<IListColumnAnalyticAccount>
    | MRT_Column<IListColumnAnalyticPlan>
    | MRT_Column<IListColumnCompany>
    | MRT_Column<IListColumnJournal>
    | MRT_Column<IListColumnPartner>
    | MRT_Column<IListColumnPaymentTerms>
    | MRT_Column<IListColumnProduct>
    | MRT_Column<IListColumnProductCategory>
    | MRT_Column<IListColumnReason>
    | MRT_Column<IListColumnTax>
    | MRT_Column<IListColumnUom>
    | MRT_Column<IListColumnWarehouse>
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
