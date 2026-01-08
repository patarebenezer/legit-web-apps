import { MRT_ColumnDef } from 'material-react-table'
import { IListPurchaseRequest } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { EditOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'
import formatSentence from 'src/utils/formatSentence'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */
// const [value, setValue] = useState<DateRange<moment>>([null, null])
const columns = (
  setRedirectEdit: (_row: IListPurchaseRequest) => void,
  setRedirectDetail: (_row: IListPurchaseRequest) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListPurchaseRequest>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    enableColumnFilter: false,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Detail Purchase Request'>
          <Box>
            <IconButton
              size='large'
              onClick={() => {
                setRedirectDetail(row.original)
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>

        {row.original.purchaseRequestStatus.toLocaleLowerCase() === 'draft' ||
        row.original.purchaseRequestStatus.toLocaleLowerCase() === 'withdraw'
          ? isAccessManage && (
              <Tooltip title='Edit Purchase Request'>
                <Box>
                  <IconButton
                    size='large'
                    onClick={() => {
                      setRedirectEdit(row.original)
                    }}
                  >
                    <EditOutlined />
                  </IconButton>
                </Box>
              </Tooltip>
            )
          : null}
      </Box>
    )
  },
  {
    accessorKey: 'purchaseRequestCode',
    header: 'PR Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'purchaseRequestDate',
    header: 'PR Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? dayjs(cell.getValue<string>()).format('DD MMMM YYYY') : <span>-</span>,
    accessorFn: originalRow => dayjs(originalRow.purchaseRequestDate).format('YYYY/MM/DD'),
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range'
  },
  {
    accessorKey: 'requiredDate',
    header: 'Required Date',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? dayjs(cell.getValue<string>()).format('DD MMMM YYYY') : <span>-</span>,
    accessorFn: originalRow => dayjs(originalRow.requiredDate).format('YYYY/MM/DD'),
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range'
  },
  {
    accessorKey: 'masterWarehouseName',
    header: 'Branch',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'additionalInfo',
    header: 'Additional Info',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'purchaseRequestStatus',
    accessorFn: originalRow => formatSentence(originalRow.purchaseRequestStatus),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'Reject', value: 'REJECT' },
      { text: 'Withdraw', value: 'WITHDRAW' },
      { text: 'Authorized', value: 'AUTHORIZED' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' }
    ]
  }
]

export default columns
