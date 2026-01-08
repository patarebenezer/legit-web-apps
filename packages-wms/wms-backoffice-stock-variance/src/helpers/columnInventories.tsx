/* eslint-disable unused-imports/no-unused-vars */
import { MRT_ColumnDef } from 'material-react-table'
import { Box } from '@mui/material'
import { ITypeInventoriesDetail } from '../types'
import dayjs from 'dayjs'
import { CoreUtilsNumbro } from '@backoffice/utils'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnInventories = (
  pageIndex: number,
  pageSize: number,
  valueCounted: { min: number; max: number },
  valueStock: { min: number; max: number },
  valueVariance: { min: number; max: number },
  price: { min: number; max: number }
): MRT_ColumnDef<ITypeInventoriesDetail>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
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
    accessorKey: 'location',
    header: 'Stock Location',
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
        <span>-</span>
      )
  },
  {
    accessorKey: 'storage',
    header: 'Storage Name',
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <span>-</span>
      )
  },
  {
    Cell: ({ cell, row }) =>
      row.original.expiredDate ? (
        <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
      ) : (
        <span>-</span>
      ),
    accessorFn: originalRow => (originalRow.expiredDate ? dayjs(originalRow.expiredDate).format('DD MMM YYYY') : '-'),
    accessorKey: 'expiredDate',
    header: 'Expired Date',
    sortingFn: 'datetime',
    muiTableHeadCellFilterTextFieldProps: {
      type: 'date'
    }
  },
  {
    accessorKey: 'qtyAfter',
    header: 'Counted Qty',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
    )
  },
  {
    accessorKey: 'qtyBefore',
    header: 'Stock Qty',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{cell.getValue<string>()}</Box>
    )
  },
  {
    accessorKey: 'qtyVariance',
    header: 'Variance Qty',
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
        <span>-</span>
      )
  },
  {
    accessorKey: 'valueCounted',
    header: 'Value Counted',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{`Rp. ${CoreUtilsNumbro.default.formatCurrency(
        cell.getValue<string>()
      )}`}</Box>
    ),
    filterVariant: 'range-slider',
    filterFn: 'betweenInclusive',
    muiTableHeadCellFilterSliderProps: {
      marks: true,
      max: valueCounted.max,
      min: valueCounted.min,
      step: 500_000,
      valueLabelFormat: value =>
        value.toLocaleString('en-US', {
          style: 'currency',
          currency: 'IDR'
        })
    }
  },
  {
    accessorKey: 'valueStock',
    header: 'Value Stock',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{`Rp. ${CoreUtilsNumbro.default.formatCurrency(
        cell.getValue<string>()
      )}`}</Box>
    ),
    filterVariant: 'range-slider',
    filterFn: 'betweenInclusive',
    muiTableHeadCellFilterSliderProps: {
      marks: true,
      max: valueStock.max,
      min: valueStock.min,
      step: 500_000,
      valueLabelFormat: value =>
        value.toLocaleString('en-US', {
          style: 'currency',
          currency: 'IDR'
        })
    }
  },
  {
    accessorKey: 'valueVariance',
    header: 'Value Variance',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{`Rp. ${CoreUtilsNumbro.default.formatCurrency(
        cell.getValue<string>()
      )}`}</Box>
    ),
    filterVariant: 'range-slider',
    filterFn: 'betweenInclusive',
    muiTableHeadCellFilterSliderProps: {
      marks: true,
      max: valueVariance.max,
      min: valueVariance.min,
      step: 500_000,
      valueLabelFormat: value =>
        value.toLocaleString('en-US', {
          style: 'currency',
          currency: 'IDR'
        })
    }
  },
  {
    accessorKey: 'price',
    header: 'price',
    Cell: ({ cell, row }) => (
      <Box sx={{ color: row.original.isWithdraw ? '#ff4d49' : '' }}>{`Rp. ${CoreUtilsNumbro.default.formatCurrency(
        cell.getValue<string>()
      )}`}</Box>
    ),
    filterVariant: 'range-slider',
    filterFn: 'betweenInclusive',
    muiTableHeadCellFilterSliderProps: {
      marks: true,
      max: price.max,
      min: price.min,
      step: 500_000,
      valueLabelFormat: value =>
        value.toLocaleString('en-US', {
          style: 'currency',
          currency: 'IDR'
        })
    }
  }
]

export default columnInventories
