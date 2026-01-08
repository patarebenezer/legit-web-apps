import { MRT_ColumnDef } from 'material-react-table'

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
  //   Cell: ({ row }) => <>{row.index + 1}</>,
  //   enableColumnFilter: false,
  //   size: 10
  // },
  {
    accessorKey: 'req_line',
    header: 'REQ LINE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 100
  },
  {
    accessorKey: 'qty',
    header: 'QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  }
  // {
  //   accessorKey: 'date',
  //   header: 'Date',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
  //   enableColumnFilter: false
  // }
]

export default columns
