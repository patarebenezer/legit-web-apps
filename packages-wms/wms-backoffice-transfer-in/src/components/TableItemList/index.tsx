/* React Imports */
import React from 'react'

/* MUI Imports */
import {
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  tableCellClasses,
  Box
} from '@mui/material'

/* Third Party Imports */
import { RowList } from 'src/components'

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const TableItemList: React.FC = () => {
  return (
    <Box
      sx={{
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'divider',
        borderRadius: '10px',
        overflow: 'hidden'
      }}
    >
      <TableContainer component={Paper} sx={{ boxShadow: 'none', whiteSpace: 'nowrap' }}>
        <Table>
          <TableHead>
            <TableRow>
              <StyledTableCell align='center'>Action</StyledTableCell>
              <StyledTableCell>Item Code</StyledTableCell>
              <StyledTableCell>Item Name</StyledTableCell>
              <StyledTableCell>Receive UOM</StyledTableCell>
              <StyledTableCell align='center'>Shipped Qty</StyledTableCell>
              <StyledTableCell align='center'>Receiving Qty</StyledTableCell>
              <StyledTableCell align='center'>Unreceiving Qty</StyledTableCell>
              <StyledTableCell align='center'>Return Qty</StyledTableCell>
              <StyledTableCell align='center'>Outstanding Qty</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <RowList />
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}

export default TableItemList
