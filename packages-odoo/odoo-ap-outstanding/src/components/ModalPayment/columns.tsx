import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@odoo/utils'
import { FormControl, TextField } from '@mui/material'

const columns = (handleChange: (_index: number, _val: string) => void): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'po_num',
    header: 'PO Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'ref',
    header: 'Ref',
    Cell: ({ cell, row }) => (
      <FormControl fullWidth sx={{ background: 'white', borderRadius: '8px' }}>
        <TextField
          id='ref'
          type='text'
          size='small'
          value={row.original.voucher_no}
          defaultValue={row.original.voucher_no}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '&.Mui-focused fieldset': {
                borderColor: '#b95b8c'
              }
            }
          }}
          InputLabelProps={{ color: 'secondary' }}
          onChange={e => handleChange(row.index, e.target.value)}
          className='form-control'
        />
      </FormControl>
    )
  },
  {
    accessorKey: 'subtotal_price',
    header: 'Total',
    Cell: ({ cell }) =>
      cell.getValue<number>() ? (
        CoreUtilsNumbro.default.formatCurrency(Number(cell.getValue<number>()).toFixed(2))
      ) : (
        <span>0</span>
      ),
    muiTableHeadCellProps: {
      align: 'center'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    size: 100
  }
]

export default columns
