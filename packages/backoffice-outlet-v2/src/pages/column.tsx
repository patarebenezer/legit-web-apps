import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import { IListOutlet } from '../types'
import { Box, Tooltip, IconButton, Link } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'
import { startCase } from 'lodash'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  handleGetBrands: (_row: MRT_Row<IListOutlet>) => void,
  showDetail: (_row: MRT_Row<IListOutlet>) => void,
  setOpenModalDelete: (_row: MRT_Row<IListOutlet>) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListOutlet>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Outlet'>
          <IconButton
            size='large'
            onClick={() => {
              setOpenModalDelete(row)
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
                showDetail(row)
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
    accessorKey: 'isActive',
    accessorFn: row => (row.isActive ? 'true' : 'false'),
    header: 'Status',
    Cell: ({ cell }) => (
      <Box
        sx={theme => ({
          backgroundColor: cell.getValue<string>() === 'false' ? '#ffeae9' : '#eefbe5',
          borderRadius: '16px',
          color: cell.getValue<string>() === 'false' ? '#ff4d49' : '#72e128',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() === 'true' ? 'Active' : 'InActive'}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'true' },
      { text: 'InActive', value: 'false' }
    ]
  },
  {
    accessorKey: 'outletId',
    header: 'Outlet Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'outletGroup',
    header: 'Group',
    Cell: ({ cell }) => (cell.getValue<string>() !== '-' ? cell.getValue<string>() : <span>-</span>)
  },
  {
    header: 'Brand Name',
    Cell: ({ row }) => (
      <Link sx={{ cursor: 'pointer' }} onClick={() => handleGetBrands(row)}>
        Multiple Brands
      </Link>
    )
  },
  {
    accessorKey: 'outletName',
    header: 'Outlet',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletCode',
    header: 'Outlet Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'outletInitial',
    header: 'Outlet Initial',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'type',
    header: 'Outlet Type',
    Cell: ({ cell }) => (cell.getValue<string>() ? startCase(cell.getValue<string>()) : <span>-</span>)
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
    accessorKey: 'district',
    header: 'District',
    filterFn: 'equals',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'subDistrict',
    header: 'Sub District',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'postalCode',
    header: 'Postal Code',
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
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
