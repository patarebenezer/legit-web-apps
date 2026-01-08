/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListInventoryBalance } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListInventoryBalance>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Warehouse Name',
    accessorKey: 'warehouse',
    accessorFn: originalRow => originalRow.warehouse || '-'
  },
  {
    header: 'Item Code',
    accessorKey: 'code',
    accessorFn: originalRow => originalRow.code || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'name',
    accessorFn: originalRow => originalRow.name || '-'
  },
  {
    header: 'Stock Location',
    accessorKey: 'location',
    accessorFn: originalRow => originalRow.location || '-'
  },
  {
    header: 'Expired Date',
    accessorKey: 'expiredDate',
    accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MM YYYY') : '-')
  },
  {
    header: 'Basket Number',
    accessorKey: 'bucketCode',
    accessorFn: originalRow => originalRow.bucketCode || '-'
  },
  {
    header: 'Qty On Hand',
    accessorKey: 'qty',
    accessorFn: originalRow => numericFormatter(originalRow.qty.toString(), { decimalScale: 3, thousandSeparator: ',' })
  },
  {
    header: 'UOM',
    accessorKey: 'unitOfMeasureName',
    accessorFn: originalRow => originalRow.unitOfMeasureName || '-'
  },
  {
    header: 'Unit Cost',
    accessorKey: 'unitCost',
    accessorFn: originalRow =>
      originalRow.unitCost
        ? numericFormatter(originalRow.unitCost.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  },
  {
    header: 'Total Cost',
    accessorKey: 'totalCost',
    accessorFn: originalRow =>
      originalRow.totalCost
        ? numericFormatter(originalRow.totalCost.toString(), { decimalScale: 3, thousandSeparator: ',' })
        : '-'
  }
]

export default columns
