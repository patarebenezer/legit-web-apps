/* MUI Imports */
import { Box, Checkbox, IconButton } from '@mui/material'

/* Icon Imports */
import { DeleteOutline, EditOutlined } from '@mui/icons-material'

/* Third Party Imports */
import dayjs from 'dayjs'
import orderBy from 'lodash/orderBy'
import { TableChipList } from 'src/components'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
import type { IAddPromotionModalFormValues } from 'src/components/AddPromotionDataModal/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  disabled = false,
  onEditButtonClick?: (_params: { originalRow: IAddPromotionModalFormValues; index: number }) => void,
  onDeleteButtonClick?: (_params: { originalRow: IAddPromotionModalFormValues; index: number }) => void,
  onCheckboxChange?: (_params: { index: number; checked: boolean }) => void
): MRT_ColumnDef<IAddPromotionModalFormValues & { id?: string }>[] => [
  {
    header: 'No',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    size: 10,
    Cell: ({ row }) => row.index + 1
  },
  {
    header: 'Select',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    size: 100,
    Cell: ({ row }) => {
      return (
        <Checkbox
          checked={row.original.isSelected}
          disabled={disabled || !row.original.editable}
          onChange={e => onCheckboxChange?.({ index: row.index, checked: e.target.checked })}
        />
      )
    }
  },
  {
    header: 'Action',
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' },
    size: 125,
    Cell: ({ row }) => (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <IconButton
          size='large'
          disabled={disabled || !row.original.editable}
          onClick={() => onEditButtonClick?.({ originalRow: row.original, index: row.index })}
        >
          <EditOutlined />
        </IconButton>
        <IconButton
          size='large'
          disabled={disabled || !row.original.editable}
          onClick={() => onDeleteButtonClick?.({ originalRow: row.original, index: row.index })}
        >
          <DeleteOutline />
        </IconButton>
      </Box>
    )
  },
  {
    header: 'Start - End Date',
    accessorKey: 'promo_start_date',
    accessorFn: originalRow =>
      `${dayjs(originalRow.promo_start_date).format('DD MMMM YYYY')} - ${dayjs(originalRow.promo_end_date).format(
        'DD MMMM YYYY'
      )}`
  },
  {
    header: 'Promotion Type',
    accessorKey: 'promo_type',
    accessorFn: originalRow => originalRow.promo_type || '-'
  },
  {
    id: 'Nama Promosi',
    header: 'Promotion Name',
    accessorKey: 'promo_name',
    accessorFn: originalRow => originalRow.promo_name || '-'
  },
  {
    header: 'Menu',
    Cell: ({ row }) => {
      const menus = row.original.promo_target_menuname
      if (!menus?.length) return '-'
      return <TableChipList data={orderBy(menus, [o => o.toLowerCase()])} />
    }
  },
  {
    header: 'Impacted Outlet',
    Cell: ({ row }) => {
      const impactedOutlets = row.original.promo_target_outlet_name
      if (!impactedOutlets?.length) return '-'
      return <TableChipList data={orderBy(impactedOutlets, [o => o.toLowerCase()])} />
    }
  }
]

export default columns
