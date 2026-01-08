import Table from '@mui/material/Table'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import { FormAddPrMoq } from 'src/types'
import { Box, IconButton, TableBody } from '@mui/material'

import { Delete, Edit } from '@mui/icons-material'

interface IProps {
  listFormAdd: FormAddPrMoq[]
  onActionDelete: (reqLine: number, vendorName: string) => void
  isFormOpen: boolean
  isFormEdit: (val: any) => void
  isDetail: boolean
}

export default function TableListPR(props: IProps) {
  const { listFormAdd, onActionDelete, isFormOpen, isFormEdit, isDetail } = props

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 580 }} aria-label='caption table'>
        <TableHead>
          <TableRow>
            <TableCell align='left' sx={{ width: 150 }}>
              Req Line
            </TableCell>
            <TableCell align='left' sx={{ width: 500 }}>
              Item Code
            </TableCell>
            <TableCell align='right'>Qty</TableCell>
            <TableCell align='right'>UoM</TableCell>
            <TableCell align='center'>Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {listFormAdd.map(row => (
            <TableRow key={row.req_line}>
              <TableCell align='left'>{row.req_line}</TableCell>
              <TableCell align='left'>
                {row.item_code} - {row.item_desc}
              </TableCell>
              <TableCell align='right'>{row.qty}</TableCell>
              <TableCell align='right'>{row.uom}</TableCell>
              <TableCell align='center'>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 3
                  }}
                >
                  <IconButton
                    aria-label='edit'
                    size='small'
                    color='warning'
                    disabled={isFormOpen && !isDetail}
                    onClick={() => {
                      isFormEdit(row.req_line)
                    }}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    aria-label='delete'
                    size='small'
                    color='error'
                    disabled={isFormOpen && !isDetail}
                    onClick={() => {
                      onActionDelete(row.req_line, row.vendor_code)
                    }}
                  >
                    <Delete />
                  </IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
