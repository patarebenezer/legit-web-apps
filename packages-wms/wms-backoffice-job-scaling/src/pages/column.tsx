/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IListJobScaling } from 'src/types'

/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { ContentPasteGoOutlined, RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { formatSentence } from 'src/utils'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  onClickJobScalingProcess: (_row: IListJobScaling) => void,
  pageIndex: number,
  pageSize: number,
  canManage: boolean
): MRT_ColumnDef<IListJobScaling>[] => [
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
        <Tooltip title='Process Job Scaling'>
          <IconButton
            size='large'
            disabled={row.original.status === 'DRAFT'}
            onClick={() => onClickJobScalingProcess(row.original)}
            sx={{ visibility: row.original.status === 'DRAFT' ? 'hidden' : 'visible' }}
          >
            {canManage ? <ContentPasteGoOutlined /> : <RemoveRedEyeOutlined />}
          </IconButton>
        </Tooltip>
      </Box>
    ),
    maxSize: 100,
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'jobOrderCode',
    header: 'JO Number'
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code'
  },
  {
    accessorKey: 'productName',
    header: 'Item Name'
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
    accessorKey: 'expectedQty',
    header: 'Expected Qty'
  },
  {
    accessorKey: 'resultQty',
    header: 'Result Qty',
    Cell: ({ cell }) => (cell.getValue<number | null>() ? cell.getValue<number | null>() : '-')
  },
  {
    accessorKey: 'uOM',
    header: 'UOM'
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
      { text: 'Ready To Cook', value: 'READY_TO_COOK' }
    ]
  }
]

export default columns
