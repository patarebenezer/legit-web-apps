/* React Imports */
import React, { FC } from 'react'

/* MUI Imports */
import {
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
  styled,
  tableCellClasses,
  Paper
} from '@mui/material'

/* Third Party Imports */
import dayjs from 'dayjs'

/* Type Imports */
import { IListItemView } from 'src/types'

type IProps = {
  data: IListItemView[]
}

const DataDisplayView: FC<IProps> = props => {
  /* Params */
  const { data } = props

  /* Render Functions */
  const StyledTableCell = styled(TableCell)(() => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: '#F5F5F7'
    }
  }))

  return (
    <Stack spacing={5}>
      <TableContainer component={Paper}>
        <Table aria-label='collapsible table'>
          <TableHead>
            <TableRow>
              <StyledTableCell sx={{ width: 200 }}>Transaction Number</StyledTableCell>
              <StyledTableCell>Item Code</StyledTableCell>
              <StyledTableCell>Item Name</StyledTableCell>
              <StyledTableCell>Expired Date</StyledTableCell>
              <StyledTableCell>UOM</StyledTableCell>
              <StyledTableCell>QTY</StyledTableCell>
              <StyledTableCell>REASON</StyledTableCell>
              <StyledTableCell>Status</StyledTableCell>
            </TableRow>
          </TableHead>
          {data.map(el => (
            <TableBody>
              <TableRow>
                <TableCell>{el?.transactionNumber}</TableCell>
                <TableCell>{el?.itemCode}</TableCell>
                <TableCell>{el?.itemName}</TableCell>
                <TableCell>{el?.expiredDate ? dayjs(el.expiredDate).format('DD MMM YYYY') : '-'}</TableCell>
                <TableCell>{el?.unitOfMeasure}</TableCell>
                <TableCell>{el?.qty}</TableCell>
                <TableCell>{el?.reason || '-'}</TableCell>
                <TableCell>{el?.status}</TableCell>
              </TableRow>
            </TableBody>
          ))}
        </Table>
      </TableContainer>
    </Stack>
  )
}

export default DataDisplayView
