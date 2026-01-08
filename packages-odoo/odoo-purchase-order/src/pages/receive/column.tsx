import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnPOHead, IListParamsPOHead } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterString, ColumnFilterNumber } from 'src/components'

const columns = (
  searchPO: IListParamsPOHead,
  handleClickError: (_error: string) => void
): MRT_ColumnDef<IListColumnPOHead>[] => [
  {
    accessorKey: 'id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'id_odoo',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' value={searchPO?.idOdoo} />
    )
  },
  {
    accessorKey: 'number_po',
    header: 'PO Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by PO Num' value={searchPO?.numberPO} />
    )
  },
  {
    accessorKey: 'ship_to',
    header: 'Ship To',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Ship To' value={searchPO?.shipTo} />
    )
  },
  {
    accessorKey: 'source',
    header: 'Source',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Source' value={searchPO?.source} />
    )
  },
  {
    accessorKey: 'vendor',
    header: 'Vendor',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Vendor' value={searchPO?.vendor} />
    )
  },
  {
    accessorKey: 'date_order',
    header: 'Date Order',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate column={column} columnId={column.id} value={[searchPO?.dateOrderFrom, searchPO?.dateOrderTo]} />
    )
  },
  {
    accessorKey: 'sites_code',
    header: 'Sites Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={['KNL', 'PIS', 'SKB', 'IGS', 'CKS']}
        column={column}
        placeholder='Filter by Site Code'
        value={searchPO?.sitesCode}
      />
    )
  },
  {
    accessorKey: 'date_approved',
    header: 'Date Approved',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate
        column={column}
        columnId={column.id}
        value={[searchPO?.dateApprovedFrom, searchPO?.dateApprovedTo]}
      />
    )
  },
  {
    accessorKey: 'payment_term',
    header: 'Payment Terms',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Payment Term' value={searchPO?.paymentTerm} />
    )
  },
  {
    accessorKey: 'created_by',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Created By' value={searchPO?.createdBy} />
    )
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate column={column} columnId={column.id} value={[searchPO?.createdAtFrom, searchPO?.createdAtTo]} />
    )
  },
  {
    accessorKey: 'error_message',
    header: 'Error Message',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'is_send',
    header: 'Sent',
    Cell: ({ cell, row }) => (
      <Typography
        onClick={() =>
          cell.getValue<boolean>() === false && row.original.error_message !== ''
            ? handleClickError(row.original.error_message)
            : ''
        }
        variant='body2'
        fontWeight={600}
        sx={{
          color:
            cell.getValue<boolean>() === true
              ? '#5cb85c'
              : cell.getValue<boolean>() === false && row.original.error_message === ''
              ? '#ffcc00'
              : 'red',
          cursor: row.original.error_message !== '' ? 'pointer' : 'default'
        }}
      >
        {cell.getValue<boolean>() === true
          ? 'Sent'
          : cell.getValue<boolean>() === false && row.original.error_message === ''
          ? 'Waiting'
          : 'Not Sent'}
      </Typography>
    ),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        column={column}
        placeholder='Filter by Sent'
        value={searchPO?.isSend}
        options={['Sent', 'Waiting', 'Not Sent']}
      />
    )
  }
]

export default columns
