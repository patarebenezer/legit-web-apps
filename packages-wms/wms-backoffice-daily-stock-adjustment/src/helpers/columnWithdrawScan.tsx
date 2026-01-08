import { ReactNode } from 'react'
import { MRT_ColumnDef } from 'material-react-table'
import { Button, Box } from '@mui/material'
import type { ITypeInventoriesDetail } from 'src/types'
import dayjs from 'dayjs'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnWithdrawScan = (
  pageIndex: number,
  pageSize: number,
  onClick: (_val: ITypeInventoriesDetail) => void,
  inputCountedQty: (_idx: number, _isWithdraw: boolean, _inventoryAdjustmentProductInventoryId: string) => ReactNode,
  isWarehouseAccount: boolean
): MRT_ColumnDef<ITypeInventoriesDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{row.index + 1 + pageIndex * pageSize}</Box>
    ),
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Button
        color={row.original.isWithdraw ? 'error' : 'primary'}
        variant='outlined'
        style={{ color: row.original.isWithdraw ? '#ff4d49' : '#666cff' }}
        onClick={() => onClick(row.original)}
        size='small'
      >
        Add
      </Button>
    ),
    size: 10
  },
  {
    accessorKey: 'productCode',
    header: 'Item Code',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'warehouseTypeLocation',
    header: 'Location',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'bucketCode',
    header: 'Basket Number',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
      )
  },
  {
    accessorKey: 'storage',
    header: 'Storage Name',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
      )
  },
  {
    Cell: ({ cell, row }) =>
      row.original.expiredDate ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>
          {row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : ''}
        </Box>
      ) : (
        <span>-</span>
      ),
    accessorFn: originalRow => dayjs(originalRow.expiredDate).format('YYYY/MM/DD'),
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime'
  },
  {
    accessorKey: 'qty',
    header: 'Counted Qty',
    Cell: ({ row, cell }) =>
      isWarehouseAccount ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        inputCountedQty(
          row.index,
          row.original?.isWithdraw as boolean,
          row?.original?.inventoryAdjustmentProductInventoryId
        )
      ),
    enableColumnFilter: isWarehouseAccount
  },
  {
    accessorKey: 'unitOfMeasureName',
    header: 'UOM',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
      )
  }
]

export default columnWithdrawScan
