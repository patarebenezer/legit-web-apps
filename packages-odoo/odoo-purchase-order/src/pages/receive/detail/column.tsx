import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnPODetail } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (handleClickError: () => void, error_message?: string): MRT_ColumnDef<IListColumnPODetail>[] => [
  {
    accessorKey: 'id_odoo_detail',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' />
  },
  {
    accessorKey: 'number_gr',
    header: 'GR Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by GR Num' />
  },
  {
    accessorKey: 'line_num',
    header: 'Line Num',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Line Num' />
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Item Code' />
  },
  {
    accessorKey: 'price_unit',
    header: 'Amount',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Amount' />
  },
  {
    accessorKey: 'date_planned',
    header: 'Data Planned',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => <ColumnFilterDate column={column} columnId={column.id} value={['', '']} />
  },
  {
    accessorKey: 'tax',
    header: 'Tax',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Tax' />
  },
  {
    accessorKey: 'region',
    header: 'Region',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Region' />
  },
  {
    accessorKey: 'brand',
    header: 'Brand',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Brand' />
  },
  {
    accessorKey: 'outlet',
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Outlet' />
  },
  {
    accessorKey: 'product_qty',
    header: 'PO Qty',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by PO Qty' />
  },
  {
    accessorKey: 'quantity_done',
    header: 'Received Qty',
    Cell: ({ cell }) => cell.getValue<number>(),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Received Qty' />
  },
  {
    accessorKey: 'product_uom',
    header: 'Product UOM',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Product UOM' />
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => <ColumnFilterDate column={column} columnId={column.id} value={['', '']} />
  },
  {
    accessorKey: 'created_by',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Created By' />
  },
  {
    accessorKey: 'is_send',
    header: 'Sent',
    Cell: ({ cell }) => (
      <Typography
        onClick={() => (cell.getValue<boolean>() === false && error_message !== '' ? handleClickError() : '')}
        variant='body2'
        fontWeight={600}
        sx={{
          color:
            cell.getValue<boolean>() === true
              ? '#5cb85c'
              : cell.getValue<boolean>() === false && error_message === ''
              ? '#ffcc00'
              : 'red',
          cursor: error_message !== '' ? 'pointer' : 'default'
        }}
      >
        {cell.getValue<boolean>() === true
          ? 'Sent'
          : cell.getValue<boolean>() === false && error_message === ''
          ? 'Waiting'
          : 'Not Sent'}
      </Typography>
    ),
    Filter: ({ column }) => (
      <ColumnFilterDropdown placeholder={'Filter by Sent'} column={column} options={['Sent', 'Waiting', 'Not Sent']} />
    )
  }
]

export default columns
