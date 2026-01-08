import { MRT_ColumnDef } from 'material-react-table'
import moment from 'moment'
import { CoreUtilsNumbro } from '@prpo/utils'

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
    accessorKey: 'rfq_num_desc',
    header: 'Rfq Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'rfq_line',
    header: 'RFQ Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 25
  },
  {
    header: 'Vendor',
    Cell: ({ row }) =>
      row.original.vendor_code ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'after_discount',
    header: 'Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    enableColumnFilter: false,
    size: 130
  },
  {
    accessorKey: 'vendor_qty',
    header: 'Qty',
    muiTableBodyCellProps: {
      align: 'center'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'vendor_curr',
    header: 'Currency',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'created_by.username',
    header: 'Ceated By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'created_date',
    header: 'Created Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
    enableColumnFilter: false
  }
]

export default columns
