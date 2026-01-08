/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListSalesOrder } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { ContentPasteGoOutlined } from '@mui/icons-material'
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
  pageSize: number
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
        <Tooltip title='Process '>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                onClickAction(row.original, 'process')
              }}
            >
              <ContentPasteGoOutlined />
            </IconButton>
          </Box>
        </Tooltip>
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
    header: 'St Number'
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
    accessorKey: 'status',
    accessorFn: originalRow => originalRow.status,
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
