import { MRT_ColumnDef } from 'material-react-table'
import { IListEvent } from 'src/types'
import { Box } from '@mui/material'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickTicketDetail: (_row: IListEvent) => void,
  onClickOpenModalDelete: (_row: IListEvent) => void,
  visible: boolean,
  onClickTicketCheckIn: (_row: IListEvent) => void
): MRT_ColumnDef<IListEvent>[] => [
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
        {row?.original?.status !== 'DRAFT' ? (
          <Box
            sx={{
              backgroundColor: '#72E128',
              borderRadius: '16px',
              color: '#fff',
              width: '8ch',
              p: '0.25rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            }}
            onClick={() => {
              onClickTicketCheckIn(row.original)
            }}
          >
            Check-in
          </Box>
        ) : (
          <Box
            sx={{
              backgroundColor: '#b8f094',
              borderRadius: '16px',
              color: '#fff',
              width: '8ch',
              p: '0.25rem',
              textAlign: 'center',
              alignItems: 'center'
            }}
          >
            Check-in
          </Box>
        )}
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
              : cell.getValue<string>() === 'INACTIVE'
              ? '1px solid #6D788D'
              : '1px solid #FDB528',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#6D788D'
              : '#fdb528',
          maxWidth: '11ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>Inactive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : cell.getValue<string>() === 'SOLD_OUT' ? (
          <span>Sold Out</span>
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
      { text: 'Draft', value: 'DRAFT' }
    ],
    enableSorting: false
  },
  {
    accessorKey: 'id',
    header: 'ID Event',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'name',
    header: 'Event Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'startDatetime',
    header: 'Period',
    Cell: ({ row, cell }) =>
      cell.getValue<string>() && row?.original?.endDatetime ? (
        <span>
          {moment(cell.getValue<string>())?.format('DD/MM/YYYY')} -{' '}
          {moment(row?.original?.endDatetime)?.format('DD/MM/YYYY')}
        </span>
      ) : (
        <span>-</span>
      ),
    enableSorting: false,
    enableColumnFilter: false
  }
]

export default columns
