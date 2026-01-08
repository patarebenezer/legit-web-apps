import React, { useMemo, useState } from 'react'
import { Box, FormControl, Autocomplete, TextField } from '@mui/material'
import { MRT_Column } from 'material-react-table'
import {
  IListColumnPOHead,
  IListColumnPODetail,
  IListColumnPOReturHead,
  IListColumnPOReturDetail,
  IListColumnPOClose
} from 'src/types'
import { isString } from 'lodash'

interface IProps {
  column:
    | MRT_Column<IListColumnPOHead>
    | MRT_Column<IListColumnPODetail>
    | MRT_Column<IListColumnPOReturHead>
    | MRT_Column<IListColumnPOReturDetail>
    | MRT_Column<IListColumnPOClose>
  value?: boolean | string
  options: string[]
  placeholder: string
}

export function ColumnFilterDropdown(props: IProps) {
  const { column, value, options, placeholder } = props

  const [columnFilterDropdown, setFilterDropdown] = useState<string | boolean | null | undefined>(value)

  const renderMain = useMemo(() => {
    return (
      <Box sx={{ alignItems: 'baseline' }}>
        <FormControl variant='standard' fullWidth>
          <Autocomplete
            ListboxProps={{ style: { maxHeight: '10rem' } }}
            value={
              isString(columnFilterDropdown) && columnFilterDropdown !== ''
                ? columnFilterDropdown
                : columnFilterDropdown === true
                ? 'Sent'
                : columnFilterDropdown === false
                ? 'Not Sent'
                : null
            }
            options={options}
            onInputChange={(_: any, value: any) => {
              if (value === '') {
                setFilterDropdown(null)
                column.setFilterValue('')
              } else if (options.includes(value)) {
                setFilterDropdown(value)
                column.setFilterValue(value)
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
                className='form-control'
                placeholder={placeholder}
                InputLabelProps={{ shrink: true }}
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
