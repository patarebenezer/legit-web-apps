import { MRT_ColumnDef } from 'material-react-table'
import { IRole } from '../../types'
import { Box } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'
import { Tag } from 'src/components/Tag'

export const ACCESS_COLUMNS = (onClickDetail: (_row: IRole) => void): MRT_ColumnDef<IRole>[] => [
  {
    size: 10,
    header: 'ACTION',
    accessorKey: 'action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* <Box
          sx={() => ({
            cursor: 'pointer'
          })}
          onClick={() => onClickDetail(row.original)}
        >
          <VisibilityOutlined />
        </Box> */}
        <Box
          sx={() => ({
            cursor: 'pointer'
          })}
          onClick={() => onClickDetail(row.original)}
        >
          <EditOutlined />
        </Box>
      </Box>
    )
  },
  {
    accessorKey: 'name',
    header: 'USER ROLES',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'isActive',
    header: 'STATUS',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'Inactive', value: 'INACTIVE' }
    ],
    Cell: ({ cell }) => {
      const value = Boolean(cell.getValue()) ? 'active' : 'inactive' ?? '-'
      return <Tag label={value} type={value} />
    }
  }
]
