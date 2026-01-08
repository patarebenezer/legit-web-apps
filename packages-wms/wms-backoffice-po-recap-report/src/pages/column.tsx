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
    header: 'Create Date',
    accessorKey: 'createdDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.createdDate ? dayjs(originalRow.createdDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Eta Date',
    accessorKey: 'etaDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.etaDate ? dayjs(originalRow.etaDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Warehouse',
    accessorKey: 'warehouse',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'PO No',
    accessorKey: 'poNumber',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'GR No',
    accessorKey: 'grNumber',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Gr Date',
    accessorKey: 'grDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.grDate ? dayjs(originalRow.grDate).format('DD MMM YYYY') : '-')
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
    header: 'Vendor',
    accessorKey: 'vendorName',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'QTY Po',
    accessorKey: 'poQty',
    accessorFn: originalRow =>
      originalRow.poQty
        ? numericFormatter(originalRow.poQty.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'QTY GR',
    accessorKey: 'grQty',
    accessorFn: originalRow =>
      originalRow.grQty
        ? numericFormatter(originalRow.grQty.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'UOM',
    accessorKey: 'unitOfMeasureName'
  },
  {
    header: 'PO Status',
    accessorKey: 'poStatus',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'GR Status',
    accessorKey: 'grStatus',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
