/* MUI Imports */

/* Third Party Imports */
import { Typography } from '@mui/material'
import { numericFormatter } from 'react-number-format'

/* Type Imports */
import type { MRT_ColumnDef } from 'material-react-table'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

type IParams = {
  pageSize: number
  pageIndex: number
  branchs: Array<{
    branchName: string
    adjustForecast: number
  }>
}

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 3, thousandSeparator: ',' })

const generateForecastByBranch = (params: IParams): MRT_ColumnDef<any>[] => {
  const { branchs, pageSize, pageIndex } = params

  let result: MRT_ColumnDef<any>[] = [
    {
      muiTableHeadCellProps: {
        align: 'center'
      },
      muiTableBodyCellProps: {
        align: 'center'
      },
      header: 'No',
      Cell: ({ row }) => row.index + 1 + pageIndex * pageSize,
      size: 60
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
    }
  ]

  if (branchs) {
    result = result.concat(
      branchs.map(branch => ({
        header: '',
        Header: () => (
          <Typography variant='inherit'>
            <b>{branch.branchName}</b>
          </Typography>
        ),
        accessorKey: 'branch',
        accessorFn: originalRow => {
          return originalRow[branch.branchName] == null ? '-' : format(originalRow[branch.branchName].toString())
        }
      }))
    )
  }

  return result
}

export default generateForecastByBranch
