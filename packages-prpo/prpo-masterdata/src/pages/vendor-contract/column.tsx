import { MRT_ColumnDef } from 'material-react-table'
import { IListMDVendorContract } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'
import moment from 'moment'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<IListMDVendorContract>[] => [
  {
    header: 'NO',
    Cell: ({ row }) => <>{row.index + 1 + params?.pageSize * (params?.currentPage - 1)}</>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'vendor_code',
    header: 'VENDOR',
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
    accessorKey: 'item_code',
    header: 'ITEM',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{cell.getValue<string>() + ' - ' + row.original.item_desc}</span>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    size: 120
  },
  {
    accessorKey: 'site_code',
    header: 'SITE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'effective_date',
    header: 'EFFECTIVE DATE',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_qty_1',
    header: 'BREAK QTY 1',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_qty_2',
    header: 'BREAK QTY 2',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_qty_3',
    header: 'BREAK QTY 3',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_qty_4',
    header: 'BREAK QTY 4',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_qty_5',
    header: 'BREAK QTY 5',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>0</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_cost_1',
    header: 'BREAK COST 1',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_cost_2',
    header: 'BREAK COST 2',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_cost_3',
    header: 'BREAK COST 3',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_cost_4',
    header: 'BREAK COST 4',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'break_cost_5',
    header: 'BREAK COST 5',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
      ) : (
        <span>0</span>
      ),
    enableColumnFilter: false,
    size: 50
  }
]

export default columns
