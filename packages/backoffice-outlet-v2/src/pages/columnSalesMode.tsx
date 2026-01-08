import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IPropsSalesMode } from '../types'
import { TextField, Box, Checkbox, InputAdornment } from '@mui/material'
import { NumericFormat } from 'react-number-format'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnSalesMode = (
  onChangeOtherTaxValue: (_values: number | undefined, _row: MRT_Row<IPropsSalesMode>) => void,
  onChangeIsOtherTaxInclude: (_values: boolean, _row: MRT_Row<IPropsSalesMode>) => void
): MRT_ColumnDef<IPropsSalesMode>[] => [
  {
    accessorKey: 'salesModeId',
    header: 'ID.',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'salesModeName',
    header: 'Sales Mode Name',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brandName',
    header: 'Brand Name',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'taxValue',
    header: 'Tax Value',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? `${cell.getValue<string>()} %` : <span>0 %</span>)
  },
  {
    accessorKey: 'otherTaxValue',
    header: 'Service Charge',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell, row }) => (
      <NumericFormat
        size='small'
        label='Service Charge'
        placeholder='Service Charge'
        customInput={TextField}
        onValueChange={val => onChangeOtherTaxValue(val.floatValue, row)}
        thousandSeparator='.'
        decimalSeparator=','
        InputLabelProps={{
          shrink: true
        }}
        InputProps={{
          endAdornment: <InputAdornment position='end'>%</InputAdornment>
        }}
        defaultValue={cell.getValue<number>() ?? 0}
        fullWidth
        color='error'
      />
    )
  },
  {
    accessorKey: 'otherTaxIncludeInTax',
    header: 'Other Tax Include In Tax',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell, row }) => (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          borderRadius: 1,
          border: '1px solid',
          borderColor: '#d8d8dd',
          width: '100%'
        }}
      >
        <Checkbox
          defaultChecked={cell.getValue<boolean>()}
          onChange={e => onChangeIsOtherTaxInclude(e.target.checked, row)}
        />
      </Box>
    )
  }
]

export default columnSalesMode
