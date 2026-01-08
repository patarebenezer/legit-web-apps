/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListJobOrder } from 'src/types'

/* MUI Imports */
import { Box, Tooltip, IconButton, Checkbox } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined, EditOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { formatSentence } from 'src/utils'
import { numericFormatter } from 'react-number-format'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) =>
  numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',', decimalSeparator: '.' })

const columns = (
  onClickJobOrderAction: (_row: IListJobOrder, _action: string, _event?: any) => void,
  isGeneratingPickList: boolean,
  selectedJobOrderIds: string[],
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListJobOrder>[] => [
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
        {canManage ? (
          <Checkbox
            value={row.original.jobOrderId}
            checked={selectedJobOrderIds.includes(row.original.jobOrderId)}
            onChange={e => onClickJobOrderAction(row.original, 'check', e)}
            disabled={isGeneratingPickList || row.original.status !== 'NEW'}
            sx={{
              visibility: row.original.status === 'NEW' ? 'visible' : 'hidden'
            }}
          />
        ) : null}
        <Tooltip title='View Details'>
          <IconButton size='large' onClick={() => onClickJobOrderAction(row.original, 'detail')}>
            <RemoveRedEyeOutlined />
          </IconButton>
        </Tooltip>
        {canManage && row.original.status === 'DRAFT' ? (
          <Tooltip title='Edit Job Order'>
            <Box>
              <IconButton
                size='large'
                onClick={() => {
                  onClickJobOrderAction(row.original, 'edit')
                }}
              >
                <EditOutlined />
              </IconButton>
            </Box>
          </Tooltip>
        ) : null}
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    header: 'JO Number',
    accessorKey: 'jobOrderCode',
    accessorFn: originalRow => originalRow.jobOrderCode || '-'
  },
  {
    header: 'Item Code',
    accessorKey: 'productCode',
    accessorFn: originalRow => originalRow.productCode || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'productName',
    accessorFn: originalRow => originalRow.productName || '-'
  },
  {
    header: 'JO Date',
    accessorKey: 'jobOrderDate',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    Cell: ({ cell }) => {
      const joDate = cell.getValue<string | null>()
      if (!joDate) return '-'
      return dayjs(joDate).format('DD MMM YYYY')
    }
  },
  {
    header: 'Finish Date',
    accessorKey: 'finishDate',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    Cell: ({ cell }) => {
      const finishDate = cell.getValue<string | null>()
      if (!finishDate) return '-'
      return dayjs(finishDate).format('DD MMM YYYY')
    }
  },
  {
    header: 'Expected Qty',
    accessorKey: 'expectedQty',
    accessorFn: originalRow => (originalRow.expectedQty == null ? '-' : format(originalRow.expectedQty))
  },
  {
    header: 'UOM',
    accessorKey: 'uOM',
    accessorFn: originalRow => originalRow.uOM || '-'
  },
  {
    header: 'Status',
    accessorKey: 'status',
    accessorFn: originalRow => formatSentence(originalRow.status),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Draft', value: 'DRAFT' },
      { text: 'New', value: 'NEW' },
      { text: 'In Progress', value: 'IN_PROGRESS' },
      { text: 'Completed', value: 'COMPLETED' },
      { text: 'Closed', value: 'CLOSED' },
      { text: 'Ready To Cook', value: 'READY_TO_COOK' }
    ]
  }
]

export default columns
