import { DeleteOutlineOutlined } from '@mui/icons-material'
import { Box, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'

const columns = (setOpenModalDelete: (_row: any) => void, visible: any): MRT_ColumnDef<any>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip
          sx={{
            display: !visible ? 'block' : 'none'
          }}
          title='Delete Product'
        >
          <IconButton
            size='small'
            onClick={() => {
              setOpenModalDelete(row.original)
            }}
          >
            <DeleteOutlineOutlined />
          </IconButton>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    size: 10
  },
  {
    accessorKey: 'memberName',
    header: 'Customer Name',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'couponCode',
    header: 'Coupon Code',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  }
]

export default columns
