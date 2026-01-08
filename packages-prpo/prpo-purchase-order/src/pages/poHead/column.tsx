import { MRT_ColumnDef } from 'material-react-table'
import { IListPrHead } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<any>[] => [
  {
    header: 'No',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'po_num_desc',
    header: 'PO Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    header: 'Vendor',
    accessorKey: 'vendor_code',
    Cell: ({ row }) =>
      row.original.vendor_code ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'whse_code',
    header: 'Whse Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'po_status_name',
    header: 'Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'po_price',
    header: 'PO Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'po_date',
    header: 'Document Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    enableColumnFilter: false
  }
]

export default columns
