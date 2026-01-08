/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListTransferRequest } from '../types'

/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import formatSentence from 'src/utils/formatSentence'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickTransferRequestAction: (_row: IListTransferRequest, _action: string) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListTransferRequest>[] => [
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
        <Tooltip title='View Details'>
          <IconButton
            size='large'
            onClick={() => {
              onClickTransferRequestAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage && ['DRAFT', 'WITHDRAW'].includes(row.original?.transferRequestStatus) && (
          <Tooltip title='Edit Transfer Request'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickTransferRequestAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        )}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    header: 'TR Number',
    accessorKey: 'transferRequestCode',
    accessorFn: originalRow => originalRow.transferRequestCode || '-'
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
    header: 'Status',
    accessorKey: 'transferRequestStatus',
    accessorFn: originalRow => formatSentence(originalRow.transferRequestStatus),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'Reject', value: 'REJECT' },
      { text: 'Withdraw', value: 'WITHDRAW' },
      { text: 'Authorized', value: 'AUTHORIZED' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' },
      { text: 'Canceled', value: 'CANCELED' }
    ]
  }
]

export default columns
