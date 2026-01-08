/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { ITypeProductList } from 'src/types'

/* MUI Imports */

/* Icon Imports */

/* Third Party Imports */

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnDetail = (): MRT_ColumnDef<ITypeProductList>[] => [
  {
    accessorKey: 'productCode',
    header: 'Item Code'
  },
  {
    accessorKey: 'productName',
    header: 'Item Name'
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'UOM'
  },
  {
    accessorKey: 'qtyPurchaseOrder',
    header: 'QTY PO'
  },
  {
    accessorKey: 'qtyReceived',
    header: 'QTY RECEIVING'
  },
  {
    accessorKey: 'qtyOutstanding',
    header: 'QTY OUTSTANDING'
  }
]

export default columnDetail
