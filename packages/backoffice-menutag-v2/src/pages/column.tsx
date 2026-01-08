import { MRT_ColumnDef } from 'material-react-table'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, DeleteOutlineOutlined } from '@mui/icons-material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

export const columnsMenuTag = (
  setOpenModalDelete: (_row: any) => void,
  onClickMenuTagDetail: (_row: any) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<any>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Delete Product'>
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
                onClickMenuTagDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 20
  },
  {
    accessorKey: 'name',
    header: 'Tag Name'
  }
]
