/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListDataTable } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListDataTable>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Transaction Date',
    accessorKey: 'date',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.date ? dayjs(originalRow.date).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Document Number',
    accessorKey: 'document',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Ref Document Number',
    accessorKey: 'ref',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Origin',
    accessorKey: 'origin',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Destination',
    accessorKey: 'destination',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Item Code',
    accessorKey: 'code'
  },
  {
    header: 'Item Name',
    accessorKey: 'name'
  },
  {
    header: 'Expired Date',
    accessorKey: 'expired',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.expired ? dayjs(originalRow.expired).format('DD MMM YYYY') : '-')
  },

  {
    header: 'UOM',
    accessorKey: 'uom'
  },
  {
    header: 'Transit Qty',
    accessorKey: 'qty',
    accessorFn: originalRow =>
      originalRow.qty ? numericFormatter(originalRow.qty.toString(), { decimalScale: 3, thousandSeparator: ',' }) : '-'
  }
]

export default columns
