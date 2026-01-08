import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomersList } from '../../types'
import { Box } from '@mui/material'
import { styled } from '@mui/material/styles'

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
  // marginTop: theme.spacing(-6),
  borderRadius: 17
}))

const columns = (): MRT_ColumnDef<IListCustomersList>[] => [
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'name',
    header: 'Customer Name',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell, row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ImgStyled
            src={
              row?.original?.gender === 'M'
                ? '/images/avatars/1.png'
                : row?.original?.gender === 'F'
                ? '/images/avatars/4.png'
                : '/images/avatars/2.png'
            }
            alt='Profile Pic'
          />
          {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
        </Box>
      </>
    )
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'mobilePhoneNumber',
    header: 'No HP',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ row }) =>
      row?.original?.mobilePhoneNumber ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span>
            {row?.original?.mobilePhoneCode} {row?.original?.mobilePhoneNumber}
          </span>
        </Box>
      ) : (
        <span>-</span>
      )
  }
]

export default columns
