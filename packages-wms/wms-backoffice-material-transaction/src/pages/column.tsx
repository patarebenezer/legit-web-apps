/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListMaterialTransaction } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListMaterialTransaction>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Trans Date',
    accessorKey: 'transactionDate',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    accessorFn: originalRow =>
      originalRow.transactionDate ? dayjs(originalRow.transactionDate).format('DD MMM YYYY') : '-'
  },
  {
    header: 'Warehouse',
    accessorKey: 'warehouse'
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
    accessorKey: 'expiredDate',
    accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Ref Type',
    accessorKey: 'type'
  },
  {
    header: 'Ref Number',
    accessorKey: 'number',
    accessorFn: originalRow => originalRow.number || '-'
  },
  {
    header: 'Submit Date',
    accessorKey: 'submitDate',
    accessorFn: originalRow => (originalRow.submitDate ? dayjs(originalRow.submitDate).format('DD MMM YYYY') : '-')
  },
  {
    header: 'QTY',
    accessorKey: 'qty',
    accessorFn: originalRow => (originalRow.qty == null ? '-' : format(originalRow.qty))
  },
  {
    header: 'UOM',
    accessorKey: 'uom'
  },
  {
    header: 'Price Unit',
    accessorKey: 'unitCost',
    accessorFn: originalRow => (originalRow.unitCost == null ? '-' : format(originalRow.unitCost))
  },
  {
    header: 'Transaction Value',
    accessorKey: 'transactionValue',
    accessorFn: originalRow => {
      if (originalRow.transactionValue == null) return '-'
      if (originalRow.transactionValue >= 1000) return format(originalRow.transactionValue)
      return `(${format(originalRow.transactionValue)})`
    }
  }
]

export default columns
