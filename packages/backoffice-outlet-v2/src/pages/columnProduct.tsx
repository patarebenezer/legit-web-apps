import { MRT_ColumnDef } from 'material-react-table'
import { IListProductByOutlet, INVENTORY_LEVEL_TYPE } from '../types'
import { Box, Typography, Tooltip } from '@mui/material'
import React from 'react'
import { InfoOutlined } from '@mui/icons-material'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  inventoryType: { id: INVENTORY_LEVEL_TYPE; value: string }[],
  renderAdjustBy: (data: IListProductByOutlet) => React.ReactNode,
  renderAvaibility: (data: IListProductByOutlet) => React.ReactNode
): MRT_ColumnDef<IListProductByOutlet>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'menuCode',
    header: 'MENU CODE',
    Cell: ({ row }) => row.original.menuCode || '-'
  },
  {
    accessorKey: 'menuName',
    header: 'NAME',
    Cell: ({ row }) => row.original.menuName || '-'
  },
  {
    accessorKey: 'menuShortName',
    header: 'SHORT NAME',
    Cell: ({ row }) => row.original.menuShortName || '-'
  },
  {
    header: 'CATEGORY',
    accessorKey: 'menuCategory',
    Cell: ({ row }) => row.original.menuCategory || '-'
  },
  {
    header: 'CATEGORY DETAIL',
    accessorKey: 'menuCategoryDetail',
    Cell: ({ row }) => row.original.menuCategoryDetail || '-'
  },
  {
    header: 'CURRENT STOCK LEVEL',
    accessorKey: 'stockLevel',
    Cell: ({ row }) => `${row.original.stockLevel ?? '-'} qty`
  },
  {
    header: 'ADJUST BY',
    accessorKey: 'adjustBy',
    enableSorting: false,
    Header: () => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        ADJUST BY
        <Tooltip
          title={
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography color='#FFF' variant='caption'>
                &quot;Adjust by&quot; is a row that adds or subtracts the current stock level.
              </Typography>
              <Typography color='#FFF' variant='caption'>
                Example: The current stock level is 5. If we want to make it 10, enter &quot;5&quot; in the text field.
              </Typography>
              <Typography color='#FFF' variant='caption'>
                If we want to make it 2, enter &quot;-3&quot; in the text field (using Hyphen-minus or -).
              </Typography>
            </Box>
          }
        >
          <InfoOutlined color='secondary' sx={{ width: 16, height: 16 }} />
        </Tooltip>
      </Box>
    ),
    Cell: ({ row }) => renderAdjustBy(row.original)
  },
  {
    header: 'INVENTORY ALERT TYPE',
    accessorKey: 'inventoryLevelType',
    Cell: ({ row }) => inventoryType.find(e => e.id === row.original.inventoryLevelType)?.value ?? '-',
    size: 200
  },
  {
    header: 'AVAIBILITY',
    accessorKey: 'isOutOfStock',
    Header: () => (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        AVAIBILITY
        <Tooltip title='If stock inventory exists, then tick the option'>
          <InfoOutlined color='secondary' sx={{ width: 16, height: 16 }} />
        </Tooltip>
      </Box>
    ),
    Cell: ({ row }) => renderAvaibility(row.original)
  }
]

export default columns
