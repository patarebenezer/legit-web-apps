import React, { useMemo, useState } from 'react'
import { Box, FormControl, Autocomplete, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import {
  IListColumnAccount,
  IListColumnAnalyticAccount,
  IListColumnAnalyticPlan,
  IListColumnJournal,
  IListColumnPartner,
  IListColumnPaymentTerms,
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
    | MRT_Column<IListColumnPartner>
    | MRT_Column<IListColumnJournal>
    | MRT_Column<IListColumnPaymentTerms>
    | MRT_Column<IListColumnReason>
    | MRT_Column<IListColumnTax>
    | MRT_Column<IListColumnUom>
    | MRT_Column<IListColumnWarehouse>
  options: string[]
  placeholder: string
}

export function ColumnFilterDropdown(props: IProps) {
  const { column, options, placeholder } = props

  const [columnFilterDropdown, setFilterDropdown] = useState<string | null>(null)

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline' }}>
        <FormControl variant='standard' fullWidth>
          <Autocomplete
            ListboxProps={{ style: { maxHeight: '10rem' } }}
            value={columnFilterDropdown}
            options={options}
            onChange={(e: any) => {
              if (e.target.value === undefined) {
                setFilterDropdown(null)
                column.setFilterValue('')
              }
            }}
            onSelect={(e: any) => {
              if (options.includes(e.target.value)) {
                setFilterDropdown(e.target.value)
                column.setFilterValue(e.target.value)
              }
            }}
            renderInput={params => (
              <TextField
                {...params}
                variant='standard'
                sx={{
                  '& .MuiInput-underline:after': {
                    borderColor: '#b95b8c'
                  }
                }}
                InputLabelProps={{ shrink: true }}
                className='form-control'
                placeholder={placeholder}
              />
            )}
          />
        </FormControl>
      </Box>
    )
  }, [column, columnFilterDropdown, options, placeholder])

  return renderMain
}

export default ColumnFilterDropdown
