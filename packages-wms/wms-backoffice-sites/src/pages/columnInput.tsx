/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsInput = (pageIndex: number, pageSize: number): MRT_ColumnDef<any>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    accessorKey: 'masterWarehouseName',
    header: 'WAREHOUSE LIST'
  }
]

export default columnsInput
