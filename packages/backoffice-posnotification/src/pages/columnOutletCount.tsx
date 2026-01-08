import { MRT_ColumnDef } from 'material-react-table'
import { RowListOutletCount } from '../types'

const columnOutletCount = (pageIndex: number, pageSize: number): MRT_ColumnDef<RowListOutletCount>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    accessorKey: 'name',
    header: 'Outlet Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  }
]

export default columnOutletCount
