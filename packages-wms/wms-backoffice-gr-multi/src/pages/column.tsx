/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListGoodReceive } from 'src/types'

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
  onClickGoodReceiveAction: (_row: IListGoodReceive) => void,
  pageSize: number,
  pageIndex: number,
  canManage: boolean
): MRT_ColumnDef<IListGoodReceive>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {row.original.purchaseOrderStatus === 'CLOSED' ||
        row.original.purchaseOrderStatus === 'COMPLETED' ||
        !canManage ? (
          <Tooltip title='Detail Good Receive'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickGoodReceiveAction(row.original)
                }}
              >
                <RemoveRedEyeOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        ) : (
          <Tooltip title='Edit Good Receive'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickGoodReceiveAction(row.original)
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
    enableSorting: false,
    size: 10
  },
  {
    accessorKey: 'purchaseOrderCode',
    header: 'PO Number'
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Delivery Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range',
    Cell: ({ cell }) => {
      const deliveryDate = cell.getValue<string>()
      if (!deliveryDate) return '-'
      return dayjs(deliveryDate).format('DD MMM YYYY')
    }
  },
  {
    accessorKey: 'originMasterWarehouseName',
    header: 'Origin'
  },
  {
    accessorKey: 'supplierName',
    header: 'Supplier'
  },
  {
    accessorKey: 'notes',
    accessorFn: originalRow => originalRow.notes || '-',
    header: 'Remarks'
  },
  {
    accessorKey: 'purchaseOrderStatus',
    accessorFn: originalRow =>
      originalRow?.purchaseOrderStatus ? startCase(originalRow?.purchaseOrderStatus.toLowerCase()) : '',
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partial Completed', value: 'PARTIAL_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
