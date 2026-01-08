/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListTransferIn } from '../types'

/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { formatSentence } from 'src/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickTransferInAction: (_row: IListTransferIn) => void,
  pageSize: number,
  pageIndex: number,
  canManage: boolean
): MRT_ColumnDef<IListTransferIn>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {canManage ? (
          row.original.transferRequestStatus === 'COMPLETED' ? (
            <Tooltip title='Detail Transfer In'>
              <Box>
                <IconButton size='large' onClick={() => onClickTransferInAction(row.original)}>
                  <RemoveRedEyeOutlined />
                </IconButton>
              </Box>
            </Tooltip>
          ) : (
            <Tooltip title='Edit Transfer In'>
              <Box>
                <IconButton size='large' onClick={() => onClickTransferInAction(row.original)}>
                  <EditOutlined />
                </IconButton>
              </Box>
            </Tooltip>
          )
        ) : (
          <Tooltip title='Detail Transfer In'>
            <Box>
              <IconButton size='large' onClick={() => onClickTransferInAction(row.original)}>
                <RemoveRedEyeOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        )}
      </Box>
    ),
    size: 10,
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    header: 'TR Number',
    accessorKey: 'transferRequestCode',
    accessorFn: originalRow => originalRow.transferRequestCode || '-'
  },
  {
    header: 'TI Number',
    accessorKey: 'transferInCode',
    accessorFn: originalRow => originalRow.transferInCode || '-'
  },
  {
    header: 'TO Number',
    accessorKey: 'transferOutCode',
    accessorFn: originalRow => originalRow.transferOutCode || '-'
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
    header: 'Origin',
    accessorKey: 'originMasterWarehouseName',
    accessorFn: originalRow => originalRow.originMasterWarehouseName || '-'
  },
  {
    header: 'Destination',
    accessorKey: 'destinationMasterWarehouseName',
    accessorFn: originalRow => originalRow.destinationMasterWarehouseName || '-'
  },
  {
    header: 'Remarks',
    accessorKey: 'notes',
    accessorFn: originalRow => originalRow.notes || '-'
  },
  {
    accessorKey: 'transferRequestStatus',
    accessorFn: originalRow => formatSentence(originalRow.transferRequestStatus),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' }
    ]
  }
]

export default columns
