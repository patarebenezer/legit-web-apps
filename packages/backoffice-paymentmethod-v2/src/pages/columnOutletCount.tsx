import { MRT_ColumnDef } from 'material-react-table'
import { IDetailListOutlet } from '../types'
// import { Box, MenuItem, Select } from '@mui/material'
// import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnOutletCount = (): MRT_ColumnDef<IDetailListOutlet>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columnOutletCount
