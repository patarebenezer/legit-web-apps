import { CoreUtilsNumbro } from '@backoffice/utils'
import { MRT_ColumnDef } from 'material-react-table'
import { IListVariantMenu } from '../types'
// import { Box, MenuItem, Select } from '@mui/material'
// import { CoreUtilsNumbro } from '@backoffice/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsVariant = (): MRT_ColumnDef<IListVariantMenu>[] => [
  {
    accessorKey: 'variantId',
    header: 'Variant ID',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantCode',
    header: 'Variant Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
    Cell: ({ cell }) => <span>Rp {CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>,
    enableColumnFilter: false
  }
]

export default columnsVariant
