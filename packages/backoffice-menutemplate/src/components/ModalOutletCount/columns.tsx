import { MRT_ColumnDef } from 'material-react-table'
import { IListOutletCount } from 'src/types'

export const columns = (pageIndex: number, pageSize: number): MRT_ColumnDef<IListOutletCount>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet Name'
  }
]
