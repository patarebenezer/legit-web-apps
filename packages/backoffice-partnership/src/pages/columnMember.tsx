import { MRT_ColumnDef } from 'material-react-table'
import { IListMember } from '../types'
import { Box } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (onClickDelete: (_row: IListMember) => void, isUpload: boolean): MRT_ColumnDef<IListMember>[] => [
  {
    accessorKey: 'delete',
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: isUpload ? theme.palette.action.disabled : theme.palette.primary.main,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: isUpload ? 'not-allowed' : 'pointer'
        })}
        onClick={() => {
          isUpload ? {} : onClickDelete(row.original)
        }}
      >
        Delete
      </Box>
    )
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'fullName',
    header: 'Name',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'Mobile Phone',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
