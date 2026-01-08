import { MRT_ColumnDef } from 'material-react-table'
import { IListPoAtoApprovalHead } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListPoAtoApprovalHead>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'site_code',
    header: 'SITE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
  },
  {
    accessorKey: 'po_num_desc',
    header: 'PO NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
  },
  {
    accessorKey: 'count_line',
    header: 'COUNT PO LINE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 10
  }
]

export default columns
