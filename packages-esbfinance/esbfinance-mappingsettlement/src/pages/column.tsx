import { MRT_ColumnDef } from 'material-react-table'
import { IListAggregatorSattlement } from '../types'
import moment from 'moment'
import { MenuItem, Select } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any, value : any): MRT_ColumnDef<IListAggregatorSattlement>[] => [
  {
    header: 'No',
    Cell: ({ row }) => <>{row.index + 1 + params?.data?.length * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'branch',
    header: 'Branch',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false,
  },
  {
    accessorKey: 'brand',
    header: 'Brand',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>
    // enableColumnFilter: false,
  },
  {
    accessorKey: 'transaction_date',
    header: 'Sales Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'net_sales_amount',
    header: 'Net Amount',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'bank_amount',
    header: 'Bank Amount',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'difference_value',
    header: 'Difference',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'mdr_amount',
    header: 'MDR',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'promotion_amount',
    header: 'Promotion',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'mapping_status_name',
    header: 'Status',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <a className='text-primary'>{cell.getValue<string>()}</a> : <span>-</span>,
    Filter: ({ column }) => (
      <Select
        fullWidth
        size='small'
        sx={{ backgroundColor: 'white' }}
        onChange={e => {
          column.setFilterValue(e.target.value)
        }}
        value={value}
      >
        <MenuItem value={1}>Mapping by Sistem</MenuItem>
        <MenuItem value={2}>Mapping by User</MenuItem>
        <MenuItem value={3}>Unmapped</MenuItem>
      </Select>
    )
  }
]

export default columns
