import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListHistory } from '../types'
import { styled } from '@mui/material/styles'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const ImgStyled = styled('img')(({ theme }) => ({
  width: 34,
  height: 34,
  marginRight: theme.spacing(2),
  marginTop: theme.spacing(-2),
  borderRadius: 17
}))

const columns: MRT_ColumnDef<IListHistory>[] = [
  {
    accessorKey: 'memberCode',
    header: 'Member code',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'customerName',
    header: 'Name',
    enableColumnFilter: false,
    Cell: ({ cell, row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <ImgStyled src={'/images/avatars/1.png'} alt='Profile Pic' />
        {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
      </Box>
    )
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phoneNumber',
    header: 'No HP',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'date',
    header: 'Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm:ss') : <span>-</span>
  },
  {
    accessorKey: 'type',
    header: 'Type',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
