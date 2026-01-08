/* MUI Imports */

/* Third Party Imports */
import dayjs from 'dayjs'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (): MRT_ColumnDef<any>[] => [
  {
    header: 'Seasonal Event On August 2023',
    accessorKey: 'seasonalEvent',
    accessorFn: originalRow => originalRow.seasonalEvent || '-'
  },
  {
    header: 'Date',
    accessorKey: 'date',
    accessorFn: originalRow => (originalRow.date ? dayjs(originalRow.date).format('DD MMMM YYYY') : '-')
  }
]

export default columns
