/* MUI Imports */
import { Box, Tooltip, IconButton, Chip } from '@mui/material'

/* Icon Imports */
import { ControlPointDuplicate, EditOutlined, DeleteOutlineOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import { IDepartementType, IListQuestionnaire } from 'src/types'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const renderiOutletNames = (data?: string[]) => {
  if (data && data.length > 1) {
    const total = data.length
    return `${data[0]}, +${total - 1} More`
  } else if (data && data.length === 1) {
    return data[0]
  }

  return '-'
}

const columns = (
  onClickAction: (_row: IListQuestionnaire, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean,
  listDepartment: IDepartementType[]
): MRT_ColumnDef<IListQuestionnaire>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 50,
    enableSorting: false
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {canManage ? (
          <>
            <Tooltip title='Edit Questionnaire Management'>
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    onClickAction(row.original, 'edit')
                  }}
                >
                  <EditOutlined />
                </IconButton>
              </Box>
            </Tooltip>
            <Tooltip title='Duplicate Questionnaire Management'>
              <IconButton
                size='large'
                onClick={() => {
                  onClickAction(row.original, 'duplicate')
                }}
              >
                <ControlPointDuplicate />
              </IconButton>
            </Tooltip>
            <Tooltip title='Delete Questionnaire Management'>
              <IconButton
                size='large'
                onClick={() => {
                  onClickAction(row.original, 'delete')
                }}
              >
                <DeleteOutlineOutlined />
              </IconButton>
            </Tooltip>
          </>
        ) : null}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'Name',
    enableSorting: false
  },
  {
    accessorKey: 'isActive',
    header: 'Status',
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
    accessorKey: 'totalQuestion',
    header: '# Of Question',
    enableSorting: false,
    enableColumnFilter: false
  },
  {
    accessorKey: 'departmentName',
    header: 'Departement Category',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: listDepartment.map(e => ({ text: e.name, value: e.id })),
    enableSorting: false
  },
  {
    accessorKey: 'masterWarehouseNames',
    header: 'Outlet',
    Cell: ({ row }) => renderiOutletNames(row.original.masterWarehouseNames),
    enableSorting: false
  },
  {
    header: 'Last Update',
    Cell: ({ row }) =>
      row.original.date ? moment(row.original.date, 'YYYY-MM-DD HH:mm:ss.SSSSS').format('DD / MM / YYYY - HH:mm') : '-',
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
