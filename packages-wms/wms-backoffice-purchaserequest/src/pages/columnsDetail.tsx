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
    accessorKey: 'qty',
    header: 'Request QTY'
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'Request UOM'
  },
  {
    accessorKey: 'qtyBaseUnitOfMeasure',
    header: 'Qty Base UOM'
  },
  {
    accessorKey: 'baseUnitOfMeasure',
    header: 'Base UOM'
  }
]

export default columnsDetail
