/* eslint-disable unused-imports/no-unused-vars */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListSalesOrder } from 'src/types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, ContentPasteGoOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickAction: (_row: IListSalesOrder, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListSalesOrder>[] => [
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
              onClickAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {/* {!['IN_PROGRESS'].includes(row.original?.status) && ( */}
        {isAccessManage && (
          <Tooltip title='Process Sales Out'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickAction(row.original, 'edit')
                }}
              >
                <ContentPasteGoOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        )}
        {/* )} */}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'salesOrderNumber',
    header: 'So Number'
  },
  {
    accessorKey: 'shippingTrackingNumber',
    header: 'ST Number'
  },
  {
    accessorKey: 'customerCode',
    header: 'Cust Code'
  },
  {
    accessorKey: 'customerName',
    header: 'Cust Name'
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
    accessorKey: 'purchaseOrderNumber',
    header: 'Po Number'
  },
  {
    accessorKey: 'masterWarehouseName',
    header: 'Warehouse'
  },
  {
    accessorKey: 'salesOrderOutStatus',
    accessorFn: originalRow => originalRow.salesOrderOutStatus,
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Ready To Pack', value: 'READY_TO_PACK' },
      { text: 'Shipped', value: 'SHIPPED' }
    ]
  }
]

export default columns
