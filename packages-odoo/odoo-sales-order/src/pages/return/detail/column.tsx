import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnSoReturDetail } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterNumber, ColumnFilterString } from 'src/components'

const columns = (handleClickError: () => void, error_message?: string): MRT_ColumnDef<IListColumnSoReturDetail>[] => [
  {
    accessorKey: 'id_odoo_delivery',
    header: 'Id Odoo Delivery',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo Delivery' />
  },
  {
    accessorKey: 'number_delivery',
    header: 'Delivered Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Delivered Number' />
  },
  {
    accessorKey: 'name_odoo_delivery',
    header: 'Name Odoo Delivery',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Name Odoo Delivery' />
  },
  {
    accessorKey: 'item_code',
    header: 'Item Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterString column={column} placeholder='Filter by Item Code' />
  },
  {
    accessorKey: 'date_delivery',
    header: 'Delivery Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => <ColumnFilterDate column={column} columnId={column.id} value={['', '']} />
  },
  {
    accessorKey: 'quantity_done',
    header: 'Return QTY',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => <ColumnFilterNumber column={column} placeholder='Filter by Return QTY' />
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
