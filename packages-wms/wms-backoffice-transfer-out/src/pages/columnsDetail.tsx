import { MRT_ColumnDef } from 'material-react-table'
import { IProductList } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsDetail = (): MRT_ColumnDef<IProductList>[] => [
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
    header: 'PICK&PACK'
  },
  {
    accessorKey: 'qtyPacking',
    header: 'Qty Packing'
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'UOM'
  }
]

export default columnsDetail
