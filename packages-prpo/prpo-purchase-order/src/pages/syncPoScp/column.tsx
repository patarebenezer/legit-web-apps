import { MRT_ColumnDef } from 'material-react-table'
import { IListSyncPoScp } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (showDetail: (_row: IListSyncPoScp) => void, params: any): MRT_ColumnDef<IListSyncPoScp>[] => [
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
    // enableColumnFilter: false
  },
  {
    accessorKey: 'po_num_desc',
    header: 'PO NUM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'count_po_line_sabre',
    header: 'COUNT PO LINE SABRE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'sync_status',
    header: 'Sync Status',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span
          style={{
            backgroundColor: `${row.original.sync_status === 'Sync In Progress' ? '#fcd703' : '#FF4D48'}`,
            padding: '5px',
            borderRadius: '5px',
            color: 'white'
          }}
        >
          {cell.getValue<string>()}
        </span>
      ) : (
        <span>-</span>
      ),
    size: 10
    // enableColumnFilter: false
  }
]

export default columns
