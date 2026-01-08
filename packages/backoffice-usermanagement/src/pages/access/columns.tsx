import { MRT_ColumnDef } from 'material-react-table'
import { IAccess } from '../../types'
import { Box } from '@mui/material'
import { EditOutlined } from '@mui/icons-material'
import { Tag } from 'src/components/Tag'

export const ACCESS_COLUMNS = (onClickDetail: (_row: IAccess) => void): MRT_ColumnDef<IAccess>[] => [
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
    accessorKey: 'code',
    header: 'CODE',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'name',
    header: 'ACCESS',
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
