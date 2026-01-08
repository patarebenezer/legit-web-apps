import { ReactNode } from 'react'
import { MRT_ColumnDef } from 'material-react-table'
import { Button } from '@mui/material'
import type { ITypeInventoriesDetail } from 'src/types'
import dayjs from 'dayjs'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnInventories = (
  onClick: (_val: ITypeInventoriesDetail) => void,
  pageIndex: number,
  pageSize: number,
  inputCountedQty: (_idx: number, _inventoryAdjustmentProductInventoryId: string) => ReactNode,
  isWarehouseAccount: boolean,
  canManage: boolean
): MRT_ColumnDef<ITypeInventoriesDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
    size: 10
  },
  {
    id: 'action',
    header: 'Action',
    Cell: ({ row }) => (
      <Button
        color='primary'
        variant='outlined'
        style={{ color: canManage ? '#666cff' : '' }}
        onClick={() => onClick(row.original)}
        size='small'
        disabled={!canManage}
      >
        Add
      </Button>
    ),
    size: 10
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
    accessorKey: 'warehouseTypeLocation',
    header: 'Location',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'bucketCode',
    header: 'Basket Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'storage',
    header: 'Storage Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    Cell: ({ cell, row }) => (row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : ''),
    accessorFn: originalRow => dayjs(originalRow.expiredDate).format('YYYY/MM/DD'),
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    },
    sortingFn: 'datetime'
  },
  {
    accessorKey: 'qty',
    header: 'Counted Qty',
    Cell: ({ row, cell }) =>
      isWarehouseAccount
        ? cell.getValue<string>()
        : inputCountedQty(row.index, row.original.inventoryAdjustmentProductInventoryId),
    enableColumnFilter: isWarehouseAccount
  },
  {
    accessorKey: 'unitOfMeasureName',
    header: 'UOM'
  }
]

export default columnInventories
