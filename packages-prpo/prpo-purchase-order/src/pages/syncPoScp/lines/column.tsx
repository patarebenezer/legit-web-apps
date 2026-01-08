import { MRT_ColumnDef } from 'material-react-table'
import { IListSyncPoScpLines } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListSyncPoScpLines>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'site_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'po_num_desc',
    header: 'Po Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_desc',
    header: 'Item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  }
]

export default columns
