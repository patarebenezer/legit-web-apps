import { DeleteOutlineOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import { Box, Tooltip, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IPosUserRole } from 'src/types'

export const columnsPosUserRole = (
  onClickPosUserRole: (_row: any) => void,
  onDeleteRowPosUserRoleDetail: (_row: any) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IPosUserRole>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {false && (
          <Tooltip title='Delete Product' sx={{ display: 'none' }}>
            <IconButton
              size='large'
              onClick={() => {
                onDeleteRowPosUserRoleDetail(row.original)
              }}
            >
              <DeleteOutlineOutlined />
            </IconButton>
          </Tooltip>
        )}
        <Tooltip title='View Details'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickPosUserRole(row.original)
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
    accessorKey: 'name',
    header: 'POS Role Name'
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
    // Cell: ({ cell }) => {
    //   return (
    //     <Box
    //       sx={{
    //         backgroundColor: cell.getValue<boolean>() ? '#eefbe5' : '#ffeae9',
    //         borderRadius: '16px',
    //         color: cell.getValue<boolean>() ? '#72e128' : '#ff4d49',
    //         maxWidth: '9ch',
    //         p: '0.25rem',
    //         textAlign: 'center',
    //         alignItems: 'center'
    //       }}
    //     >
    //       {cell.getValue<boolean>() ? 'Active' : 'InActive'}
    //     </Box>
    //   )
    // },
    Cell: ({}) => {
      return (
        <Box
          sx={{
            backgroundColor: '#eefbe5',
            borderRadius: '16px',
            color: '#72e128',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          }}
        >
          Active
        </Box>
      )
    },
    filterFn: 'equals',
    filterVariant: 'select'
  }
]
