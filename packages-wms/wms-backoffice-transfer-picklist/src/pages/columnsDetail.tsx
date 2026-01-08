/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IProductList } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', decimalSeparator: '.' })

const columnsDetail = (): MRT_ColumnDef<IProductList>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Item Code',
    accessorKey: 'productCode',
    accessorFn: originalRow => originalRow.productCode || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'productName',
    accessorFn: originalRow => originalRow.productName || '-'
  },
  {
    header: 'Basket Number',
    accessorKey: 'location',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    header: 'Storage Name',
    accessorKey: 'storage',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    header: 'Expired Date',
    accessorKey: 'expiredDate',
    Cell: ({ cell, row }) => (row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : '-')
  },
  {
    header: 'Qty Summary',
    accessorKey: 'qtyRequest',
    accessorFn: originalRow => (originalRow.qtyRequest == null ? '-' : format(originalRow.qtyRequest))
  },
  {
    header: 'Picked Qty',
    accessorKey: 'qtyPicked',
    accessorFn: originalRow => (originalRow.qtyPicked == null ? '-' : format(originalRow.qtyPicked))
  },
  {
    header: 'Qty Available',
    accessorKey: 'qtyAvailable',
    accessorFn: originalRow => (originalRow.qtyAvailable == null ? '-' : format(originalRow.qtyAvailable))
  },
  {
    header: 'Pick Qty',
    accessorKey: 'qtyPick',
    accessorFn: originalRow => (originalRow.qtyPick == null ? '-' : format(originalRow.qtyPick))
  },
  {
    header: 'UOM',
    accessorKey: 'unitOfMeasure',
    accessorFn: originalRow => originalRow.unitOfMeasure || '-'
  }
]

export default columnsDetail
