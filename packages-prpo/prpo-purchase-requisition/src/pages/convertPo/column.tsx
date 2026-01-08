import { MRT_ColumnDef } from 'material-react-table'
// import { IListPrHead } from '../../types'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
// 'Pr Req', 'Line', 'Item', 'Po Num', 'Po Desc', 'Release', 'Vendor', 'Message'
const columns = (params: any): MRT_ColumnDef<any>[] => [
  // {
  //   header: 'No',
  //   Cell: ({ row }) => <>{row.index + 1}</>,
  //   enableColumnFilter: false,
  //   size: 10
  // },
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'item_code',
    header: 'Item Desc',
    Cell: ({ row }) => (
      <>
        <span>
          {row.original.item_code} - {row.original.item_desc}
        </span>
      </>
    ),
    // enableColumnFilter: false,
    size: 120
  },
  {
    accessorKey: 'po_num_desc',
    header: 'PO Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'update_date',
    header: 'Release',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <span>
          {cell.getValue<string>() === '0001-01-01T00:00:00'
            ? '-'
            : moment(cell.getValue<string>()).format('DD-MM-YYYY')}
        </span>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 70
  },
  {
    accessorKey: 'vendor_code',
    header: 'Vendor',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{cell.getValue<string>() + ' - ' + row.original.vendor_name}</span>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 120
  },
  {
    header: 'Message',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  }
  // {
  //   accessorKey: 'document_date',
  //   header: 'Document Date',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
  //   enableColumnFilter: false
  // }
]

export default columns
