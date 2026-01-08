import React, { useMemo, useState } from 'react'
import { Box, FormControl, Autocomplete, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import { IListColumnScheduler } from 'src/types'

interface IProps {
  column: MRT_Column<IListColumnScheduler>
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
