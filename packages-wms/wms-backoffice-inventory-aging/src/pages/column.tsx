/* Third Party Imports */
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListDataTable } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<IListDataTable>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Warehouse',
    accessorKey: 'warehouseName',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Item Code',
    accessorKey: 'productCode'
  },
  {
    header: 'Item Name',
    accessorKey: 'productName'
  },
  {
    header: 'Age Of Inventory',
    accessorKey: 'agingOfInventory',
    accessorFn: originalRow =>
      numericFormatter(originalRow.agingOfInventory.toString(), { decimalScale: 3, thousandSeparator: ',' })
  }
]

export default columns
