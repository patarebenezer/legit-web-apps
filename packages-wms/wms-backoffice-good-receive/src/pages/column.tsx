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
        {canManage ? (
          row.original.purchaseOrderStatus === 'FULLY_FULFILLMENT' ? (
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
          )
        ) : (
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
        )}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'purchaseOrderCode',
    header: 'PO Number'
  },
  {
    Cell: ({ cell }) => dayjs(cell.getValue<string>()).format('DD MMM YYYY'),
    accessorFn: originalRow => dayjs(originalRow.deliveryDate).format('YYYY/MM/DD'),
    accessorKey: 'deliveryDate',
    header: 'Delivery Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range'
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
    accessorFn: originalRow => startCase(originalRow.purchaseOrderStatus.toLowerCase()),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
