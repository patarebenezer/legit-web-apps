/* Third Party Imports */
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'
import { numericFormatter, type NumericFormatProps } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListJobRecapitulation } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value?.toString(), { decimalScale: 2, thousandSeparator: ',', ...(configs || {}) })

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListJobRecapitulation>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Created Date',
    accessorKey: 'createdDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.createdDate ? dayjs(originalRow.createdDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Finish Date',
    accessorKey: 'finishDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow => (originalRow.finishDate ? dayjs(originalRow.finishDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Warehouse',
    accessorKey: 'warehouse'
  },
  {
    header: 'JO Number',
    accessorKey: 'joNumber'
  },
  {
    header: 'Item Code',
    accessorKey: 'itemCode'
  },
  {
    header: 'Item Name',
    accessorKey: 'itemName'
  },
  {
    header: 'Expected Qty',
    accessorKey: 'expectedQty',
    accessorFn: originalRow => (originalRow.expectedQty == null ? '-' : format(originalRow.expectedQty))
  },
  {
    header: 'Actual Qty',
    accessorKey: 'resultQty',
    accessorFn: originalRow => (originalRow.resultQty == null ? '-' : format(originalRow.resultQty))
  },
  {
    header: 'UOM',
    accessorKey: 'uom'
  },
  {
    header: 'JO Status',
    accessorKey: 'joStatus',
    accessorFn: originalRow => startCase(originalRow.joStatus.toLowerCase())
  },
  {
    header: 'Unit Cost',
    accessorKey: 'unitCost',
    accessorFn: originalRow => (originalRow.unitCost == null ? '-' : format(originalRow.unitCost))
  },
  {
    header: 'Total Price',
    accessorKey: 'totalPrice',
    accessorFn: originalRow => (originalRow.totalPrice == null ? '-' : format(originalRow.totalPrice))
  }
]

export default columns
