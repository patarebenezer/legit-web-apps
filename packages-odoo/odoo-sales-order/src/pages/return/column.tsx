import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnSOReturHead, IListParamsSOReturHead } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterDropdown, ColumnFilterString } from 'src/components'

const columns = (
  searchSOReturHead: IListParamsSOReturHead,
  handleClickError: (_error: string) => void
): MRT_ColumnDef<IListColumnSOReturHead>[] => [
  {
    accessorKey: 'id',
    header: 'id',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'number_so',
    header: 'Number SO',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Number SO' value={searchSOReturHead?.numberSO} />
    )
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate
        column={column}
        columnId={column.id}
        value={[searchSOReturHead?.createdAtFrom, searchSOReturHead?.createdAtTo]}
      />
    )
  },
  {
    accessorKey: 'created_by',
    header: 'Created By',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Created By' value={searchSOReturHead?.createdBy} />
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
        value={searchSOReturHead?.isSend}
        options={['Sent', 'Waiting', 'Not Sent']}
      />
    )
  }
]

export default columns
