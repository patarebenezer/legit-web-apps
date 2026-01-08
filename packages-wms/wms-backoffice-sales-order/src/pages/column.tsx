/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListSalesOrder } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'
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
        {['DRAFT'].includes(row.original?.status) && isAccessManage && (
          <Tooltip title='Edit Sales Order'>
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
        )}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false,
    size: 10
  },
  {
    accessorKey: 'salesOrderNumber',
    header: 'So Number'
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
    Cell: ({ cell, row }) => (row?.original.deliveryDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : ''),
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
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
