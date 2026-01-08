/* Third Party Imports */
import dayjs from 'dayjs'

/** MUI Imports */
import { Button } from '@mui/material'

/* Type Imports */
import type { IListProduct } from 'src/types'
import type { MRT_ColumnDef } from 'material-react-table'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnsDetail = (
  onClickAdd: (_row: IListProduct) => void,
  isPickListStarted?: boolean,
  isPicklistCompleted?: boolean
): MRT_ColumnDef<IListProduct>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Action',
    id: 'action',
    Cell: ({ row }) => (
      <Button
        size='small'
        variant='outlined'
        style={{
          color:
            row.original.qtyAvailable === 0 ||
            !isPickListStarted ||
            row.original.productId === -99 ||
            isPicklistCompleted
              ? '#4c4e6461'
              : '#666cff'
        }}
        disabled={
          row.original.qtyAvailable === 0 || !isPickListStarted || row.original.productId === -99 || isPicklistCompleted
        }
        onClick={() => {
          onClickAdd(row.original)
        }}
      >
        Add
      </Button>
    ),
    enableColumnFilter: false,
    enableSorting: false,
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
    accessorKey: 'bucketCode',
    header: 'Basket Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'storage',
    header: 'Storage Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : '-')
  },
  {
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    Cell: ({ cell, row }) => (row.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : '-')
  },
  {
    accessorKey: 'qtyRequest',
    header: 'Qty Summary'
  },
  {
    accessorKey: 'qtyPicked',
    header: 'Picked Qty'
  },
  {
    accessorKey: 'qtyAvailable',
    header: 'Qty Available',
    Cell: ({ cell, row }) => (!row.original.productInventoryId ? 'Qty Is Not Available' : cell.getValue<string>())
  },
  {
    accessorKey: 'qtyPick',
    header: 'Pick Qty'
  },
  {
    accessorKey: 'unitOfMeasure',
    header: 'UOM'
  }
]

export default columnsDetail
