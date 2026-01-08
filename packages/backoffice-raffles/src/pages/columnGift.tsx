import { Link, Box } from '@mui/material'
import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IPropsGift } from '../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (onOpenModalEditDetails: (_row: MRT_Row<IPropsGift>) => void): MRT_ColumnDef<IPropsGift>[] => [
  {
    header: 'Position',
    enableColumnFilter: false,
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'id',
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: theme.palette.primary.main,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: 'pointer'
        })}
        onClick={() => {
          onOpenModalEditDetails(row)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'giftName',
    header: 'Gift Name',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'totalGift',
    header: 'Total Gift',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'imageUrl',
    header: 'Image',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
