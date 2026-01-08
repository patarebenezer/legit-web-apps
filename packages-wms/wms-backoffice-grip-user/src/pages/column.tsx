/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListUser } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickUserEdit: (_row: IListUser) => void,
  optionUserRole: any,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListUser>[] => {
  const columnData: MRT_ColumnDef<IListUser>[] = [
    {
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 10
    },
    {
      accessorKey: 'userCode',
      header: 'User Code',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      enableSorting: false
    },
    {
      accessorKey: 'userFullName',
      header: 'User Name',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      enableSorting: false
    },
    {
      accessorKey: 'roleName',
      header: 'User Role',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      filterVariant: 'select',
      filterSelectOptions:
        optionUserRole?.map((el: any) => ({
          text: el.name,
          value: el.id
        })) || [],
      enableSorting: false
    },
    {
      accessorKey: 'warehouseCode',
      header: 'WH Access',
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      enableSorting: false
    },
    {
      accessorKey: 'status',
      header: 'Status',
      filterFn: 'equals',
      filterVariant: 'select',
      filterSelectOptions: [
        { text: 'Active', value: 'ACTIVE' },
        { text: 'Inactive', value: 'INACTIVE' }
      ],
      Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
      enableSorting: false
    }
  ]

  if (canManage) {
    columnData.splice(1, 0, {
      header: 'Action',
      maxSize: 50,
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip title='Edit User'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickUserEdit(row.original)
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        </Box>
      ),
      enableColumnFilter: false,
      enableSorting: false,
      muiTableHeadCellProps: {
        align: 'center'
      },
      muiTableBodyCellProps: {
        align: 'center'
      }
    })
  }

  return columnData
}

export default columns
