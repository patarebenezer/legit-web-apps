import { MRT_ColumnDef } from 'material-react-table'

import { IListRfqGenerateListLine } from '../../types'
import { CoreUtilsNumbro } from '@prpo/utils'

import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (): MRT_ColumnDef<IListRfqGenerateListLine>[] => [
  {
    accessorKey: 'rfq_num_desc',
    header: 'Rfq Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'rfq_line',
    header: 'RFQ Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'req_num_desc',
    header: 'Req Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'req_line',
    header: 'Req Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    size: 50
    // enableColumnFilter: false
  },
  {
    accessorKey: 'site_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'item_desc',
    header: 'item Desc',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'qty',
    header: 'Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'price',
    header: 'Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>
    // enableColumnFilter: false
  },
  {
    accessorKey: 'uom',
    header: 'UoM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    header: 'Vendor',
    Cell: ({ row }) =>
      row.original.vendor_code ? (
        <span>
          {row.original.vendor_code} - {row.original.vendor_name}
        </span>
      ) : (
        <span>-</span>
      )
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_qty',
    header: 'Vendor Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_price',
    header: 'Vendor Price',
    muiTableBodyCellProps: {
      align: 'right'
    },
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell }) =>
      cell.getValue<string>() ? CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>()) : <span>0</span>
    // enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_curr',
    header: 'Vendor Currency',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'created_by.username',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
    // enableColumnFilter: false
  },
  {
    accessorKey: 'created_date',
    header: 'Created Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
    enableColumnFilter: false
  },
  {
    accessorKey: 'str_line_status_purchasing',
    header: 'Req Status',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  }
]

export default columns
