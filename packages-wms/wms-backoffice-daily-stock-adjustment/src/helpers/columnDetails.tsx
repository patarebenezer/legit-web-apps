/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import type { ITypeInventoriesDetail } from 'src/types'
import dayjs from 'dayjs'
import { Box } from '@mui/material'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnDetails = (pageIndex: number, pageSize: number): MRT_ColumnDef<ITypeInventoriesDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{row.index + 1 + pageIndex * pageSize}</Box>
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
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
      )
  },
  {
    accessorKey: 'productName',
    header: 'Item Name',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
      )
  },
  {
    accessorKey: 'warehouseTypeLocation',
    header: 'Location',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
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
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>-</Box>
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
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
    )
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

export default columnDetails
