import { Box, Tooltip, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListCategory } from '../types'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
const columns = (
  setOpenModalEditDetails: (_row: IListCategory) => void,
  setOpenModalDelete: (_row: IListCategory) => void,
  visible: any
): MRT_ColumnDef<IListCategory>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          sx={{
            display: visible ? 'block' : 'none'
          }}
          title='Delete Category'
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
                setOpenModalEditDetails(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
    accessorFn: row => (row.isActive ? 'true' : 'false'),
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
    ],
    enableSorting: false
  },
  {
    accessorKey: 'categoryId',
    header: 'Category Id',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorFn: row => (row.grupCategory ? row.grupCategory : '-'),
    header: 'Group Category',
    Cell: ({ cell }) => (cell.getValue<string>() !== '-' ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  },
  {
    accessorKey: 'categoryGeneral',
    header: 'Menu Category (General)',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableSorting: false
  }
]

export default columns
