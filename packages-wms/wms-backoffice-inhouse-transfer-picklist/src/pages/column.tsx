/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, ContentPasteGoOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { formatSentence } from 'src/utils'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListInHouseTransferPicklist } from 'src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickInHouseTransferPicklistAction: (_row: IListInHouseTransferPicklist, action: string) => void,
  pageIndex: number,
  pageSize: number,
  isAccessManage: boolean
): MRT_ColumnDef<IListInHouseTransferPicklist>[] => [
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
              onClickInHouseTransferPicklistAction(row.original, 'detail')
            }}
          >
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {!['COMPLETED', 'CLOSE'].includes(row.original.status) && isAccessManage && (
          <Tooltip title='Process In House Transfer Pick List'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickInHouseTransferPicklistAction(row.original, 'edit')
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
    accessorKey: 'transferInhouseCode',
    header: 'IH Number'
  },
  {
    Cell: ({ cell }) => dayjs(cell.getValue<string>()).format('DD MMM YYYY'),
    accessorFn: originalRow => dayjs(originalRow.transferDate).format('YYYY/MM/DD'),
    accessorKey: 'transferDate',
    header: 'Transfer Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime'
  },
  {
    accessorKey: 'warehouseLocationFromName',
    header: 'Origin'
  },
  {
    accessorKey: 'warehouseLocationToName',
    header: 'Destination'
  },
  {
    accessorKey: 'status',
    accessorFn: originalRow => formatSentence(originalRow.status),
    header: 'Status',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'New', value: 'NEW' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Close', value: 'CLOSE' },
      { text: 'Partially Completed', value: 'PARTIALLY_COMPLETED' }
    ]
  }
]

export default columns
