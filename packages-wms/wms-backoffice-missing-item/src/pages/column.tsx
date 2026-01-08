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
    accessorKey: 'warehouse',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Item Code',
    accessorKey: 'code',
    accessorFn: originalRow => originalRow.code || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'name',
    accessorFn: originalRow => originalRow.name || '-'
  },
  {
    header: 'External Id',
    accessorKey: 'externalId',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Reason',
    accessorKey: 'reason',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
