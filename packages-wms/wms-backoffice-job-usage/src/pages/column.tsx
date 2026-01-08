/* Third Party Imports */
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'
import { numericFormatter, type NumericFormatProps } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListJobUsage } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number, configs?: NumericFormatProps) =>
  numericFormatter(value.toString(), { decimalScale: 2, thousandSeparator: ',', ...(configs || {}) })

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListJobUsage>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'JO Date',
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
    accessorKey: 'warehouse',
    accessorFn: originalRow => originalRow.warehouse || '-'
  },
  {
    header: 'JO Number',
    accessorKey: 'joNumber',
    accessorFn: originalRow => originalRow.joNumber || '-'
  },
  {
    header: 'Item Code',
    accessorKey: 'itemCode',
    accessorFn: originalRow => originalRow.itemCode || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'itemName',
    accessorFn: originalRow => originalRow.itemName || '-'
  },
  {
    header: 'Expected QTY',
    accessorKey: 'expectedQty',
    accessorFn: originalRow => (originalRow.expectedQty == null ? '-' : format(originalRow.expectedQty))
  },
  {
    header: 'Result QTY',
    accessorKey: 'resultQty',
    accessorFn: originalRow => (originalRow.resultQty == null ? '-' : format(originalRow.resultQty))
  },
  {
    header: 'UOM',
    accessorKey: 'uomItem',
    accessorFn: originalRow => originalRow.uomItem || '-'
  },
  {
    header: 'Material Code',
    accessorKey: 'materialCode',
    accessorFn: originalRow => originalRow.materialCode || '-'
  },
  {
    header: 'Material Name',
    accessorKey: 'materialName',
    accessorFn: originalRow => originalRow.materialName || '-'
  },
  {
    header: 'QTY BOM',
    accessorKey: 'qtyBom',
    accessorFn: originalRow => (originalRow.qtyBom == null ? '-' : format(originalRow.qtyBom))
  },
  {
    header: 'QTY Scaling',
    accessorKey: 'qtyScaling',
    accessorFn: originalRow => (originalRow.qtyScaling == null ? '-' : format(originalRow.qtyScaling))
  },
  {
    header: 'QTY Extra',
    accessorKey: 'qtyExtra',
    accessorFn: originalRow => (originalRow.qtyExtra == null ? '-' : format(originalRow.qtyExtra))
  },
  {
    header: 'Reason Extra',
    accessorKey: 'reason',
    accessorFn: originalRow => originalRow.reason || '-'
  },
  {
    header: 'UOM',
    accessorKey: 'uomMaterial',
    accessorFn: originalRow => originalRow.uomMaterial || '-'
  },
  {
    header: 'JO Status',
    accessorKey: 'joStatus',
    accessorFn: originalRow => startCase((originalRow.joStatus?.toLowerCase() || '-').replace(/_/gi, ' '))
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
