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
    size: 60
  },
  {
    accessorKey: 'vendor_name',
    header: 'VENDOR NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
  },
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
  },
  {
    accessorKey: 'item_desc',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
  },
  {
    accessorKey: 'whse_name',
    header: 'WHSE NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
  },
  {
    accessorKey: 'item_prefix',
    header: 'ITEM PREFIX',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
  },
  {
    accessorKey: 'week',
    header: 'CURRENT WEEK',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'weekBefore',
    header: 'PREVIOUS WEEK',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'subtotalWeek',
    header: 'WOW CHANGES (ABS)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'percentageWeek',
    header: 'WOW CHANGES (%)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>().toFixed(2) : <span>0</span>),
    size: 50
  },
  {
    accessorKey: 'month',
    header: 'CURRENT MONTH',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'monthBefore',
    header: 'PREVIOUS MONTH',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'subtotalMonth',
    header: 'MOM CHANGES (ABS)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) =>
      cell.getValue<number>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
  },
  {
    accessorKey: 'percentageMonth',
    header: 'MOM CHANGES (%)',
    muiTableBodyCellProps: { align: 'right' },
    muiTableHeadCellProps: { align: 'right' },
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>().toFixed(2) : <span>0</span>),
    size: 50
  }
]

export default columns
