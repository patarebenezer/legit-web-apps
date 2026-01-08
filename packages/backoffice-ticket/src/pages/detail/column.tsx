import { MRT_ColumnDef } from 'material-react-table'
import { IListTicket } from 'src/types'
import { Box, Link } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickTicketDetail: (_row: IListTicket) => void,
  onClickOpenModalDelete: (_row: IListTicket) => void,
  visible: boolean
): MRT_ColumnDef<IListTicket>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Box
          sx={theme => ({
            backgroundColor: theme.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            width: '7ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          })}
          onClick={() => {
            onClickTicketDetail(row.original)
          }}
        >
          View
        </Box>
        {row?.original?.status === 'DRAFT' ? (
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              width: '8ch',
              p: '0.25rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              display: visible ? 'block' : 'none'
            })}
            onClick={() => {
              onClickOpenModalDelete(row.original)
            }}
          >
            Delete
          </Box>
        ) : (
          <Box
            sx={{
              backgroundColor: '#b3b5ff',
              borderRadius: '16px',
              color: '#fff',
              width: '8ch',
              p: '0.25rem',
              textAlign: 'center',
              alignItems: 'center',
              display: visible ? 'block' : 'none'
            }}
          >
            Delete
          </Box>
        )}
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={{
          borderRadius: '16px',
          border:
            cell.getValue<string>() === 'ACTIVE'
              ? '1px solid #72e128'
              : cell.getValue<string>() === 'SOLD_OUT'
              ? '1px solid #ff7d7b'
              : cell.getValue<string>() === 'INACTIVE'
              ? '1px solid #6D788D'
              : '1px solid #FDB528',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'SOLD_OUT'
              ? '#ff7d7b'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#6D788D'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'SOLD_OUT' ? (
          <span>Sold Out</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() ? (
          <span>{cell.getValue<string>()}</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Inactive', value: 'INACTIVE' },
      { text: 'Sold Out', value: 'SOLD_OUT' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'eventName',
    header: 'Event Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'ticketName',
    header: 'Ticket Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'position',
    header: 'Position',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'urlLinkIndonesia',
    header: 'Link Indonesia',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'urlLinkForeigner',
    header: 'Link Foreigner',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link
        </Link>
      ) : (
        <span>-</span>
      ),
    enableSorting: false,
    enableColumnFilter: false
  }
]

export default columns
