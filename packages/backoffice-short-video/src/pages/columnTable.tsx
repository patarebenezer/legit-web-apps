import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListHistory } from '../types'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickComment: (_row: IListHistory) => void,
  setOpenModalDelete: (_row: IListHistory) => void
): MRT_ColumnDef<IListHistory>[] => [
  {
    header: 'Action',
    accessorKey: 'action',
    Cell: ({ row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {row?.original?.hide ? (
            <Box
              sx={theme => ({
                backgroundColor: theme.palette.primary.main,
                borderRadius: '16px',
                color: '#fff',
                maxWidth: '12ch',
                p: '0.25rem',
                px: '0.75rem',
                textAlign: 'center',
                alignItems: 'center',
                cursor: 'pointer'
              })}
              onClick={() => {
                onClickComment(row.original)
              }}
            >
              Show
            </Box>
          ) : (
            <Box
              sx={theme => ({
                backgroundColor: theme.palette.primary.main,
                borderRadius: '16px',
                color: '#fff',
                maxWidth: '12ch',
                p: '0.25rem',
                px: '0.75rem',
                textAlign: 'center',
                alignItems: 'center',
                cursor: 'pointer'
              })}
              onClick={() => {
                onClickComment(row.original)
              }}
            >
              Hide
            </Box>
          )}
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              maxWidth: '12ch',
              p: '0.25rem',
              px: '0.75rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            })}
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            Delete
          </Box>
        </Box>
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'memberCode',
    header: 'Member code',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>,
    enableSorting: false
  },
  {
    accessorKey: 'memberName',
    header: 'Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'memberPhone',
    header: 'No HP',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'tier',
    header: 'Tier',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'comment',
    header: 'Comment',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'createdAt',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'updatedAt',
    header: 'Updated At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>,
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
