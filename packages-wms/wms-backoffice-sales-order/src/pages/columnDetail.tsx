import { MRT_ColumnDef } from 'material-react-table'
import { IListProductDetail } from '../types'
import { numericFormatter } from 'react-number-format'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columnDetail = (): MRT_ColumnDef<IListProductDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code'
  },
  {
    accessorKey: 'productName',
    header: 'Item Name'
  },
  {
    accessorKey: 'qty',
    header: 'Order Qty'
  },
  {
    accessorKey: 'uOM',
    header: 'UOM'
  },
  {
    accessorKey: 'price',
    header: 'Unit Price',
    accessorFn: originalRow => `Rp ${format(originalRow?.price)}`
  },
  {
    header: 'Total Price',
    accessorFn: originalRow => `Rp ${format(originalRow?.price * originalRow?.qty)}`
  }
]

export default columnDetail
