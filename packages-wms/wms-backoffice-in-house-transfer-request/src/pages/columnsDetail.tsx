import { MRT_ColumnDef } from 'material-react-table'
import { IListProductDetail } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsDetail = (): MRT_ColumnDef<IListProductDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'masterProductCode',
    header: 'Item Code'
  },
  {
    accessorKey: 'masterProductName',
    header: 'Item Name'
  },
  {
    accessorKey: 'transferQty',
    header: 'Transfer Qty'
  },
  {
    accessorKey: 'unifOfMeasure',
    header: 'UOM'
  }
]

export default columnsDetail
