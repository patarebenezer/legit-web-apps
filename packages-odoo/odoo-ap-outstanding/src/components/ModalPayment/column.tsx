import { MRT_ColumnDef } from 'material-react-table'
import { Box, Link, Typography } from '@mui/material'

const column = (): MRT_ColumnDef<any>[] => [
  {
    accessorKey: 'po_num',
    header: 'PO Number',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'url',
    header: 'URL',
    muiTableHeadCellProps: {
      align: 'center'
    },
    Cell: ({ cell, row }) => (
      <Box display={'flex'}>
        <Typography fontSize={13}>To see the detail on apps odoo </Typography>
        <Link target='_blank' href={cell.getValue<string>()} sx={{ fontStyle: 'italic', textDecoration: 'underline' }}>
          Click Here
        </Link>
      </Box>
    )
  }
]

export default column
