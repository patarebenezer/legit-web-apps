/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListReturnIn } from '../types'

/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import startCase from 'lodash/startCase'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickReturnInAction: (_row: IListReturnIn) => void,
  pageSize: number,
  pageIndex: number,
  canManage: boolean
): MRT_ColumnDef<IListReturnIn>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    size: 10,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title={`${canManage ? 'Edit' : 'Detail'} Return In`}>
          <Box>
            <IconButton size='large' onClick={() => onClickReturnInAction(row.original)}>
              {canManage ? <EditOutlined /> : <RemoveRedEyeOutlined />}
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'sourceCode',
    header: 'TV/TO Number'
  },
  {
    accessorKey: 'transferReturnCode',
    header: 'Return Number'
  },
  {
    header: 'Delivery Date',
    accessorKey: 'deliveryDate',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range',
    Cell: ({ cell }) => {
      const deliveryDate = cell.getValue<string | null>()
      if (!deliveryDate) return '-'
      return dayjs(deliveryDate).format('DD MMM YYYY')
    }
  },
  {
    accessorKey: 'originMasterWarehouseName',
    header: 'Origin'
  },
  {
    accessorKey: 'destinationMasterWarehouseName',
    header: 'Destination'
  },
  {
    accessorKey: 'notes',
    accessorFn: originalRow => originalRow.notes || '-',
    header: 'Remarks'
  },
  {
    accessorKey: 'transferRequestStatus',
    accessorFn: originalRow => startCase(originalRow.transferRequestStatus.toLowerCase()),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' }
    ]
  }
]

export default columns
