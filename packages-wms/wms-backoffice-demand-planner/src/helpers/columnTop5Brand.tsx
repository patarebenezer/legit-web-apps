import { MRT_ColumnDef } from 'material-react-table'
import { Type5brand } from 'src/types'
import { Box, Typography } from '@mui/material'
import colors from './color.json'
import { numericFormatter } from 'react-number-format'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const format = (value: number) => numericFormatter(value.toString(), { decimalScale: 0, thousandSeparator: ',' })

const columnTop5Brand = (onSelectBrandMenu: (_row: Type5brand, _idx: number) => void): MRT_ColumnDef<Type5brand>[] => [
  {
    accessorKey: 'brandName',
    header: 'Top 5 Brand',
    Cell: ({ cell, row }) => (
      <div onClick={() => onSelectBrandMenu(row.original, row.index)}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant='body2' sx={{ color: colors.color[row.index].color }}>{`${
            row.index + 1
          }. ${cell.getValue<string>()}`}</Typography>
          <Typography variant='body2' sx={{ color: colors.color[row.index].color }}>{`${format(
            row.original.percentage
          )}%`}</Typography>
        </Box>
      </div>
    )
  }
]

export default columnTop5Brand
