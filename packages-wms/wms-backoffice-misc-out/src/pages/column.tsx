/* MUI Imports */
import { Box, Tooltip, IconButton } from '@mui/material'

/* Icon Imports */
import { RemoveRedEyeOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { IListMiscOut } from 'src/types'
import type { MRT_ColumnDef } from 'material-react-table'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const columns = (
  onClickMiscInDetail: (_row: IListMiscOut) => void,
  pageSize: number,
  pageIndex: number
): MRT_ColumnDef<IListMiscOut>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    header: 'Action',
    maxSize: 100,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tooltip title='Misc Out Detail'>
          <Box>
            <IconButton size='large' onClick={() => onClickMiscInDetail(row.original)}>
              <RemoveRedEyeOutlined />
            </IconButton>
          </Box>
        </Tooltip>
      </Box>
    )
  },
  {
    header: 'MO Number',
    accessorKey: 'mistOutNumber',
    accessorFn: originalRow => originalRow.mistOutNumber || '-'
  },
  {
    header: 'Warehouse Name',
    accessorKey: 'masterWarehouseName',
    accessorFn: originalRow => originalRow.masterWarehouseName || '-'
  },
  {
    header: 'Created Date',
    accessorKey: 'createdDate',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range',
    Cell: ({ cell }) => {
      const createdDate = cell.getValue<string | null>()
      if (!createdDate) return '-'
      return dayjs(createdDate).format('DD MMM YYYY')
    }
  },
  {
    header: 'Item Code',
    accessorKey: 'itemCode',
    accessorFn: originalRow => originalRow.itemCode || '-'
  },
  {
    header: 'Item Name',
    accessorKey: 'itemName',
    accessorFn: originalRow => originalRow.itemName || '-'
  },
  {
    header: 'Expired Date',
    accessorKey: 'expiredDate',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime',
    filterVariant: 'range',
    Cell: ({ cell }) => {
      const expiredDate = cell.getValue<string | null>()
      if (!expiredDate) return '-'
      return dayjs(expiredDate).format('DD MMM YYYY')
    }
  },
  {
    header: 'UOM',
    accessorKey: 'uOM',
    accessorFn: originalRow => originalRow.uOM || '-'
  },
  {
    header: 'QTY',
    accessorKey: 'qty',
    accessorFn: originalRow => (originalRow.qty == null ? '-' : format(originalRow.qty))
  }
]

export default columns
