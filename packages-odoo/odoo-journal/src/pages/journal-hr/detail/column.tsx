import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnHrPcTrxDetail } from 'src/types'
import { ColumnFilterDate, ColumnFilterNumber, ColumnFilterString } from 'src/components'
import moment from 'moment'

const columns = (): MRT_ColumnDef<IListColumnHrPcTrxDetail>[] => [
  {
    accessorKey: 'account_code_debit',
    header: 'Account Debit',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Account Debit' />
  },
  {
    accessorKey: 'account_code_credit',
    header: 'Account Credit',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Account Credit' />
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
    accessorKey: 'amount_debit',
    header: 'Amount Debit',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Amount Debit' />
  },
  {
    accessorKey: 'amount_credit',
    header: 'Amount Credit',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Amount Credit' />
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
