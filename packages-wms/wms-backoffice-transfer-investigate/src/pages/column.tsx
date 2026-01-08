import { MRT_ColumnDef } from 'material-react-table'
import { IListTransferInvestigate } from '../types'
import { Box, Tooltip, IconButton } from '@mui/material'
import { RemoveRedEyeOutlined, ContentPasteGoOutlined } from '@mui/icons-material'
import dayjs from 'dayjs'
import formatSentence from 'src/helpers/formatSentence'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClick: (_row: IListTransferInvestigate, _action: string) => void,
  pageSize: number,
  pageIndex: number
): MRT_ColumnDef<IListTransferInvestigate>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {row?.original?.status === 'NEW' ? (
          <Tooltip title='Process Transfer Investigate'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClick(row.original, 'process')
                }}
              >
                <ContentPasteGoOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        ) : (
          <Tooltip title='View Details'>
            <IconButton
              size='large'
              onClick={() => {
                onClick(row.original, 'detail')
              }}
            >
              <RemoveRedEyeOutlined />
            </IconButton>
          </Tooltip>
        )}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false,
    size: 25
  },
  {
    accessorKey: 'transferInvestigateCode',
    header: 'TV Number'
  },
  {
    accessorKey: 'transferRequestCode',
    header: 'TR Number'
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Delivery Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    Cell: ({ cell }) => {
      const deliveryDate = cell.getValue<string | null>()
      if (!deliveryDate) return '-'
      return dayjs(deliveryDate).format('DD MMM YYYY')
    }
  },
  {
    accessorKey: 'origin',
    header: 'Origin'
  },
  {
    accessorKey: 'destination',
    header: 'Destination'
  },
  {
    accessorKey: 'remarks',
    accessorFn: originalRow => originalRow.remarks || '-',
    header: 'Remarks'
  },
  {
    accessorKey: 'status',
    accessorFn: originalRow => formatSentence(originalRow.status),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' },
      { text: 'Completed', value: 'COMPLETED' }
    ]
  }
]

export default columns
