import { MRT_ColumnDef } from 'material-react-table'
import { IProductListOutlet } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsDetailOutlet = (): MRT_ColumnDef<IProductListOutlet>[] => [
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
    accessorKey: 'qtyRequest',
    header: 'Qty Request'
  },
  {
    accessorKey: 'qtyPicked',
    header: 'Picked Qty'
  },
  {
    accessorKey: 'qtyOutstanding',
    header: 'Outstanding Qty'
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'UOM'
  }
]

export default columnsDetailOutlet
