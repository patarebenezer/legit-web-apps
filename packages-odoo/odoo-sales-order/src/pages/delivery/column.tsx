import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnSOHeader, IListParamsSOHeader } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterString, ColumnFilterNumber } from 'src/components'

const columns = (
  searchSO: IListParamsSOHeader,
  handleClickError: (_error: string) => void
): MRT_ColumnDef<IListColumnSOHeader>[] => [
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
      <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' value={searchSO?.idOdoo} />
    )
  },
  {
    accessorKey: 'number_so',
    header: 'Number SO',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Number SO' value={searchSO?.numberSO} />
    )
  },
  {
    accessorKey: 'ship_from',
    header: 'Ship From',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Ship From' value={searchSO?.shipFrom} />
    )
  },
  {
    accessorKey: 'create_date',
    header: 'Created Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate
        column={column}
        columnId={column.id}
        value={[searchSO?.createDateFrom, searchSO?.createDateTo]}
      />
    )
  },
  {
    accessorKey: 'vendor',
    header: 'Customer',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Vendor' value={searchSO?.vendor} />
    )
  },
  {
    accessorKey: 'date_order',
    header: 'Date Order',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate column={column} columnId={column.id} value={[searchSO?.dateOrderFrom, searchSO?.dateOrderTo]} />
    )
  },
  {
    accessorKey: 'sites_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={['KNL', 'PIS', 'SKB', 'IGS', 'CKS']}
        column={column}
        placeholder='Filter by Site Code'
        value={searchSO?.sitesCode}
      />
    )
  },
  {
    accessorKey: 'payment_term',
    header: 'Payment Terms',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Payment Term' value={searchSO?.paymentTerm} />
    )
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate column={column} columnId={column.id} value={[searchSO?.createdAtFrom, searchSO?.createdAtTo]} />
    )
  },
  {
    accessorKey: 'created_by',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Created By' value={searchSO?.createdBy} />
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
        value={searchSO?.isSend}
        options={['Sent', 'Waiting', 'Not Sent']}
      />
    )
  }
]

export default columns
