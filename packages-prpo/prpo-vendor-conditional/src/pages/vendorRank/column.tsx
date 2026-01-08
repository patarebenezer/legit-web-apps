import { MRT_ColumnDef } from 'material-react-table'

import { IListMDItem } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'
// import { Button } from '@mui/material'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListMDItem>[] => [
  {
    accessorKey: 'item_code',
    header: 'ITEM CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
  },
  {
    accessorKey: 'item_name',
    header: 'ITEM DESC',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
  },
  {
    accessorKey: 'vendor_code',
    header: 'VENDOR CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 60
  },
  {
    accessorKey: 'vendor_name',
    header: 'VENDOR NAME',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
  },
  {
    accessorKey: 'site_code',
    header: 'SITE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
  },
  {
    accessorKey: 'uom',
    header: 'UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
  },
  // {
  //   accessorKey: 'vendor_price',
  //   header: 'VENDOR PRICE',
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       CoreUtilsNumbro.default.formatCurrency(cell.getValue<number>().toFixed(2))
  //     ) : (
  //       <span>-</span>
  //     ),
  //   size: 50
  // },
  {
    accessorKey: 'vendor_rank',
    header: 'VENDOR RANK',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
  },
  {
    accessorKey: 'min_qty',
    header: 'MIN QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'max_qty',
    header: 'MAX QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'min_qty_adj',
    header: 'ADJ MIN QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  },
  {
    accessorKey: 'max_qty_adj',
    header: 'ADJ MAX QTY',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    size: 50
  }
]

export default columns
