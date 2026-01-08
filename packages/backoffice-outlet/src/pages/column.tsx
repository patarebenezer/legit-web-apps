import { MRT_ColumnDef } from 'material-react-table'
import { IListOutlet } from '../types'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  showDetail: (_row: IListOutlet) => void,
  setOpenModalDelete: (_row: IListOutlet) => void,
  visible: any
): MRT_ColumnDef<IListOutlet>[] => [
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          sx={{
            display: visible ? 'block' : 'none'
          }}
          title='Delete Outlet'
        >
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                showDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    )
  },
  {
    accessorKey: 'outletId',
    header: 'Outlet Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'outletGroup',
    accessorFn: row => (row.outletGroup ? row.outletGroup : '-'),
    header: 'Group',
    Cell: ({ cell }) => (cell.getValue<string>() !== '-' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'brandName',
    accessorFn: row => (row.brandName ? row.brandName : '-'),
    header: 'Brand Name',
    Cell: ({ cell }) => (cell.getValue<string>() !== '-' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'address',
    header: 'Address',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorFn: row => `https://www.google.com/maps?q=${row.latitude},${row.longitude}`,
    header: 'Maps',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Maps
        </Link>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'province',
    header: 'Province',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'city',
    header: 'City',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'postalCode',
    header: 'Postal Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'whatsappNumber',
    header: 'Whatsapp No',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletImage',
    header: 'Image',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? (
        <Link rel='noopener noreferrer' href={cell.getValue<string>()} target='_blank'>
          Link Image
        </Link>
      ) : (
        <span>-</span>
      ),
    enableColumnFilter: false
  }
]

export default columns
