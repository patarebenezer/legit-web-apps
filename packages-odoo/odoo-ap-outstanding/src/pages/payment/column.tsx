import { Link } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'id_odoo_vendor_payment',
    header: 'Id Odoo',
    Cell: ({ cell, row }) =>
      cell.getValue<number>() ? (
        <Link target='_blank' href={row.original.odoo_link} sx={{ fontStyle: 'italic', textDecoration: 'underline' }}>
          {cell.getValue<number>()}
        </Link>
      ) : (
        <span>-</span>
      ),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'site_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Site Code' />,
    enableColumnFilter: false
  },
  {
    accessorKey: 'vendor_name',
    header: 'Vendor Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Vendor Name' />
  },
  {
    accessorKey: 'po_num',
    header: 'PO Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by PO Num' />
  },
  {
    accessorKey: 'po_line',
    header: 'PO Line',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by PO Line' />
  },
  {
    accessorKey: 'item_code',
    header: 'Item',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Item' />
  },
  {
    accessorKey: 'item_desc',
    header: 'Description',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Description' />
  },
  {
    accessorKey: 'unit_price',
    header: 'Item cost',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Item Cost' />
  },
  {
    accessorKey: 'subtotal_price',
    header: 'extended cost',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Extended Cost' />
  },
  {
    accessorKey: 'qty_received',
    header: 'QTY Received',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by QTY Received' />
  },
  {
    accessorKey: 'qty',
    header: 'QTY ordered',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by QTY Ordered' />
  },
  {
    accessorKey: 'qty_vouchered',
    header: 'QTY Vouchered',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by QTY Vouchered' />
  },
  {
    accessorKey: 'voucher_no',
    header: 'Voucher Number',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Voucher Number' />
  }
]

export default columns
