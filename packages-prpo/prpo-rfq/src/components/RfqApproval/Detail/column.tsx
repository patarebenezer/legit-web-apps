import { Button, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@prpo/utils'

import { Info, FactCheck } from '@mui/icons-material'
import { IListRfqGenerateList } from '../../../types'
import { Box } from '@mui/system'

// import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (params: any): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'rfq_line',
    header: 'Rfq Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'whse_code',
    header: 'WHSE Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_desc',
    header: 'Item',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'Qty',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 10
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_code',
    header: 'Vendor',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <span>{`${cell.getValue<string>()} -  ${row.original.vendor_name}`}</span>
      ) : (
        <span>-</span>
      ),
    size: 120
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_price',
    header: 'Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 100
    // enableColumnFilter: false
  },
  {
    accessorKey: 'discount',
    header: 'Discount',
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 100
    // enableColumnFilter: false
  },
  {
    accessorKey: 'subtotal_price',
    header: 'Subtotal Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>,
    size: 100
    // enableColumnFilter: false
  }
]

export default columns
