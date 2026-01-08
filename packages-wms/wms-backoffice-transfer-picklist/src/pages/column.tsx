/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListTransferPicklist } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import dayjs from 'dayjs'
import { RemoveRedEyeOutlined, ContentPasteGoOutlined } from '@mui/icons-material'
import formatSentence from 'src/utils/formatSentence'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickTransferPicklistAction: (_row: IListTransferPicklist, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListTransferPicklist>[] => [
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
              onClickTransferPicklistAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {!['CLOSED', 'WITHDRAW', 'CANCELED', 'COMPLETED'].includes(row.original.transferRequestStatus) &&
          isAccessManage && (
            <Tooltip title='Process Transfer Picklist'>
              <Box>
                <IconButton
                  size='large'
                  onClick={() => {
                    onClickTransferPicklistAction(row.original, 'edit')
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
    accessorKey: 'transferRequestCode',
    header: 'TR Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Picklist Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : <span>-</span>,
    accessorFn: originalRow => dayjs(originalRow.deliveryDate).format('YYYY/MM/DD'),
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range'
  },
  {
    accessorKey: 'originMasterWarehouseName',
    header: 'Origin',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'destinationMasterWarehouseName',
    header: 'Destination',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transferRequestStatus',
    accessorFn: originalRow => formatSentence(originalRow.transferRequestStatus),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'New', value: 'NEW' },
      { text: 'Withdraw', value: 'WITHDRAW' },
      { text: 'Authorized', value: 'AUTHORIZED' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Close', value: 'CLOSE' },
      { text: 'Canceled', value: 'CANCELED' }
    ]
  }
]

export default columns
