/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined } from '@mui/icons-material'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import { IListDepartement } from 'src/types'
import moment from 'moment'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickDepartementAction: (_row: any, _action: string) => void,
  pageIndex: number,
  pageSize: number
): MRT_ColumnDef<IListDepartement>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 50,
    enableResizing: false,
    enableSorting: false
  },
  {
    header: 'ACTION',
    enableResizing: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Edit Departement Category Management'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickDepartementAction(row.original, 'edit')
              }}
            >
              <EditOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'name',
    header: 'CATEGORY NAME',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'isActive',
    header: 'STATUS',
    Cell: ({ row }) => (
      <Box
        sx={{
          backgroundColor: row.original.isActive ? '#eefbe5' : '#ffeae9',
          borderRadius: '16px',
          color: row.original.isActive ? '#72e128' : '#ff4d49',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {row.original.isActive ? 'Active' : 'InActive'}
      </Box>
    ),
    enableResizing: false,
    enableSorting: false,
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'true' },
      { text: 'InActive', value: 'false' }
    ]
  },
  {
    accessorKey: 'code',
    header: 'DEPARTMENT CODE',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'description',
    header: 'DESCRIPTION',
    enableResizing: false,
    enableSorting: false
  },
  {
    accessorKey: 'updatedAt',
    header: 'LAST UPDATE',
    enableResizing: false,
    enableSorting: false,
    enableColumnFilter: false,
    Cell: ({ row }) => <Box>{moment(row.original.updatedAt).format('DD / MM / YYYY - HH:mm')}</Box>
  }
]

export default columns
