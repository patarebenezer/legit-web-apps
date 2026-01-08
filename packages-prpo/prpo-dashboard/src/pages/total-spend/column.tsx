import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@prpo/utils'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<any>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'vendor_code',
    header: 'VENDOR CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
  },
  {
    accessorKey: 'vendor_name',
    header: 'VENDOR NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'whse_name',
    header: 'WHSE NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'item_prefix',
    header: 'ITEM PREFIX',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'spend',
    header: 'SPEND (RUPIAH)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'percentage',
    header: 'SPEND (%)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>().toFixed(2) : <span>-</span>)
  }
]

export default columns
