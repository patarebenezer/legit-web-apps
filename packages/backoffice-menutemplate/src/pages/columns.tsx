import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListMenuTemplate } from 'src/types'

export const columnsMenuCategory = (
  onClickMenuCategory: (_row: IListMenuTemplate) => void,
  onDeleteRowMenuCategoryDetail: (_row: IListMenuTemplate) => void,
  pageIndex: number,
  pageSize: number,
  search: string,
  onClickOutletCount: (_row: IListMenuTemplate) => void,
  onClickEditPrice: (_row: IListMenuTemplate) => void
): MRT_ColumnDef<IListMenuTemplate>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
    Cell: ({ cell }) => {
      return (
        <Box
          sx={{
            backgroundColor: cell.getValue<boolean>() ? '#eefbe5' : '#ffeae9',
            borderRadius: '16px',
            color: cell.getValue<boolean>() ? '#72e128' : '#ff4d49',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          }}
        >
          {cell.getValue<boolean>() ? 'Active' : 'Inactive'}
        </Box>
      )
    },
    filterFn: 'equals',
    filterVariant: 'select'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
          <IconButton
            size='large'
            onClick={() => {
              onDeleteRowMenuCategoryDetail(row.original)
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
                onClickMenuCategory(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false
  },
  {
    accessorKey: 'menuTemplateName',
    header: 'Menu Template'
  },
  {
    accessorKey: 'brandName',
    header: 'Brand'
  },
  {
    accessorKey: 'salesModeName',
    header: 'Sales Mode'
  },
  {
    accessorKey: 'totalOutlet',
    header: 'Outlet Count',
    Cell: ({ row }) => (
      <Box
        sx={theme => ({
          backgroundColor: row.original.totalOutlet > 0 ? theme.palette.primary.main : theme.palette.primary.light,
          borderRadius: '16px',
          color: '#fff',
          maxWidth: '12ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center',
          cursor: 'pointer'
        })}
        onClick={() => {
          row.original.totalOutlet > 0 ? onClickOutletCount(row.original) : console.log('ZERO')
        }}
      >
        {row.original.totalOutlet || 0}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    header: 'Edit Price',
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
          onClickEditPrice(row.original)
        }}
      >
        Edit
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  }
]
