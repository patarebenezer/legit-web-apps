import { MRT_ColumnDef } from 'material-react-table'
import { IListCustomerList } from '../types'
import { Box, IconButton, Tooltip } from '@mui/material'
import { styled } from '@mui/material/styles'
import { DeleteOutlineOutlined } from '@mui/icons-material'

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

const columns = (setOpenModalDelete: (_row: IListCustomerList) => void): MRT_ColumnDef<IListCustomerList>[] => [
  {
    accessorKey: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Brand'>
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row?.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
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
    accessorKey: 'phoneNumber',
    header: 'No HP',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
