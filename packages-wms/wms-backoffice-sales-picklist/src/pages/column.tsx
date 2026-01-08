/* eslint-disable unused-imports/no-unused-vars */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListSalesOrderPicklist } from 'src/types'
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
  onClickAction: (_row: IListSalesOrderPicklist, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListSalesOrderPicklist>[] => [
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
        {!['COMPLETED', 'CLOSED'].includes(row.original.status) && isAccessManage && (
          <Tooltip title='Process Sales Order Picklist'>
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
        )}
        {row.original.isStart && (
          <Tooltip title='Active Picklist'>
            <Box
              sx={{
                content: '""',
                display: 'inline-block',
                background: '#64C623',
                marginLeft: 2,
                width: 10,
                height: 10,
                borderRadius: '50%'
              }}
            ></Box>
          </Tooltip>
        )}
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
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
