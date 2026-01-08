import { EditOutlined } from '@mui/icons-material'
import { Box, Chip, IconButton, Tooltip } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListOrganization } from 'src/types'

const column = (
  pageIndex: number,
  pageSize: number,
  canManage: boolean,
  onClickEdit: (data: IListOrganization) => void
): MRT_ColumnDef<IListOrganization>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 20
  },
  {
    header: 'Action',
    Cell: ({ row }) =>
      canManage && (
        <Tooltip title='Edit Organization Sync Status'>
          <IconButton
            size='large'
            onClick={() => {
              onClickEdit(row.original)
            }}
          >
            <EditOutlined />
          </IconButton>
        </Tooltip>
      ),
    size: 20
  },
  {
    header: 'Organization Name',
    accessorKey: 'name'
  },
  {
    header: 'Sync Status',
    accessorKey: 'isActive',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Inactive', value: 'INACTIVE' }
    ],
    enableSorting: false,
    Cell: ({ row }) => (
      <Box>
        <Chip
          label={row.original?.isActive ? 'Active' : 'Inactive'}
          color={row.original?.isActive ? 'success' : 'error'}
        />
      </Box>
    )
  },
  {
    header: 'Organization ID',
    accessorKey: 'talentaId'
  },
  {
    header: 'No. of Employee',
    Cell: ({ row }) => row.original.totalEmployee ?? '-'
  }
]

export default column
