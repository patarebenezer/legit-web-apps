import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<any>[] => [
  // {
  //   header: 'No',
  //   Cell: ({ row }) => <>{row.index + 1 + params?.data?.length * (params?.currentPage - 1)}</>,
  //   enableColumnFilter: false,
  //   size: 10
  // },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'item_desc',
    header: 'Item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 100
  },
  {
    accessorKey: 'str_line_status_purchasing',
    header: 'Req Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'str_line_status_user',
    header: 'Status User',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  }
]

export default columns
