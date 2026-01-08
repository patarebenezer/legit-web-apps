/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { IListTransferOut } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, ContentPasteGoOutlined } from '@mui/icons-material'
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
  onClickTransferOutAction: (_row: IListTransferOut, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListTransferOut>[] => [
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
              onClickTransferOutAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {isAccessManage && (
          <Tooltip title='Process Transfer Out'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickTransferOutAction(row.original, 'edit')
                }}
              >
                <ContentPasteGoOutlined />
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
    accessorKey: 'transferRequestCode',
    header: 'TR Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transferOutCode',
    header: 'TO Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Delivery Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : <span>-</span>,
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
    accessorKey: 'notes',
    header: 'Remarks',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'transferOutStatus',
    accessorFn: originalRow => formatSentence(originalRow.transferOutStatus),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Ready To Pack', value: 'READY_TO_PACK' },
      { text: 'Shipped', value: 'SHIPPED' },
      { text: 'Canceled', value: 'CANCELED' }
    ]
  }
]

export default columns
