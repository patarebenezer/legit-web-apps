/** Third Party Imports */
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { TListTable } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (pageSize: number, pageIndex: number): MRT_ColumnDef<TListTable>[] => {
  const columnData: MRT_ColumnDef<TListTable>[] = [
    {
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 10
    },
    {
      accessorKey: 'warehouseName',
      header: 'Warehouse Name'
    },
    {
      accessorKey: 'location',
      header: 'Location'
    },
    {
      accessorKey: 'storage',
      header: 'Total Storage',
      accessorFn: originalRow => (originalRow.storage == null ? '-' : format(originalRow.storage))
    },
    {
      accessorKey: 'rack',
      header: 'Total Level',
      accessorFn: originalRow => (originalRow.rack == null ? '-' : format(originalRow.rack))
    },
    {
      accessorKey: 'capacity',
      header: 'Total Capacity',
      accessorFn: originalRow => (originalRow.capacity == null ? '-' : `${format(originalRow.capacity)} Kg`)
    }
  ]

  return columnData
}

export default columns
