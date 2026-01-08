import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnJournalDetail } from 'src/types'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'
import moment from 'moment'

const columns = (): MRT_ColumnDef<IListColumnJournalDetail>[] => [
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Item Code' />
  },
  {
    accessorKey: 'product_code',
    header: 'Product Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Product Code' />
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Amount' />
  },
  {
    accessorKey: 'region',
    header: 'Region',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Region' />
  },
  {
    accessorKey: 'brand',
    header: 'Brand',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Brand' />
  },
  {
    accessorKey: 'outlet',
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Outlet' />
  },
  {
    accessorKey: 'is_stock_opname_plus',
    header: 'Stock Opname',
    Cell: ({ cell }) =>
      cell.getValue<boolean>() === true ? 'true' : cell.getValue<boolean>() === false ? 'false' : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDropdown column={column} options={['true', 'false']} placeholder={'Filter by Stock Opname'} />
    )
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => <ColumnFilterDate column={column} columnId={column.id} value={['', '']} />
  },
  {
    accessorKey: 'created_by',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Created By' />
  }
]

export default columns
